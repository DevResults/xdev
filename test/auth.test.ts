import { test } from "@playwright/test"
import { XdevPage } from "./helpers/xdevPage"
import { expect } from "./helpers/toBeLoggedIn"

const { describe } = test

describe("Create team", () => {
  test("creates a team", async ({ page }) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam()
    await expect(page).toBeLoggedIn()
  })

  test("persists the newly created team", async ({ page }) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam()
    await expect(page).toBeLoggedIn()

    await page.reload()

    await expect(page).toBeLoggedIn()
  })
})
