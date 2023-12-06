import { test } from "@playwright/test"
import { XdevPage } from "./helpers/basePage"
import { expect } from "./helpers/expect"

const { describe } = test

const doneText = "Completed terabytes of coding and compiling"

describe("Dones", () => {
  test("creates a done", async ({ page }) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam("herb", "DevResults")
    const doneEntry = page.locator(".done-entry").first()
    await doneEntry.click()
    await doneEntry.fill(doneText)
    await doneEntry.press("Tab")
    await expect(doneEntry).toContainText(doneText)
  })

  test("persists a done", async ({ page }) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam("herb", "DevResults")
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

const pause = async (ms: number) =>
  new Promise(resolve => {
    setTimeout(resolve, ms)
  })
