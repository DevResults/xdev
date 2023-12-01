import { expect, type Locator, type Page } from "@playwright/test"

export class XdevPage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  async goto() {
    await this.page.goto("/")
  }

  async createTeam() {
    // provide first name
    await this.page.getByRole("textbox").fill("herb")
    await this.page.getByRole("button").click()

    // press "create a team"
    await this.page.getByRole("button", { name: "Create" }).click()

    // provide team name
    await this.page.getByRole("textbox").fill("DevResults")
    await this.page.getByRole("button").click()
  }
}
