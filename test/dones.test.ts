import { expect, test } from "@playwright/test"
import { newBrowser } from "./helpers/App"

const userName = "herb"
const teamName = "DevResults"
const doneText = "Completed terabytes of coding and compiling"

test("creates a done", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createDone(doneText)
  const doneEntry = herb.firstDoneEntryInput()
  await expect(doneEntry).toContainText(doneText)
})

test("persists a done", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createDone(doneText)
  const doneEntry = herb.firstDoneEntryInput()
  await expect(doneEntry).toContainText(doneText)

  await herb.reload()

  const doneEntryAfterReload = herb.firstDoneEntryInput()
  await expect(doneEntryAfterReload).toContainText(doneText)
})

test("edits a done", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createDone(doneText)
  const doneEntry = herb.firstDoneEntryInput()
  await expect(doneEntry).toContainText(doneText)

  await doneEntry.click()
  await doneEntry.press("Control+A")
  await doneEntry.fill("Completed petabytes of coding and compiling")
  await doneEntry.press("Enter")

  await herb.reload()

  const doneEntryAfterReload = herb.firstDoneEntryInput()
  await expect(doneEntryAfterReload).toContainText("Completed petabytes of coding and compiling")
})

test("deletes a done", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createDone(doneText)

  const doneEntry = herb.firstDoneEntryInput()
  await expect(doneEntry).toContainText(doneText)
  await doneEntry.click()

  const deleteButton = herb.page.getByTitle("Delete")
  await deleteButton.click()

  const doneEntryAfterReload = herb.firstDoneEntryInput()
  await expect(doneEntryAfterReload).not.toContainText(doneText)
})

test("shows dones in team view", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createDone(doneText)

  await herb.pressButton("Dones")
  await expect(herb.page.locator("main")).toContainText(doneText)
})

test(`shows other team members' dones`, async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createDone(doneText)

  const invitationCode = await herb.invite("Ritika Bhasker")

  const ritika = await newBrowser(context)
  await ritika.joinAsMember("ritika", invitationCode)

  await ritika.pressButton("Dones")
  await expect(ritika.page.locator("main")).toContainText(doneText)

  await herb.navigateTo("My week")
  await expect(herb.page.locator("main")).toContainText(doneText)
})

test.fixme(`syncs edits to other members`, async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createDone(doneText)

  const invitationCode = await herb.invite("Ritika Bhasker")

  const ritika = await newBrowser(context)
  await ritika.joinAsMember("ritika", invitationCode)

  await ritika.navigateTo("Dones")
  await expect(ritika.page.locator("main")).toContainText(doneText)

  // herb edits the done

  await herb.navigateTo("My week")
  const doneEntry = herb.firstDoneEntryInput()
  await doneEntry.click()
  await doneEntry.press("Control+A")
  await doneEntry.fill("Completed petabytes of coding and compiling")
  await doneEntry.press("Enter")

  await expect(ritika.page.locator("main")).toContainText(
    "Completed petabytes of coding and compiling",
  )
})

test.fixme("likes a done", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam("herb", "DevResults")

  await herb.createDone(doneText)

  const invitationCode = await herb.invite("Ritika Bhasker")

  const ritika = await newBrowser(context)
  await ritika.joinAsMember("ritika", invitationCode)

  await ritika.navigateTo("Dones")

  const done = ritika.page.getByText(doneText)
  await done.click()

  const likes = ritika.page.getByText("👍🏿")
  await expect(likes).toBeVisible()
  await expect(likes).toHaveAttribute("title", "you liked this")
})
