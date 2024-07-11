import { test, expect } from "@playwright/test"
import { newBrowser } from "./helpers/App"

const userName = "herb"
const teamName = "DevResults"
const doneText = "Completed terabytes of coding and compiling"

test("creates a done", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createDone(doneText)
  const doneEntry = await herb.firstDoneEntry()
  await expect(doneEntry).toContainText(doneText)
})

test("persists a done", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createDone(doneText)
  const doneEntry = await herb.firstDoneEntry()
  await expect(doneEntry).toContainText(doneText)

  await herb.reload()

  const doneEntryAfterReload = await herb.firstDoneEntry()
  await expect(doneEntryAfterReload).toContainText(doneText)
})

test("shows dones in team view", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createDone(doneText)

  await herb.pressButton("Dones")
  await expect(herb.page.locator("main")).toContainText(doneText)
})
