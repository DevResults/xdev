/* eslint-disable @typescript-eslint/no-inferrable-types */
import { expect as _expect, type Page } from "@playwright/test"
import { App } from "./App"

export const expect = (app: App) => {
  return _expect.extend({
    toSeeContact: async (page: Page, name: string) => {
      const members = await app.contacts()
      try {
        await _expect(members).toContainText(name)
        return {
          message: () => "contact is visible",
          pass: true,
        }
      } catch (e: any) {
        return {
          message: () => `contact is not visible`,
          pass: false,
        }
      }
    },
    toBeLoggedIn: async (page, name) => {
      const sidebar = await app.sidebar()
      try {
        await _expect(sidebar).toContainText(name)
        return {
          message: () => "user is logged in",
          pass: true,
        }
      } catch (e: any) {
        return {
          message: () => `user is not logged in`,
          pass: false,
        }
      }
    },
  })
}
