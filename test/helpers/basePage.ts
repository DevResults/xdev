import type { BrowserContext, Page } from "@playwright/test"
import { assert } from "../../src/util/assert"
import { expect } from "../helpers/expect"

export const newBrowser = async (context: BrowserContext) => {
  const browser = await context.browser()!.newContext()
  const page = await browser.newPage()
  return new BasePage(page).start()
}

export class BasePage {
  userName?: string
  teamName?: string

  constructor(readonly page: Page) {
    this.page = page
  }

  async start() {
    await this.page.goto("/")
    return this
  }

  get expect() {
    return expect(this.page)
  }

  async enterFirstName(firstName: string) {
    await this.page.getByLabel("first name").fill(firstName)
  }

  async enterTeamName(teamName: string) {
    await this.page.getByLabel("name for your team").fill(teamName)
  }

  async pressButton(name?: string) {
    await this.page.getByRole("button", { name }).click()
  }

  async pressEnter() {
    await this.page.keyboard.press("Enter")
  }

  async createTeam(userName: string, teamName: string) {
    // provide first name
    await this.enterFirstName(userName)
    await this.pressButton()

    // press "create a team"
    await this.pressButton("Create")

    // provide team name
    await this.enterTeamName(teamName)
    await this.pressButton()

    this.userName = userName
    this.teamName = teamName
  }

  async clickUserMenu() {
    assert(this.userName)
    await this.page.getByTitle(this.userName).click()
  }

  async getClipboard() {
    return this.page.evaluate<string>("navigator.clipboard.readText()")
  }

  async createMemberInvitation() {
    await this.clickUserMenu()
    await this.pressButton("Manage team")
    await this.pressButton("Invite members")
    await this.pressButton("Invite")
    await this.pressButton("Copy")
    await this.page.keyboard.press("Escape")
    const invitationCode: string = await this.getClipboard()
    return invitationCode
  }
}
