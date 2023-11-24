import { test, expect, type Page } from "@playwright/test"

const { describe } = test

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

describe("Create team", () => {
  test("signs user in", async ({ page }) => {
    // provide first name
    await page.getByRole("textbox").fill("herb")
    await page.getByRole("button").click()

    // press "create a team"
    await page.getByRole("button", { name: "Create" }).click()

    // provide team name
    await page.getByRole("textbox").fill("DevResults")
    await page.getByRole("button").click()

    // click on user menu
    await page.getByRole("button", { name: "Herb Caudill" }).click()
    // check for user name
    await expect(page.getByText("Herb Caudill")).toBeVisible()
  })

  test("persists the newly created team", async ({ page }) => {
    // provide first name
    await page.getByRole("textbox").fill("herb")
    await page.getByRole("button").click()

    // press "create a team"
    await page.getByRole("button", { name: "Create" }).click()

    // provide team name
    await page.getByRole("textbox").fill("DevResults")
    await page.getByRole("button").click()

    // click on user menu
    await page.getByRole("button", { name: "Herb Caudill" }).click()
    // check for user name
    await expect(page.getByText("Herb Caudill")).toBeVisible()

    await page.reload()

    // click on user menu
    await page.getByRole("button", { name: "Herb Caudill" }).click()
    // check for user name
    await expect(page.getByText("Herb Caudill")).toBeVisible()
  })
})
