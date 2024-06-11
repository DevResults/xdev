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
    text = "@inl,"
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
    text = "@INL,"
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
    text = "@GlobAlWateRPArtnerShip,"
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

  test("with a string having two projects should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #aFirstProject, #aSecondProject"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having a project tag but that is invalid should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #aFirstProject, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having an empty project tag should return undefined", () => {
    text = "@inl, #, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having a valid client tag and project tag should return TimeEntry with that client and project info", () => {
    text = "@inl, #Business: Proposals,"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "inl",
      date: "",
      durationMins: 1,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a valid client tag or project tag in CAPITAL should return TimeEntry with that client and project info", () => {
    text = "@INL, #BUSINESS: PROPOSALS,"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "inl",
      date: "",
      durationMins: 1,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a client tag and project tags in any string format that matches a valid client and project should return TimeEntry with that client and project info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS,"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 1,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a valid client tag and a valid partial project tag should return TimeEntry with that client and project info", () => {
    text = "@inl, #Proposals,"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "inl",
      date: "",
      durationMins: 1,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a valid client tag and a valid partial project tag both in CAPITAL should return TimeEntry with that client and project info", () => {
    text = "@INL, #PROPOSALS, "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "inl",
      date: "",
      durationMins: 1,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })
  test("with a string having a client tag and a valid partial project tag in any string format that matches a valid client and project should return TimeEntry with that client and project info", () => {
    text = "@GlobAlWateRPArtnerShip, #PrOpOsAlS, "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 1,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 1.15 should return TimeEntry with that client, project and duration (in min) info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 1.15, "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 69,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format .25 should return TimeEntry with that client, project and duration (in min) info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, .25, "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 15,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and duration of 12.01 should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 12.01, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and negative duration should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, -1.01, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and with duration in format 1h should return TimeEntry with that client, project and duration (in min) info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 1h, "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 60,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 1h30 should return TimeEntry with that client, project and duration (in min) info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 1h30, "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 90,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 12h01 should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 12h01, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and with duration in format -1h should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, -1h01, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })
  test("with a string having valid client and project tags and with duration in format -1h31 should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, -1h31, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and with duration in format :45 should return TimeEntry with that client, project and duration (in min) info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, :45, "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 45,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 2:15 should return TimeEntry with that client, project and duration (in min) info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 2:15 "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 135,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and duration of 12:01 should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 12:01, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and with duration in format -1:45 should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, -1:45, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and with duration in format -:45 should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, -:45, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and with duration in format 55min should return TimeEntry with that client, project and duration (in min) info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 55min "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 55,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 95MIN should return TimeEntry with that client, project and duration (in min) info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 95MIN, "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 95,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 105mIn should return TimeEntry with that client, project and duration (in min) info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 105mIn "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 105,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and duration of 721min should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 721min, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and with duration in format 240m should return TimeEntry with that client, project and duration (in min) info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 240m, "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 240,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 360M should return TimeEntry with that client, project and duration (in min) info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 360M, "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 360,
      projectId: "business: proposals",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and duration of 721m should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 721m, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and more than one duration tag should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 1.01, 25min, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and more than one duration tag should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 1.01, 1.25, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and more than one duration tag should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 1h10, 1h25, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and more than one duration tag should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 10min, 25min, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and more than one duration tag should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 5m, 45m, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and invalid duration format 1.25min tag should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 1.25min, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and invalid duration format 1h25min tag should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 1h25min, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and invalid duration format 2:15min tag should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 2:15min, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having valid client and project tags and invalid duration format :25min tag should return undefined", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, :25min, A description"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having only a valid client tag and a description should return TimeEntry with that client and description info", () => {
    text = "@GlobAlWateRPArtnerShip, A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 1,
      projectId: "",
      description: "A description",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a valid client, project tags and a description should return TimeEntry with that client and description info", () => {
    text = "@GlobAlWateRPArtnerShip, #Proposals, A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 1,
      projectId: "business: proposals",
      description: "A description",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client, project and duration tags and a description should return TimeEntry with that client, project and duration (in min) and description info", () => {
    text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 360M, A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "globalwaterpartnership",
      date: "",
      durationMins: 360,
      projectId: "business: proposals",
      description: "A description",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having only a project tag that matches a valid project should return TimeEntry with that project info", () => {
    text = "#Out,"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "",
      date: "",
      durationMins: 1,
      projectId: "out",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a project tag that matches a valid project and duration should return TimeEntry with that project and duration (in min) info", () => {
    text = "#Out, 1.25"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "",
      date: "",
      durationMins: 75,
      projectId: "out",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a project tag that matches a valid project a duration and description should return TimeEntry with that project, duration (in min) and description info", () => {
    text = "#Out, 3.25, A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "",
      date: "",
      durationMins: 195,
      projectId: "out",
      description: "A description",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having only a project tag that matches a valid project but requires a client undefined", () => {
    text = "#Business: Proposals,"
    expect(timeEntryParser(text)).toBe(undefined)
  })

  test("with a string having only a project tag that matches a valid project and a description should return TimeEntry with that project and description info", () => {
    text = "#Out, A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "",
      date: "",
      durationMins: 1,
      projectId: "out",
      description: "A description",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })
})
