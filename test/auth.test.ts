import { test } from "@playwright/test"
import { XdevPage } from "./helpers/basePage"
import { expect } from "./helpers/expect"

const { describe } = test

describe("Create team", () => {
  test("creates a team", async ({ page }) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam("herb", "DevResults")
    await expect(page).toBeLoggedIn()
  })

  test("can use the enter key to submit", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("textbox").fill("herb")
    await page.keyboard.press("Enter")

    // press "create a team"
    await page.getByRole("button", { name: "Create" }).click()

    // provide team name
    await page.getByRole("textbox").fill("DevResults")
    await page.keyboard.press("Enter")

    await expect(page).toBeLoggedIn()
  })

  test("team is persisted", async ({ page }) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam("herb", "DevResults")
    await expect(page).toBeLoggedIn()

    await page.reload()

    await expect(page).toBeLoggedIn()
  })

  test("logs in with an arbitrary name", async ({ page }) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam("reginald", "DevResults")
    await expect(page).toBeLoggedIn("reginald")
  })
})
