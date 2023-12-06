import { test } from "@playwright/test"
import { XdevPage } from "./helpers/xdevPage"
import { expect } from "./helpers/expect"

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

  // still using the old users list
  test("lets me log in with an arbitrary name", async ({ page }) => {
    await page.goto("/")

    // provide first name
    await page.getByRole("textbox").fill("Reginald")
    await page.getByRole("button").click()

    // press "create a team"
    await page.getByRole("button", { name: "Create" }).click()

    // provide team name
    await page.getByRole("textbox").fill("DevResults")
    await page.getByRole("button").click()

    await expect(page).toBeLoggedIn("Reginald")

    await page.reload()

    await expect(page).toBeLoggedIn("Reginald")
  })
})
