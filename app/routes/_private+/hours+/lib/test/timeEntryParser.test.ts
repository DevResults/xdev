import { describe, expect, test } from "vitest"
import { timeEntryParser } from "../timeEntryParser"

describe("timeEntryParser", () => {
  let text = ""
  test("with an empty string should return undefined", () => {
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a random string not in the format should return undefined", () => {
    text = "SOME; random :string @without #commas"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having an empty client tag should return undefined", () => {
    text = "@,"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having two client tags should return undefined", () => {
    text = "@someclient, @anotherclient"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having only a client tag but that is invalid should return undefined", () => {
    text = "@nonExistingclient, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having only a client tag that matches a valid client should return TimeEntry with that client info", () => {
    text = "@inl, A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "inl",
      date: "",
      durationMins: 1,
      projectId: "",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having only a client tag in CAPITAL that matches a valid client should return TimeEntry with that client info", () => {
    text = "@INL, A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "inl",
      date: "",
      durationMins: 1,
      projectId: "",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having only a client tag in any string format that matches a valid client should return TimeEntry with that client info", () => {
    text = "@GlobAlWateRPArtnerShip, A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 1,
      projectId: "",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })
})
