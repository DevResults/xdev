import { test } from "@playwright/test"
import { pause } from "../src/util/pause"
import { BasePage } from "./helpers/basePage"
import { expect } from "./helpers/expect"

const { describe } = test

const userName = "herb"
const teamName = "DevResults"
const doneText = "Completed terabytes of coding and compiling"

describe("Dones", () => {
  test("creates a done", async ({ page }) => {
    const xdev = await new BasePage(page).start()
    await xdev.createTeam(userName, teamName)
    const doneEntry = page.locator(".done-entry").first()
    await doneEntry.click()
    await doneEntry.fill(doneText)
    await doneEntry.press("Tab")
    await expect(doneEntry).toContainText(doneText)
  })

  test("persists a done", async ({ page }) => {
    const xdev = await new BasePage(page).start()
    await xdev.createTeam(userName, teamName)
    const doneEntry = page.locator(".done-entry").first()
    await doneEntry.click()
    await doneEntry.fill(doneText)
    await doneEntry.press("Tab")
    await expect(doneEntry).toContainText(doneText)

    await pause(500)
    await page.reload()

    await expect(doneEntry).toContainText(doneText)
  })
})
