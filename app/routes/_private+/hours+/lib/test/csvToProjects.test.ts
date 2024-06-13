import { describe, expect, test } from "vitest"
import { type Project } from "types/types"
import { csvToProjects } from "../csvToProjects"

describe("csvToProjects", () => {
  test("parses properly formed csv data", () => {
    const csv = `
Out,false,Time out or off of work
Feature: Project X,false,"Planning, specs, development, review time for XDev or other Project X stuff"
Support: Training,true,Time spent training client users
`
    const actual = csvToProjects(csv)
    expect(actual).toHaveLength(3)
    const entry1 = actual[0] as Project
    expect(entry1.code).toEqual("Out")
    expect(entry1.requiresClient).toEqual(false)
    expect(entry1.description).toEqual("Time out or off of work")
    const entry2 = actual[1] as Project
    expect(entry2.code).toEqual("Feature: Project X")
    expect(entry2.requiresClient).toEqual(false)
    expect(entry2.description).toEqual(
      "Planning, specs, development, review time for XDev or other Project X stuff",
    )
    const entry3 = actual[2] as Project
    expect(entry3.code).toEqual("Support: Training")
    expect(entry3.requiresClient).toEqual(true)
    expect(entry3.description).toEqual("Time spent training client users")
  })
})
