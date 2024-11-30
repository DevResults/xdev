import { describe, expect, test } from "vitest"
import { csvToProjects } from "../csvToProjects"

describe("csvToProjects", () => {
  test("parses properly formed csv data", () => {
    const csv = `
Out,false,Time out or off of work
Feature: Project X,false,"XDev, or other Project X stuff"
Support: Training,true,Time spent training client users
`
    const actual = csvToProjects(csv)
    expect(actual).toHaveLength(3)

    const [entry1, entry2, entry3] = actual

    expect(entry1.code).toEqual("Out")
    expect(entry1.requiresClient).toEqual(false)
    expect(entry1.description).toEqual("Time out or off of work")

    expect(entry2.code).toEqual("Feature")
    expect(entry2.subCode).toEqual("Project-X")
    expect(entry2.requiresClient).toEqual(false)
    expect(entry2.description).toEqual("XDev, or other Project X stuff")

    expect(entry3.code).toEqual("Support")
    expect(entry3.subCode).toEqual("Training")
    expect(entry3.requiresClient).toEqual(true)
    expect(entry3.description).toEqual("Time spent training client users")
  })
})
