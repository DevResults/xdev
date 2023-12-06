import type { Page } from "@playwright/test"

export class XdevPage {
  constructor(readonly page: Page) {
    this.page = page
  }

  async goto() {
    await this.page.goto("/")
  }

  async createTeam(userName: string, teamName: string) {
    // provide first name
    await this.page.getByRole("textbox").fill(userName)
    await this.page.getByRole("button").click()

    // press "create a team"
    await this.page.getByRole("button", { name: "Create" }).click()

    // provide team name
    await this.page.getByRole("textbox").fill(teamName)
    await this.page.getByRole("button").click()
  }
}
