import { parse } from "csv-parse/sync"
import { type Client } from "types/types"

export function csvToClients(csvData: string) {
  const parsed = parse(csvData, {
    columns: ["code", "description", "rest"],
    skip_empty_lines: true,
    relax_column_count: true, // we provide our own column mismatch errors
    rtrim: true,
    ltrim: true,
  }) as Array<Omit<Client, "documentId"> & { rest: string }>

  return parsed.map((d, i) => {
    const line = i + 1

    // barf if the record is too long
    if (d.rest) {
      return new Error(
        `[Line ${line}] Too many fields... make sure you quote descriptions with commas`,
      )
    }

    return d
  })
}
