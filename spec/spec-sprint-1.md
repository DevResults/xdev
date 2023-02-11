**Specification**

# XDev deliverable 1: Weekly updates tool

## Overview

This is the proposed specification for deliverable 1 described in [this pitch](http://github.com/DevResults/DevResults/issues/3518).

### Background

As a team, **we need to stay abreast of what everyone else is doing**: How projects are going, decisions that have been made, important conversations we've had, and so on.

- At one time we did this orally during weekly meetings, but that's inefficient and doesn't scale.
- For a while we used [iDoneThis](https://www.idonethis.com/), but decided it involved more cost and overhead that it was worth.
- Currently we have a section for this in our standing weekly meeting agenda, with "tasks" where each person writes a sentence or two about what they've been up to.

This is a janky but good-enough solution. Absent other considerations, it wouldn't be worth developing custom in-house software just to improve this process.

However the larger context — as described [here](https://github.com/DevResults/DevResults/issues/3518#issuecomment-1276539830) and [here](https://github.com/orgs/DevResults/discussions/162#discussioncomment-4684781) — is that:

1. **We eventually intend to create a new product** from the ground up - perhaps something very DevResults-like (a Basecamp 2 to our Basecamp 1), or perhaps something more broadly applicable (a Trello to our FogBugz).
2. **We are intrigued by the local-first approach** — partly because it supports our current market's needs for offline use, but more generally because it returns to our customers sovereignty over their data, while promising to be simpler for us as developers in the long run.
3. **None of us has built a production local-first application before**, though, and we would like a low-risk way to become familiar with the technology.

In this context, an experiment to build a tool for weekly team updates is a good way to get started. It's a small enough project that we can build it in a single sprint, but it is actually useful to us, and can serve as a foundation for other tailor-made internal tools.

## Use case

The purpose of the existing team updates process is to give each of us a way to communicate our achievements during the week, along with anything else our teammates should know about.

> As a side note: The purpose of team updates is **_not_** to show how busy we've been, or to account exhaustively for our time.

The new tool will replace the current system of writing updates in weekly meeting agenda items.

## Goals

### Minimum viable product

- [x] I can "sign in" by choosing my name from a drop-down list.
- [x] Once signed in, I see a calendar view of the current work week and any entries I've already made.
- [x] I can enter one or more updates for any day.
- [x] I can modify or delete my updates at any time.
- [x] At weekly meeting, during study hall, I can review a consolidated list of everyone's entries for the week.

### Stretch

- [x] On my updates screen, I can navigate to any previous week.
- [x] On the consolidated list, I can navigate to any previous week.
- [x] I can react with a thumbs-up (or maybe with any emoji) to any update.
- [ ] I can associate an update with a client or project.
- [ ] I can choose to get a desktop reminder at a designated time each workday (or each week?). The reminder is delivered using the [Web Push Notifications API](https://web.dev/notifications/).

### Non-goals

- Authentication, encryption (see open issues, below)
- User management (for now we can just hard-code the list of users)

## Mockups

My updates screen:

![](../img/my-week-view.png)

Study hall view:

![](../img/weekly-summary.png)

## Details

### Front end

This will be a browser app with a URL, like xdev.devresults.com. We'll build it in React, and use [Tailwind](https://tailwindcss.com/) for styling.

### Back end

This will be local-first software: Each user will have a full set of the data on their own computer; so there is not a back end in the sense of an application server connected to a database.

We will use [automerge](http://github.com/automerge/automerge) and [automerge-repo](http://github.com/pvh/automerge-repo) for automatic, conflict-free synchronization.

There is a small, generic [sync server](https://github.com/pvh/automerge-repo/tree/main/packages/automerge-repo-sync-server) included in automerge-repo, which provides both communication and asynchronous persistence.

I've added a working [todo list demo](http://github.com/pvh/automerge-repo/tree/main/packages/automerge-repo-demo-todo) to automerge-repo, which we can take as a starting point.

## Open issues

I originally intended to include authentication and end-to-end encryption using [localfirst/auth](https://github.com/local-first-web/auth), but I'm still exploring how best to integrate that library with automerge-repo. I think for the purposes of this sprint it probably makes sense to have one less moving part and one less source of novelty for everyone.
