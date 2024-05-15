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

test("can't use a junk invitation to join as member", async ({ context }) => {
  // not long enough to be an invite
  let junkee = await newBrowser(context)
  await junkee.joinAsMember("some member", "junk")
  await junkee.expect.toSeeErrorMessage("at least 8 characters")
  // client can tell this code is bad because we don't have a share that matches
  junkee = await newBrowser(context)
  await junkee.joinAsMember("some member", "junkadeedoo")
  await junkee.expect.toSeeErrorMessage("code doesn't look right")
  // client can tell this code is bad because it isn't base58
  junkee = await newBrowser(context)
  await junkee.joinAsMember("some member", "lots of junk")
  await junkee.expect.toSeeErrorMessage("only have letters and numbers")
})

test.fail("can't use a typo-ed invitation to join as member", async ({ context }) => {
  // note: the user bootstrapping means a devresults user has to do the team creation
  const herb = await newBrowser(context)
  await herb.createTeam("herb", "DevResults")
  // we also have to invite a real member of devresults team
  const invitationCode = await herb.invite("Ritika Bhasker")

  const typomaker = await newBrowser(context)
  // replace the last 4 (the actual invitation) so the client thinks the code could be valid (the first part matches a known share)
  await typomaker.joinAsMember("some member", invitationCode.slice(0, -4) + "xxxx")
  // this error doesn't show up because the server doesn't tell us the code is bad
  await typomaker.expect.toSeeErrorMessage("code doesn't look right")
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
