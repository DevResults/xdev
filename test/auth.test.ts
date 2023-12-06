import { test, type Page } from "@playwright/test"
import { XdevPage } from "./helpers/basePage"
import { expect } from "./helpers/expect"

const { describe } = test

const name = "herb"
const teamName = "DevResults"

describe("Create team", () => {
  const setup = async (page: Page) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    return xdev
  }

  test("creates a team", async ({ page }) => {
    const xdev = await setup(page)
    await xdev.createTeam(name, teamName)
    await expect(page).toBeLoggedIn()
  })

  test("can use the enter key to submit", async ({ page }) => {
    await setup(page)
    await page.getByRole("textbox").fill(name)
    await page.keyboard.press("Enter")

    // press "create a team"
    await page.getByRole("button", { name: "Create" }).click()

    // provide team name
    await page.getByRole("textbox").fill(teamName)
    await page.keyboard.press("Enter")

    await expect(page).toBeLoggedIn()
  })

  test("team is persisted", async ({ page }) => {
    const xdev = await setup(page)
    await xdev.createTeam(name, teamName)
    await expect(page).toBeLoggedIn()

    await page.reload()

    await expect(page).toBeLoggedIn()
  })

  test("logs in with an arbitrary name", async ({ page }) => {
    const xdev = await setup(page)
    await xdev.createTeam("reginald", teamName)
    await expect(page).toBeLoggedIn("reginald")
  })
})

describe("Create invitation", () => {
  const setup = async (page: Page) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam(name, teamName)
    return xdev
  }

  test("creates a member invitation", async ({ page }) => {
    await setup(page)
    await page.getByTitle(name).click()
    await page.getByRole("button", { name: "Manage team" }).click()
    await page.getByRole("button", { name: "Invite members" }).click()
    await page.getByRole("button", { name: "Invite" }).click()
    await page.getByRole("button", { name: "Copy" }).click()
    await page.keyboard.press("Escape")
    const invitationCode: string = await getClipboard(page)
    expect(invitationCode.length).toBeGreaterThan(50)
    expect(invitationCode).toContain("_")
  })
})

const getClipboard = async (page: Page) =>
  page.evaluate<string>("navigator.clipboard.readText()")
