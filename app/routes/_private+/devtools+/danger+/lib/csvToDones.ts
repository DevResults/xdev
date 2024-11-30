import { LocalDate } from "@js-joda/core"
import { parse } from "csv-parse/sync"
import type { Contact, ContactId } from "schema/Contact"

export const csvToDones = (csv: string, contacts: Array<Pick<Contact, "id" | "firstName">>) => {
  const contactLookup = {
    _map: new Map<string, string>(contacts.map(c => [c.firstName.toLowerCase(), c.id])),
    getId(name: string) {
      if (this._map.has(name)) {
        return this._map.get(name)
      }

      return new Error(`Expected one of ${[...this._map.keys()].join(", ")}`)
    },
  }

  const parsed = parse(csv, {
    columns: ["contactId", "date", "content", "likes", false, "rest"],
    skip_empty_lines: true,
    relax_column_count: true, // we provide our own column mismatch errors
    rtrim: true,
    ltrim: true,
  }) as Array<ParsedEntry & { rest: string }>

  return parsed.map((d, i) => {
    const line = i + 1
    // check contactId
    const contactId = contactLookup.getId(d.contactId)
    if (typeof contactId !== "string") {
      return new Error(`[Line ${line}] Invalid contact: ${d.contactId}. ${contactId?.message}`)
    }

    // check date
    try {
      LocalDate.parse(d.date)
    } catch {
      return new Error(`[Line ${line}] Invalid date: ${d.date}`)
    }

    // check content
    if (!d.content) return new Error(`[Line ${line}] Empty content`)

    // check likes (empty is fine)
    let likes: ContactId[] = []
    if (d.likes) {
      try {
        likes = JSON.parse(d.likes) as ContactId[]
      } catch {
        return new Error(`[Line ${line}] Likes should be a stringified array of contacts`)
      }

      for (const [i, contact] of likes.entries()) {
        const contactId = contactLookup.getId(contact)
        if (typeof contactId === "string") {
          likes[i] = contactId as ContactId
        } else {
          return new Error(
            `[Line ${line}] Invalid likes contact: ${contact}. ${contactId?.message}}`,
          )
        }
      }
    }

    // barf if the record is too long
    if (d.rest) {
      return new Error(`[Line ${line}] Too many fields... make sure you quote content with commas`)
    }

    return {
      contactId: contactId as ContactId,
      date: LocalDate.parse(d.date),
      content: d.content,
      likes,
    }
  })
}

type ParsedEntry = {
  contactId: string
  date: string
  content: string
  likes: string
}
