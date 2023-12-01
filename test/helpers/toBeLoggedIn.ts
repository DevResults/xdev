import { Page, expect } from "@playwright/test"

expect.extend({
  async toBeLoggedIn(page: Page) {
    // click on user menu
    await page.getByRole("button", { name: "Herb Caudill" }).click()
    // check for user name
    const userNameText = page.getByText("Herb Caudill")

    const check = await userNameText.isVisible()

    if (check) {
      return {
        message: () => "user is logged in",
        pass: true,
      }
    } else {
      return {
        message: () => `user is not logged in`,
        pass: false,
      }
    }
  },
})

declare global {
  namespace PlaywrightTest {
    interface Matchers<R> {
      toBeLoggedIn(): Promise<R>
    }
  }
}
