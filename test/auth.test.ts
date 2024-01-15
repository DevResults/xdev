import { test } from "@playwright/test"
import { newBrowser } from "./helpers/basePage"
import { expect } from "./helpers/expect"

const { describe } = test

const doneText = "Completed terabytes of coding and compiling"

describe("Create team", () => {
  test("creates a team", async ({ context }) => {
    const xdev = await newBrowser(context)
    await xdev.createTeam("alice", "alice & friends")
    await xdev.expect.toBeLoggedIn("alice")
  })

  test("can use the enter key to submit", async ({ context }) => {
    const xdev = await newBrowser(context)
    await xdev.enterFirstName("alice")
    await xdev.pressEnter()

    // press "create a team"

    await xdev.pressButton("Create")

    // provide team name
    await xdev.enterTeamName("alice & friends")
    await xdev.pressEnter()

    await xdev.expect.toBeLoggedIn("alice")
  })

  test("team is persisted", async ({ context }) => {
    const xdev = await newBrowser(context)
    await xdev.createTeam("alice", "alice & friends")
    await xdev.expect.toBeLoggedIn("alice")

    await xdev.reload()

    await xdev.expect.toBeLoggedIn("alice")
  })

  test("logs in with an arbitrary name", async ({ context }) => {
    const xdev = await newBrowser(context)
    await xdev.createTeam("reginald", "alice & friends")
    await xdev.expect.toBeLoggedIn("reginald")
  })
})

describe("Invitations", () => {
  test("creates a member invitation", async ({ context }) => {
    const alice = await newBrowser(context)
    await alice.createTeam("alice", "alice & friends")
    const invitationCode = await alice.createMemberInvitation()

    expect(invitationCode.length).toBeGreaterThan(50)
    expect(invitationCode).toContain("_")

    await alice.reload()
    await alice.expect.toBeLoggedIn("alice")
  })

  /*
  This test:
  - always passes when run in isolation
  - fails about half the time when run with other tests

  When the test succeeds, the sync server gets two sync messages from Alice: One immediately after
  the document is created, and the other after it is changed.

  When the test fails, the sync server only gets the first message.

  The issue has nothing to do with invitations per se; what's failing has to do with the
  automerge-repo sync process.

  Questions:

  - What is it about having other tests running that causes Alice's second sync message to either
    not go out, or not be received?

  */
  test("uses an invitation", async ({ context }) => {
    // This just creates another simultaneous connection to the same sync server, which causes the
    // test to fail intermittently even when run in isolation
    {
      const noise = await newBrowser(context)
      noise.createTeam("noise", `noise team`)
    }

    const alice = await newBrowser(context)
    await alice.createTeam("alice", "alice & friends")

    const invitationCode = await alice.createMemberInvitation()

    const bob = await newBrowser(context)
    await bob.joinAsMember("bob", invitationCode)

    await bob.expect.toBeLoggedIn("bob")
  })
})
