/* eslint-disable @typescript-eslint/no-inferrable-types */
import { expect as baseExpect, type Page } from "@playwright/test"

export const expect = baseExpect.extend({
  async toBeLoggedIn(page: Page, name: string = "Herb") {
    // click on user menu
    await page.getByRole("button", { name }).click()
    // check for user name
    const userNameText = page.getByText(name)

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
