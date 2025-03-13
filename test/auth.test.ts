import { test } from "@playwright/test"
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

test("can sign out", async ({ context }) => {
  const herb = await newBrowser(context)
  await herb.createTeam("Herb", "DevResults")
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
