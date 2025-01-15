import { expect, test } from "@playwright/test"
import { newBrowser } from "./helpers/App"

const userName = "herb"
const teamName = "DevResults"

test("creates a time entry", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createTimeEntry("90min #out")
  await expect(herb.hoursArea()).toContainText("1:30")
  await expect(herb.hoursArea()).toContainText("Out")
})

test("creates two consecutive time entries (using enter key)", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  const timeEntry = herb.firstTimeEntryInput()
  await timeEntry.click()
  await herb.page.keyboard.type("1h #out")
  await herb.page.keyboard.press("Enter")
  await herb.page.keyboard.type("2h #overhead")
  await herb.page.keyboard.press("Enter")

  await expect(herb.hoursArea()).toContainText("1:00")
  await expect(herb.hoursArea()).toContainText("Out")
  await expect(herb.hoursArea()).toContainText("2:00")
  await expect(herb.hoursArea()).toContainText("Overhead")
})

test("creates two consecutive time entries (using tab key)", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  const timeEntry = herb.firstTimeEntryInput()
  await timeEntry.click()
  await herb.page.keyboard.type("1h #out")
  await herb.page.keyboard.press("Tab")
  await herb.page.keyboard.type("2h #overhead")
  await herb.page.keyboard.press("Tab")

  await expect(herb.hoursArea()).toContainText("1:00")
  await expect(herb.hoursArea()).toContainText("Out")
  await expect(herb.hoursArea()).toContainText("2:00")
  await expect(herb.hoursArea()).toContainText("Overhead")
})

test("creates two time entries at once", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  const timeEntry = herb.firstTimeEntryInput()
  await timeEntry.click()
  await herb.createTimeEntry(`
    1h #out
    2h #overhead`)

  await expect(herb.hoursArea()).toContainText("1:00")
  await expect(herb.hoursArea()).toContainText("Out")
  await expect(herb.hoursArea()).toContainText("2:00")
  await expect(herb.hoursArea()).toContainText("Overhead")
})

test("rejects a time entry containing no duration", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  // try to create an invalid time entry with no duration
  await herb.createTimeEntry("#out")

  // the input is invalid
  const input = herb.firstTimeEntryInput()
  await expect(input).toHaveAttribute("aria-invalid", "true")

  // the input is still focused
  await expect(input).toBeFocused()

  // the error message is displayed
  const errorMessageId = await input.getAttribute("aria-errormessage")
  const errorMessage = herb.page.locator(`#${errorMessageId}`)
  await expect(errorMessage).toContainText("No duration found")

  // the entry wasn't created
  await expect(herb.hoursArea()).not.toContainText("Out")
})

test("accepts a time entry once mistakes have been corrected", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  // try to create an invalid time entry with no duration
  const input = herb.firstTimeEntryInput()
  await input.click()
  await herb.page.keyboard.type("#out")
  await herb.page.keyboard.press("Enter")

  // the input is invalid
  await expect(input).toHaveAttribute("aria-invalid", "true")
  const errorMessageId = await input.getAttribute("aria-errormessage")
  const errorMessage = herb.page.locator(`#${errorMessageId}`)
  await expect(errorMessage).toContainText("No duration found")

  // the entry wasn't created
  await expect(herb.hoursArea()).not.toContainText("Out")

  // correct the mistake
  await herb.page.keyboard.type(" 1h")
  await herb.page.keyboard.press("Enter")

  // the error is no longer visible
  await expect(errorMessage).not.toBeVisible()

  // the entry was created
  await expect(herb.hoursArea()).toContainText("1:00")
  await expect(herb.hoursArea()).toContainText("Out")
})

test("persists a time entry", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createTimeEntry("90min #out")
  await expect(herb.hoursArea()).toContainText("1:30")
  await expect(herb.hoursArea()).toContainText("Out")

  // reload the page
  await herb.reload()

  // the entry is still there
  await expect(herb.hoursArea()).toContainText("1:30")
  await expect(herb.hoursArea()).toContainText("Out")
})

test("edits a time entry", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createTimeEntry("90min #out")

  const timeEntry = herb.firstTimeEntry()
  await expect(timeEntry).toContainText("1:30")
  await expect(timeEntry).toContainText("Out")

  // double-click to edit
  await timeEntry.dblclick()

  // change the text
  await herb.page.keyboard.type("2h #overhead")
  await herb.page.keyboard.press("Enter")

  // the entry is updated
  await expect(timeEntry).toContainText("2:00")
  await expect(timeEntry).toContainText("Overhead")

  // the previous entry is gone
  await expect(herb.hoursArea()).not.toContainText("1:30")
  await expect(herb.hoursArea()).not.toContainText("Out")
})

test("deletes a time entry by clearing its text", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createTimeEntry("90min #out")

  await expect(herb.hoursArea()).toContainText("1:30")
  await expect(herb.hoursArea()).toContainText("Out")

  // edit the entry
  const timeEntry = herb.firstTimeEntry()
  await timeEntry.dblclick()

  // remove the text
  await herb.page.keyboard.press("Delete")
  await herb.page.keyboard.press("Enter")

  // the time entry is gone
  await expect(herb.hoursArea()).not.toContainText("1:30")
  await expect(herb.hoursArea()).not.toContainText("Out")
})
