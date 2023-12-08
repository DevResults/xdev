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

    await xdev.createDone(doneText)
    const doneEntry = await xdev.firstDoneEntry()
    await expect(doneEntry).toContainText(doneText)
  })

  test("persists a done", async ({ page }) => {
    const xdev = await new BasePage(page).start()
    await xdev.createTeam(userName, teamName)

    await xdev.createDone(doneText)
    const doneEntry = await xdev.firstDoneEntry()
    await expect(doneEntry).toContainText(doneText)

    await pause(500)
    await page.reload()

    const doneEntryAfterReload = await xdev.firstDoneEntry()
    await expect(doneEntryAfterReload).toContainText(doneText)
  })
})
