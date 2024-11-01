import { projects } from "data/projects"
import { Effect as E, pipe } from "effect"
import { describe, expect } from "vitest"
import { Projects, ProjectsProvider } from "../Project"
import { parseProject } from "../parse/parseProject"
import { runTestCases, type BaseTestCase } from "./lib/runTestCases"

describe("parseProject", () => {
  const TestProjects = new ProjectsProvider(projects)

  runTestCases({
    testCases: [
      // INVALID
      { input: "", error: "NoProject" }, // empty
      { input: "Support", error: "NoProject" }, // no #
      { input: "#Support", error: "ProjectNotFound" }, // no subcode
      { input: "Ongoing", error: "NoProject" }, // no #
      { input: "#Supppport: Ongoing", error: "ProjectNotFound" }, // typo
      { input: "#DevOps: Azure migration", error: "ProjectNotFound" }, // multiple words need to be separated by dashes
      { input: "#API", error: "ProjectNotFound" }, // multiple subcode matches
      { input: "#Out #Overhead", error: "MultipleProjects" },

      // VALID
      { input: "#Support: Ongoing", id: "051" }, // one space after colon
      { input: "#Support:Ongoing", id: "051" }, // no space
      { input: "#Support:    Ongoing", id: "051" }, // multiple spaces

      { input: "#DevOps: Azure-migration", id: "004" }, // multiple words need to be separated by dashes

      { input: "#Feature: API", id: "009", text: "#Feature: API" },

      { input: "1h #Ongoing", id: "051", text: "#Ongoing" },
      { input: "1h #onGoiNG", id: "051", text: "#onGoiNG" }, // case doesn't matter

      { input: "8h #out vacation day", id: "046", text: "#out" },
    ] as TestCase[],

    decoder: (input: string) =>
      pipe(
        input, //
        parseProject,
        E.provideService(Projects, TestProjects),
      ),

    validate(expected, actual) {
      expect(actual.project.id).toEqual(expected.id)
      if (expected.text) expect(actual.text).toEqual(expected.text)
    },
  })
})

type TestCase = BaseTestCase & {
  id?: string
  text?: string
}
