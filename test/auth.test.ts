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

  test("persists the newly created team", async ({ page }) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam("herb", "DevResults")
    await expect(page).toBeLoggedIn()

    await page.reload()

    await expect(page).toBeLoggedIn()
  })

  test("lets me log in with an arbitrary name", async ({ page }) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam("reginald", "DevResults")
    await expect(page).toBeLoggedIn("reginald")
  })
})
