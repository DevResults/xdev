/* eslint-disable @typescript-eslint/no-inferrable-types */
import { expect as baseExpect, type Page } from "@playwright/test"

export const expect = baseExpect.extend({
  async toBeLoggedIn(page: Page, name: string) {
    // click on user menu
    await page.getByTitle(name).click()

    // check for user name
    const userNameText = page.locator("p").filter({ hasText: name })
    await userNameText.click()
    const check = await userNameText.isVisible()

    if (check) {
      return {
        message: () => "user is logged in",
        pass: true,
      }
    }

    return {
      message: () => `user is not logged in`,
      pass: false,
    }
  },
})
