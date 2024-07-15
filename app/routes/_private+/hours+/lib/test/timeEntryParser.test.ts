import { describe, expect, test } from "vitest"
import { timeEntryParser } from "../timeEntryParser"

describe("timeEntryParser", () => {
  test("with an empty string should return undefined", () => {
    const text = ""
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having only a client tag that matches a valid client should return undefined", () => {
    const text = "@aba "
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having a valid client tag in the beggining it should extract it correctly", () => {
    const text = "@aba #someProjectTag 2.25 A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having a valid client tag in the middle of text it should extract it correctly", () => {
    const text = "#someProjectTag 2.25 @aba A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having a valid client tag in the end of text it should extract it correctly", () => {
    const text = "#someProjectTag 2.25 A description @aba"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having more than one valid client tag in the text it should extract all of them correctly", () => {
    const text = "@gLoBalWaTeRpArTnErShIp #someProjectTag 2.25 A description @aba"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having a valid project tag in the beginning it should extract it correctly", () => {
    const text = "#Business: Proposals @aba "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0001",
      date: "",
      durationMins: 1,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a project tag in the middle of text it should extract it correctly", () => {
    const text = "@aba #business: proposals "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0001",
      date: "",
      durationMins: 1,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a project tag in the end of text it should extract it correctly", () => {
    const text = "@aba #bUsInEsS: PrOpOsAlS"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0001",
      date: "",
      durationMins: 1,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having more than one project tag in the text it should extract all of them correctly", () => {
    const text = "#business: proposals #oVeRHeAd 2.25 A description @aba"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having a valid partial project tag in the text it should extract all of them correctly", () => {
    const text = "#proposals @aba"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0001",
      date: "",
      durationMins: 1,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having only a project tag that matches a valid client should return undefined", () => {
    const text = "#proposals "
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string a client and a project tag that matches a valid client and project should return TimeEntry with client and project info", () => {
    const text = "@inl #PROPOSALS"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0004",
      date: "",
      durationMins: 1,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having only a client tag in CAPITAL and a project tag that matches a valid client and project should return TimeEntry with that client and project info", () => {
    const text = "@INL #overhead"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0004",
      date: "",
      durationMins: 1,
      projectId: "0003",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having only a client tag in any string format that matches a valid client should return TimeEntry with that client info", () => {
    const text = "@GlobAlWateRPArtnerShip #overhead"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 1,
      projectId: "0003",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having two projects should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #proposals #overhead"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having only a client tag in CAPITAL that matches a valid client should return undefined (project is required)", () => {
    const text = "@INL "
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having a valid client tag and project tag should return TimeEntry with that client and project info", () => {
    const text = "@inl #Business: Proposals "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0004",
      date: "",
      durationMins: 1,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a valid client tag or project tag in CAPITAL should return TimeEntry with that client and project info", () => {
    const text = "@INL #PROPOSALS "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0004",
      date: "",
      durationMins: 1,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a client tag and project tags in any string format that matches a valid client and project should return TimeEntry with that client and project info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 1,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a valid client tag and a valid partial project tag should return TimeEntry with that client and project info", () => {
    const text = "@inl #Proposals"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0004",
      date: "",
      durationMins: 1,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a valid client tag and a valid partial project tag both in CAPITAL should return TimeEntry with that client and project info", () => {
    const text = "@INL #PROPOSALS "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0004",
      date: "",
      durationMins: 1,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a client tag and a valid partial project tag in any string format that matches a valid client and project should return TimeEntry with that client and project info", () => {
    const text = "@GlobAlWateRPArtnerShip #PrOpOsAlS "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 1,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 1.15 should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 1.15 "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 69,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format .25 should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS .25 "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 15,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and duration of 12.01 should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 12.01 A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and negative duration should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS -1.01 A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and with duration in format 1h should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 1h "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 60,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 1h30 should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 1h30 "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 90,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and duration of 12h01 should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 12h01 A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and negative duration should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS -1h01 A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and with duration in format -1h31 should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS -1h31 A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and with duration in format 1h should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 1h "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 60,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 1h should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 1H "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 60,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format :45 should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS :45 "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 45,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 2:15 should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 2:15 "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 135,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format :45 should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS :45 "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 45,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format -:45 should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS -:45 A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and duration of 12:01 should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, 12:01, A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and with duration in format -1:45 should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip, #BuSIneSs: PrOpOsAlS, -1:45, A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and with duration in format 55min should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 55min "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 55,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 95MIN should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 95MIN "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 95,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 105mIn should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 105mIn "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 105,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 105mIn should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 105MIN "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 105,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and duration of 721min should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 721min A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and with duration in format 240m should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 240m "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 240,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 360M should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 360M "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 360,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 240m should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "240m @GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 240,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and with duration in format 360M should return TimeEntry with that client, project and duration (in min) info", () => {
    const text = "@GlobAlWateRPArtnerShip 360M #BuSIneSs: PrOpOsAlS "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 360,
      projectId: "0001",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client and project tags and duration of 721m should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 721m A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and more than one duration tag should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 1.01 25min A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and more than one duration tag should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 1.01 1.25 A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and more than one duration tag should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 1h10 1h25 A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and more than one duration tag should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 10min 25min A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and more than one duration tag should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 5m 45m A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having valid client and project tags and invalid duration format 1.25min tag should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS, 1.25min A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  // test("with a string having valid client and project tags and invalid duration format 1h25min tag should return undefined", () => {
  //   const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 1h25min A description"
  //   expect(timeEntryParser(text)).toBe(undefined)
  // })

  test("with a string having valid client and project tags and invalid duration format 2:15min tag should return undefined", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 2:15min A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  // test("with a string having valid client and project tags and invalid duration format :25min tag should return undefined", () => {
  //   const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS :25min A description"
  //   expect(timeEntryParser(text)).toBe(undefined)
  // })

  test("with a string having only a valid client tag and a description should return TimeEntry with undefined", () => {
    const text = "@GlobAlWateRPArtnerShip A description"
    expect(timeEntryParser(text)).toBeUndefined()
  })

  test("with a string having a valid client, project tags and a description should return TimeEntry with that client and description info", () => {
    const text = "@GlobAlWateRPArtnerShip #Proposals A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 1,
      projectId: "0001",
      description: "A description",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client, project and duration tags and a description should return TimeEntry with that client, project and duration (in min) and description info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 360M A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 360,
      projectId: "0001",
      description: "A description",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having only a project tag that matches a valid project should return TimeEntry with that project info", () => {
    const text = "#Out "
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "",
      date: "",
      durationMins: 1,
      projectId: "0002",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a project tag that matches a valid project and duration should return TimeEntry with that project and duration (in min) info", () => {
    const text = "#Out 1.25"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "",
      date: "",
      durationMins: 75,
      projectId: "0002",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having a project tag that matches a valid project a duration and description should return TimeEntry with that project, duration (in min) and description info", () => {
    const text = "#Out 3.25 A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "",
      date: "",
      durationMins: 195,
      projectId: "0002",
      description: "A description",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having valid client, project and duration tags and a description should return TimeEntry with that client, project and duration (in min) and description info", () => {
    const text = "@GlobAlWateRPArtnerShip #BuSIneSs: PrOpOsAlS 360M A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "0005",
      date: "",
      durationMins: 360,
      projectId: "0001",
      description: "A description",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })

  test("with a string having only a project tag that matches a valid project and a description should return TimeEntry with that project and description info", () => {
    const text = "#Out A description"
    const timeEntry = {
      id: "",
      userId: "",
      clientId: "",
      date: "",
      durationMins: 1,
      projectId: "0002",
      description: "A description",
    }
    expect(timeEntryParser(text)).toStrictEqual(timeEntry)
  })
})
