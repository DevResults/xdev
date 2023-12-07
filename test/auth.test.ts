import { test, type BrowserContext } from "@playwright/test"
import { BasePage, newBrowser } from "./helpers/basePage"
import { expect } from "./helpers/expect"

const { describe } = test

const userName = "herb"
const teamName = "DevResults"

describe("Create team", () => {
  test("creates a team", async ({ page }) => {
    const xdev = await new BasePage(page).start()
    await xdev.createTeam(userName, teamName)
    await xdev.expect.toBeLoggedIn()
  })

  test("can use the enter key to submit", async ({ page }) => {
    const xdev = await new BasePage(page).start()
    await xdev.enterFirstName(userName)
    await xdev.pressEnter()

    // press "create a team"

    await xdev.pressButton("Create")

    // provide team name
    await xdev.enterTeamName(teamName)
    await xdev.pressEnter()

    await xdev.expect.toBeLoggedIn()
  })

  test("team is persisted", async ({ page }) => {
    const xdev = await new BasePage(page).start()
    await xdev.createTeam(userName, teamName)
    await xdev.expect.toBeLoggedIn()

    await page.reload()

    await xdev.expect.toBeLoggedIn()
  })

  test("logs in with an arbitrary name", async ({ page }) => {
    const xdev = await new BasePage(page).start()
    await xdev.createTeam("reginald", teamName)
    await xdev.expect.toBeLoggedIn("reginald")
  })
})

describe("Invitations", () => {
  test("creates a member invitation", async ({ page }) => {
    const alice = await new BasePage(page).start()
    await alice.createTeam(userName, teamName)
    const invitationCode = await alice.createMemberInvitation()

    expect(invitationCode.length).toBeGreaterThan(50)
    expect(invitationCode).toContain("_")
  })

  test("uses an invitation", async ({ context }) => {
    const alice = await newBrowser(context)
    await alice.createTeam(userName, teamName)
    const invitationCode = await alice.createMemberInvitation()

    const bob = await newBrowser(context)
    await bob.enterFirstName("bob")
    await bob.pressButton()
    await bob.pressButton("Join")
  })
})
