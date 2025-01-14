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

test("rejects a time entry containing no duration", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  // try to create an invalid time entry with no duration
  await herb.createTimeEntry("#out")

  // expect the input to be invalid
  const input = herb.firstTimeEntryInput()
  await expect(input).toHaveAttribute("aria-invalid", "true")

  // check the corresponding error message
  const errorMessageId = await input.getAttribute("aria-errormessage")
  const errorMessage = herb.page.locator(`#${errorMessageId}`)
  await expect(errorMessage).toContainText("No duration found")
})

test("persists a time entry", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam(userName, teamName)

  await herb.createTimeEntry("90min #out")
  await expect(herb.hoursArea()).toContainText("1:30")
  await expect(herb.hoursArea()).toContainText("Out")

  await herb.reload()

  await expect(herb.hoursArea()).toContainText("1:30")
  await expect(herb.hoursArea()).toContainText("Out")
})
