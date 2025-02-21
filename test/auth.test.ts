import { expect, test } from "@playwright/test"
import { newBrowser } from "./helpers/App"

test("creates a team", async ({ context }) => {
  const alice = await newBrowser(context)
  await alice.createTeam("Alice", "Alice & friends")
  await alice.expect.toBeLoggedIn("Alice")
})

test("can use the enter key to submit", async ({ context }) => {
  const alice = await newBrowser(context)
  const nameBox = await alice.enterFirstName("Alice")
  await alice.pressEnter(nameBox)

  // press "create a team"
  await alice.pressButton("Create")

  // provide team name
  const teamBox = await alice.enterTeamName("Alice & friends")
  await alice.pressEnter(teamBox)

  await alice.expect.toBeLoggedIn("Alice")
})

test("team is persisted", async ({ context }) => {
  const alice = await newBrowser(context)
  await alice.createTeam("Alice", "Alice & friends")
  await alice.expect.toBeLoggedIn("Alice")

  await alice.reload()

  await alice.expect.toBeLoggedIn("Alice")
})

test("logs in with an arbitrary name", async ({ context }) => {
  const reginald = await newBrowser(context)
  await reginald.createTeam("Reginald", "Alice & friends")
  await reginald.expect.toBeLoggedIn("Reginald")
})

test("is populated with DevResults team", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam("herb", "DevResults")
  await herb.expect.toBeLoggedIn("Herb")
  await herb.navigateTo("Team")
  await herb.navigateTo("Members")
  await herb.expect.toSeeContact("Herb Caudill")
  await herb.expect.toSeeContact("Ritika Bhasker")
  await herb.expect.toSeeContact("Fred Pinto")
})

test("creates a member invitation", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam("herb", "DevResults")

  const invitationCode = await herb.invite("Ritika Bhasker")

  expect(invitationCode.length).toBeGreaterThan(12)

  await herb.expect.toBeLoggedIn("Herb")
})

test("uses an invitation to join as member", async ({ context }) => {
  // This ensures that there's more than one team on the sync server, since that was causing
  // intermittent test failures at one point.
  const noise = await newBrowser(context)
  await noise.createTeam("noise", `Noise team`)

  const herb = await newBrowser(context)
  await herb.createTeam("herb", "DevResults")
  const invitationCode = await herb.invite("Ritika Bhasker")

  const ritika = await newBrowser(context)
  await ritika.joinAsMember("ritika", invitationCode)
  await ritika.expect.toBeLoggedIn("Ritika Bhasker")
})

test("can remove member", async ({ context }) => {
  const noise = await newBrowser(context)
  await noise.createTeam("noise", `Noise team`)

  const herb = await newBrowser(context)
  await herb.createTeam("herb", "DevResults")

  const invitationCode = await herb.invite("Shane Kunkle")
  const shane = await newBrowser(context)
  await shane.joinAsMember("shane", invitationCode)
  await shane.expect.toBeLoggedIn("Shane Kunkle")

  await herb.deleteContact("shane")
  await herb.reload()
  await herb.expect.not.toSeeContact("Shane Kunkle")
})

test("sees new members when they join", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam("herb", "DevResults")
  const invitationCode = await herb.invite("Ritika Bhasker")

  const ritika = await newBrowser(context)
  await ritika.joinAsMember("ritika", invitationCode)

  await ritika.expect.toBeLoggedIn("Ritika Bhasker")

  await herb.expect.toSeeContact("Ritika Bhasker")
})

test("can't use a revoked invitation to join as member", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam("herb", "DevResults")
  const invitationCode = await herb.invite("Ritika Bhasker")
  await herb.revoke("Ritika Bhasker")

  const ritika = await newBrowser(context)
  await ritika.joinAsMember("ritika", invitationCode)
  await ritika.expect.toBeLoggedOut()
})

test("can join in a second browser instance with a device code invitation", async ({ context }) => {
  const chromiumBrowser = await newBrowser(context)
  await chromiumBrowser.createTeam("herb", "DevResults")

  const deviceCodeInvitation = await chromiumBrowser.createDeviceInvitation()

  const devicesListBrowser1 = await chromiumBrowser.devices()
  let deviceCount = await devicesListBrowser1.count()

  test.expect(deviceCount).toBe(1)

  // Spinning up a second browser instance (an incognito window)
  const chromiumBrowserContext2 = await context.browser()!.newContext()
  const chromiumBrowser2 = await newBrowser(chromiumBrowserContext2)
  await chromiumBrowser2.linkDevice("herb", deviceCodeInvitation)
  await chromiumBrowser2.expect.toBeLoggedIn("Herb Caudill")
  await chromiumBrowser2.navigateTo("Settings")
  await chromiumBrowser2.navigateTo("Devices")

  // verify device count on new device
  const devicesListBrowser2 = await chromiumBrowser2.devices()
  deviceCount = await devicesListBrowser2.count()
  test.expect(deviceCount).toBe(2)

  // verify device count has increased on original device
  deviceCount = await devicesListBrowser1.count()
  test.expect(deviceCount).toBe(2)
})

test("can sign out", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam("herb", "DevResults")
  await herb.expect.toBeLoggedIn("Herb")
  await herb.signOut()
  await herb.expect.toBeLoggedOut()
})

test.fixme("user can create two DevResults teams", async ({ context }) => {
  // this test was built to debug a specific bug where a single user
  // was unable to create a devresults team, log out and then create a
  // second devresults team
  const herb = await newBrowser(context)
  await herb.createTeam("herb", "DevResults")
  await herb.expect.toBeLoggedIn("Herb")
  await herb.signOut()
  await herb.expect.toBeLoggedOut()
  await herb.pressButton("Sign in again")
  await herb.createTeam("herb", "DevResults")
  await herb.expect.toBeLoggedIn("Herb")
})
