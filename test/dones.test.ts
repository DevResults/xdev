import { expect, test, type BrowserContext } from "@playwright/test"
import { newBrowser } from "./helpers/App"

export const userName = "herb"
export const teamName = "DevResults"
const doneText = "Completed terabytes of coding and compiling"

const setup = async (context: BrowserContext) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)
  return { herb }
}

test("creates a done", async ({ context }) => {
  const { herb } = await setup(context)
  await herb.createDone(doneText)
  const doneEntry = herb.firstDoneEntryInput()
  await expect(doneEntry).toContainText(doneText)
})

test("persists a done", async ({ context }) => {
  const { herb } = await setup(context)

  await herb.createDone(doneText)
  const doneEntry = herb.firstDoneEntryInput()
  await expect(doneEntry).toContainText(doneText)

  await herb.reload()

  const doneEntryAfterReload = herb.firstDoneEntryInput()
  await expect(doneEntryAfterReload).toContainText(doneText)
})

test("edits a done", async ({ context }) => {
  const { herb } = await setup(context)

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
  const { herb } = await setup(context)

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
  const { herb } = await setup(context)

  await herb.createDone(doneText)

  await herb.pressButton("Dones")
  await expect(herb.page.locator("main")).toContainText(doneText)
})

test(`shows other team members' dones`, async ({ context }) => {
  const { herb } = await setup(context)

  await herb.createDone(doneText)

  const invitationCode = await herb.invite("Ritika Bhasker")

  const ritika = await newBrowser(context)
  await ritika.joinAsMember("ritika", invitationCode)

  await ritika.pressButton("Dones")
  await expect(ritika.page.locator("main")).toContainText(doneText)

  await herb.navigateTo("My week")
  await expect(herb.page.locator("main")).toContainText(doneText)
})

test(`syncs edits to other members`, async ({ context }) => {
  const { herb } = await setup(context)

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

test("likes a done", async ({ context }) => {
  const { herb } = await setup(context)

  await herb.createDone(doneText)

  const invitationCode = await herb.invite("Ritika Bhasker")

  const ritika = await newBrowser(context)
  await ritika.joinAsMember("ritika", invitationCode)

  {
    // ritika goes to the team dones page
    await ritika.navigateTo("Dones")

    // the done is visible and has no likes
    const done = ritika.page.locator("li").filter({ hasText: doneText })
    await expect(done).toBeVisible()
    await expect(done).not.toContainText("1")

    // they like the done
    const likeButton = done.getByRole("button", { name: "Click to like" }).first()
    await likeButton.click()

    // the done now has 1 like and ritika can see that they liked it
    await expect(done).toContainText("1")
    await expect(done.getByTitle("you liked this")).toBeVisible()
  }

  {
    // herb sees that the done has 1 like and it's from from ritika
    await herb.navigateTo("Dones")
    const done = herb.page.locator("li").filter({ hasText: doneText })
    await expect(done).toContainText("1")
    await expect(herb.page.getByTitle("Ritika liked this")).toBeVisible()
  }
})
