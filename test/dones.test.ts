import { test } from "@playwright/test"
import { XdevPage } from "./helpers/xdevPage"
import { expect } from "./helpers/toBeLoggedIn"

const { describe } = test

describe("Dones", () => {
  test("creates a done", async ({ page }) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam()
    const doneEntry = page.locator(".done-entry").first()
    await doneEntry.click()
    await doneEntry.fill("asdf")
    await doneEntry.press("Tab")
    await expect(doneEntry).toContainText("asdf")
  })

  test("persists a done", async ({ page }) => {
    const xdev = new XdevPage(page)
    await xdev.goto()
    await xdev.createTeam()
    const doneEntry = page.locator(".done-entry").first()
    await doneEntry.click()
    await doneEntry.fill("asdf")
    await doneEntry.press("Tab")
    await expect(doneEntry).toContainText("asdf")

    await pause(500)

    await page.reload()
    await expect(doneEntry).toContainText("asdf")
  })
})

const pause = async (ms: number) =>
  new Promise(resolve => {
    setTimeout(resolve, ms)
  })
