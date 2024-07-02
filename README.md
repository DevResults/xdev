# XDev: Project X for DevResults

This is a local-first application for internal use by DevResults staff.

## Developing

1. Clone this repo
2. Open VS Code and click "install" for VS Code recommended extensions
3. Install pnpm if needed `npm i -g pnpm`, then

```
pnpm install
pnpm dev
```

This will start a local sync server, and run `vite` in parallel to build and launch the application
with hot reloading after code changes.

## Tests and stories

#### Integration tests

Playwright tests are in `/tests`. The [Playwright VS Code
extension](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright) is the
easiest way to run these.

To run the tests in the command line:

```
pnpm test:pw
```

To open a browser-based UI for running the tests:

```
pnpm test:pw:ui
```

#### Unit tests

Vitest tests are in `app/**/lib/tests`. To run them in the command line in watch mode:

```
pnpm test
```

#### Performance benchmarks

Vitest includes a `bench` mode that performs benchmark tests. We're using this to run some performance
tests that we don't want to be run during normal test runs. These tests live in files named with
`*.benchmark.ts`. To run them in the command line in watch mode:

```
pnpm benchmark
```

#### Linter

The repository is set up to use XO for linting. The [XO VS Code
extension](https://marketplace.visualstudio.com/items?itemName=samverschueren.linter-xo) will
highlight any linting issues as you work.

To lint the whole codebase in the command line:

```
pnpm lint
```

#### Storybook stories

Stories show a given UI component in its different possible states. They are set up in
`app/**/ui/stories`.

To open the Storybook interface in dev mode with hot reloading:

```
pnpm storybook
```

## Repository structure

#### `/app`

As per Remix convention the `/app` folder contains the React website.

#### `/app/routes`

URL routes are defined by the folders and filenames in the `routes` folder.

[Remix's file convention](https://remix.run/docs/en/main/file-conventions/routes) lets you define
URL routes with folders and filenames in the `routes` folder.

We're using the [Remix Flat Routes](https://remix.run/docs/en/main/file-conventions/routes) plugin,
which gives us an extended version of that convention that lets you nest route folders and supports
colocating route-specific files (ui components, hooks, and other code).

```
📁 routes
   _index.tsx                               (redirects to /dones)
   📁 _private+
      📄 _private.tsx                       (layout for private routes; redirects as needed)
      📁 dones+
         📁 hooks
         📁 lib
         📁 ui
         📄 _dones.tsx                      /dones                   (layout + redirect)
         📄 me.tsx                          /dones/me                (redirect)
         📄 me.$date.tsx                    /dones/me/yyyy-mm-dd
         📄 team.tsx                        /dones/team              (redirect)
         📄 team.$date.tsx                  /dones/team/yyyy-mm-dd
      📁 team+
         📁 hooks
         📁 ui
         📄 _team.tsx                       /team
         📄 invite.tsx                      /team/invite

   📁 auth+
      📄 _auth.tsx                          (layout for auth routes)
      📄 begin.tsx                          /auth/begin
      📄 signout.tsx                        /auth/signout
      📁 setup+
         📄 _setup.tsx                      /auth/setup
         📄 _.create-team.tsx               /auth/setup/create-team
         📄 _.join-team.($code).tsx         /auth/setup/join-team
                                         OR /auth/setup/join-team/QwErTy123
```

These are the conventions we're using here:

**Folder names that end with +** define route segments.

- **Example:** The folder `auth+/setup+` defines the route `/auth/setup`.

**Dots . in file or folder names** define route segments.

- **Example:** The file `dones+/me.$date.tsx` defines the route `/dones/me/$date`

**The file starting with \_** is the _index_ for the route. It can contain a **page**, a **layout**,
a **redirect**, or some combination of those.

- **Example:** The file `routes/_index.tsx` serves the route `/`. It redirects to `/dones`.

- **Example:** The file `_private+/_private.tsx` provides the layout for all private routes. It
  wraps everything in an `<AuthContextProvider>`, which redirects to `/auth` routes as necessary.

- **Example:** The file `dones+/_dones.tsx` serves the route `/dones` and redirects us to
  `/dones/me/2024-03-10` (where `2024-03-08` is the first day of the current week). It also provides
  a layout for `/dones/me` and `/dones/team`.

- **Example:** The file `auth+/setup+/_setup.tsx` serves the route `/auth/setup` with a page giving
  3 choices for how to set up (join team, etc.)

**Route segments that start with \_** are _transparent_: They can contain routes without defining
routes themselves.

- **Example:** The folder `_private+/dones` defines the route `/dones`, not the route
  `/private/dones`.

**Route segments that start with $** are treated as route _parameters_.

- **Example:** `dones+/me.$date.tsx` serves routes like `/dones/me/2024-03-08`.

**Route parameters in parentheses** are _optional_.

- **Example:** `auth+/setup+/_.join-team.($code).tsx` serves `/auth/setup/join-team` as well as
  `/auth/setup/join-team/QwErTy123`

### Colocated files

Other folder names contain _colocated_ files that pertain to a specific route. For example:

- `**/context` contains context providers
- `**/ui` contains presentational components
- `**/hooks` contains React hooks
- `**/lib` contains utility functions

These folders exist within route folders, as well as at the root of the `/app` folder.

Files should be colocated in a route folder if they are used exclusively by a route and its
children. For example, `dones+/ui`, `dones+/lib` and `dones+/hooks` contain components, utilities,
and hooks that are used exclusively by the `/dones` routes. The root-level folders `app/context`,
`app/ui`, `app/hooks`, and `app/lib` contain code that might be referenced anywhere in the route
tree.

## Component architecture

- **Context providers** like `AuthContextProvider` and `DbContextProvider` should be the only
  components to interact directly with sources of truth like the localfirst/auth `Team` and
  `AuthProvider`, the automerge-repo `Repo`, and the IndexedDB database.

- **Hooks** like `useTeam`, `useAuth`, and `useDones` take the data from context and provide it to
  the app in a convenient format. They are also responsible for anything that creates or modifies
  data, like creating an invitation, editing a contact's information, or writing a new done to the
  repo.

- **Pages** and **layouts** (nodes in the route tree) invoke hooks, and use them to
  provide data and callbacks as props to presentational components.

- **Presentational components** (in `**/ui`) should be pure functions that take props and return
  markup. They should receive all the data they need from props; they shouldn't access context
  themselves, or call hooks that depend on context. They shouldn't express any business logic. This
  makes it possible to use Storybook to develop these components in isolation, in a variety of
  different states, rather than actually having to put the entire application in a given state to
  see how they'll look and behave.

- **Utility functions** (in `**/lib`) should also be pure functions. Preferably one function per
  file. It should be easy to use Vitest to unit-test these functions in isolation.

#### Example

- The **provider** `AuthContextProvider` guarantees child components that they will have a `Team`
  and a `Repo`.
- The `useTeam` **hook** assembles a list of contacts from the `Repo` and matches them up with their
  membership status from the `Team`.
- The **page** `_team.tsx` calls `useTeam` to get that data, along with a reference to `self`, the
  current user.
- The page passes those data as props to the `Members.tsx` **component**.

## Linking to local dependencies

This repo has two important dependencies that are under active development and that we are
contributing to: [@localfirst/auth](https://github.com/local-first-web/auth) (which we created), and
[Automerge Repo](https://github.com/automerge/automerge-repo) (which Ink & Switch created).[^1]

If you're working on one of those dependencies and need to see the effect of your changes in XDev,
you'll want to link to your local copy of that codebase. To do that, you first need to enable local
linking for each package of that monorepo:

1. Clone each of these repos locally
2. Run the following commands in the root directory of `automerge-repo`:

   ```
   pnpm install
   pnpm build
   pnpm -C ./packages/automerge-repo link --global
   pnpm -C ./packages/automerge-repo-network-broadcastchannel link --global
   pnpm -C ./packages/automerge-repo-network-websocket link --global
   pnpm -C ./packages/automerge-repo-react-hooks link --global
   pnpm -C ./packages/automerge-repo-storage-indexeddb link --global
   pnpm -C ./packages/automerge-repo-storage-nodefs link --global
   ```

3. Run the following commands in the root directory of `auth`:

   ```
   pnpm install
   pnpm build
   pnpm -C ./packages/auth link --global
   pnpm -C ./packages/auth-provider-automerge-repo link --global
   pnpm -C ./packages/auth-syncserver link --global
   pnpm -C ./packages/crypto link --global
   pnpm -C ./packages/crdx link --global
   pnpm -C ./packages/shared link --global
   ```

You only need to do that part once.

Then as needed, in the root directory of this repository, you can run `pnpm linklocal` to link to
your local clones of both dependencies. You can use e.g., `--include @localfirst --include provider`
to link only the packages that match one (or more) of the provided includes.

To further speed up the feedback loop, you can run `pnpm watch` on the dependency while running
`pnpm dev` on XDev; this way your code changes in the dependency will be immediately reflected in
XDev, sometimes without even requiring a reload.

Run `pnpm unlinklocal` to unlink both dependencies and reinstall the latest versions published on
npm.

[^1]:
    DevResults staff working on XDev should have commit rights to both of these; let @HerbCaudill
    know if that's not the case.

## Debugging

It can be frustrating to figure out what's going on in a decentralized system like this one. Here
are a couple of debugging techniques that I've found helpful:

### Simplifying logs

If you can capture the behavior you're trying to understand in a single Playwright test, you can run
the output from that test through the `clean-log.js` script in order to make it easier to understand.
Here's an example of how you'd do that in a zsh or PowerShell terminal.

```zsh
pnpm test:pw -g "uses an invitation" 2>&1 node ./scripts/clean-log.js > ./logs/log.txt
```

This script takes raw output like this:

```
localfirst:auth-provider:herb instantiating %o +0ms   {userName: herb, deviceId: ap1nrzldu0ec9q44wwhzaovh}
localfirst:auth-provider:noise instantiating %o +0ms   {userName: noise, deviceId: lij2z7fgoeel33h1zvxinrnu}
automerge-repo:websocket:browser:ws://localhost:3030 connecting +0ms
automerge-repo:websocket:browser:ws://localhost:3030 connecting +0ms
[2m[WebServer] [22m  [38;5;163;1mautomerge-repo:network:localhost [0mAdapters ready:  1 / 1 [38;5;163m+0ms[0m
automerge-repo:websocket:browser:ws://localhost:3030 open +2ms
[2m[WebServer] [22m  [38;5;166;1mlocalfirst:auth-provider:localhost [0mpeer-candidate 'ap1nrzldu0ec9q44wwhzaovh' [38;5;166m+3s[0m
automerge-repo:websocket:browser:ws://localhost:3030 open +2ms
[2m[WebServer] [22m  [38;5;166;1mlocalfirst:auth-provider:localhost [0mpeer-candidate 'lij2z7fgoeel33h1zvxinrnu' [38;5;166m+1ms[0m
automerge-repo:websocket:browser:ws://localhost:3030 peer: localhost +3ms
automerge-repo:websocket:browser:ws://localhost:3030 peer: localhost +2ms
automerge-repo:network:ap1nrzldu0ec9q44wwhzaovh Adapters ready:  +0ms    1 / 1
localfirst:auth-provider:herb peer-candidate %o +7ms   localhost
automerge-repo:network:lij2z7fgoeel33h1zvxinrnu Adapters ready:  +0ms    1 / 1
localfirst:auth-provider:noise peer-candidate %o +8ms   localhost
localfirst:auth-provider:herb adding team CfHVyEgQU2Vv +5ms
localfirst:auth-provider:noise adding team 6dCCp3rBRsdv +4ms
localfirst:auth-provider:herb createConnectionsForShare +2ms    CfHVyEgQU2Vv
localfirst:auth-provider:herb creating connections for %o +0ms   [localhost]
localfirst:auth-provider:noise createConnectionsForShare +2ms    6dCCp3rBRsdv
localfirst:auth-provider:herb sending join message %o +0ms   {type: join-shares, senderId: ap1nrzldu0ec9q44wwhzaovh, targetId: localhost, shareIdHashes: Array(1)}
localfirst:auth-provider:noise creating connections for %o +0ms   [localhost]
localfirst:auth-provider:noise sending join message %o +0ms   {type: join-shares, senderId: lij2z7fgoeel33h1zvxinrnu, targetId: localhost, shareIdHashes: Array(1)}
[2m[WebServer] [22m  [38;5;185;1mlocalfirst:auth:syncserver [0mGET /keys {} [38;5;185m+0ms[0m
[2m[WebServer] [22m  [38;5;166;1mlocalfirst:auth-provider:localhost [0mmessage from adapter { type: 'join-shares', senderId: 'ap1nrzldu0ec9q44wwhzaovh', targetId: 'localhost', shareIdHashes: [ '46HdqFy8rzX4jJuQPySe1XihTYVUEkWzyCGve6WeXHZh' ] } [38;5;166m+9ms[0m
[2m[WebServer] [22m  [38;5;166;1mlocalfirst:auth-provider:localhost [0mreceived join message { type: 'join-shares', senderId: 'ap1nrzldu0ec9q44wwhzaovh', targetId: 'localhost', shareIdHashes: [ '46HdqFy8rzX4jJuQPySe1XihTYVUEkWzyCGve6WeXHZh' ] } [38;5;166m+0ms[0m
localfirst:auth-provider:herb peer %o does not have share %o +2ms   localhost CfHVyEgQU2Vv
[2m[WebServer] [22m  [38;5;185;1mlocalfirst:auth:syncserver [0mGET /keys {} [38;5;185m+1ms[0m
localfirst:auth-provider:noise peer %o does not have share %o +2ms   localhost 6dCCp3rBRsdv
[2m[WebServer] [22m  [38;5;166;1mlocalfirst:auth-provider:localhost [0mmessage from adapter { type: 'join-shares', senderId: 'lij2z7fgoeel33h1zvxinrnu', targetId: 'localhost', shareIdHashes: [ '8wkphSfk3NAxnEQSxrwfPhkEACTStWYWF3rqt62oghZ5' ] } [38;5;166m+1ms[0m
[2m[WebServer] [22m  [38;5;166;1mlocalfirst:auth-provider:localhost [0mreceived join message { type: 'join-shares', senderId: 'lij2z7fgoeel33h1zvxinrnu', targetId: 'localhost', shareIdHashes: [ '8wkphSfk3NAxnEQSxrwfPhkEACTStWYWF3rqt62oghZ5' ] } [38;5;166m+0ms[0m
[2m[WebServer] [22m  [38;5;185;1mlocalfirst:auth:syncserver [0mPOST /teams { serializedGraph: { '0': 222, '1': 0, ...}, teamKeyring: { '4PziJ9bi4Pp1PrmfC3eCDV8LwZpG57dCqTc5hG1apmq6': { type: 'TEAM', name: 'TEAM', generation: 0, signature: [Object], encryption: [Object], secretKey: 'FHYmALpqdGwSdXMXxn9HvFUS4yxSw1in1qw4rb6ZAJpW' } } } [38;5;185m+6ms[0m
[2m[WebServer] [22m  [38;5;166;1mlocalfirst:auth-provider:localhost [0madding team CfHVyEgQU2Vv [38;5;166m+17ms[0m
[2m[WebServer] [22m  [38;5;185;1mlocalfirst:auth:syncserver [0mPOST /teams { serializedGraph: { '0': 222, '1': 0, ...}, teamKeyring: { EDLEY3fYpqzoxHe4iU5mDVZNFL3BdG4uDuAw7iGBjGM9: { type: 'TEAM', name: 'TEAM', generation: 0, signature: [Object], encryption: [Object], secretKey: '5jy2dgxKSubKrDpcECjLYB6cXmYbWLkHVYMsDR28wWa9' } } } [38;5;185m+14ms[0m
[2m[WebServer] [22m  [38;5;166;1mlocalfirst:auth-provider:localhost [0madding team 6dCCp3rBRsdv [38;5;166m+8ms[0m
```

and turns it into this:

```
auth-prov | 🤓 instantiating {userName: 🤓, deviceId: 🤓}
network   | 🤖 Adapters ready: 1 / 1
auth-prov | 🤖 peer-candidate 🤓
network   | 🤓 Adapters ready: 1 / 1
auth-prov | 🤓 peer-candidate 🤖
auth-prov | 🤓 adding team TEAM-1
auth-prov | 🤓 createConnectionsForShare TEAM-1
auth-prov | 🤓 creating connections for [🤖]
auth-prov | 🤓 sending join message {type: join-shares, senderId: 🤓, targetId: 🤖, shareIdHashes: Array(1)}
server    | GET /keys {}
auth-prov | 🤖 message from adapter { type: join-shares, senderId: 🤓, targetId: 🤖, shareIdHashes: [ A ] }
auth-prov | 🤖 received join message { type: join-shares, senderId: 🤓, targetId: 🤖, shareIdHashes: [ A ] }
auth-prov | 🤓 peer does not have share 🤖 TEAM-1
server    | POST /teams { serializedGraph: { 0: 222, 1: 0, ...}, teamKeyring: { B: { type: TEAM, name: TEAM, generation: 0, signature: {...}, encryption: {...}, secretKey: C } } }
auth-prov | 🤖 adding team TEAM-1
```

- GUIDs, hashes, and other encoded strings are replaced with tokens like `TEAM-1`, so that you can get a useful diff against subsequent runs of the test
- User IDs are replaced with the corresponding user names
- Names like "Alice" and "Herb" are replaced with emoji to make it easier to scan
- In general visual noise is reduced to a minimum to make the logs more readable

### Debugging flaky tests

When you have intermittent failures in a test, you can take this a step further by using the
`flaky.js` script to rerun the test until you have captured the logs of one successful run and one
failure. These runs can then be diffed to see what's happening differently between the two.

This command will produce `good.txt` and `bad.txt` files, which you can then compare:

```
node ./scripts/flaky.js "pnpm test:pw -g 'uses an invitation'"
```

This command reuses the last test run, reprocesses the logs and reoutputs `good.txt` and `bad.txt`:

```
 node ./scripts/flaky.js -r
```

This is useful for tweaking the cleanup script without having to wait for tests to rerun.

## Tools and packages

Below is a quick summary of the tools and packages we're using to build XDev and `@localfirst/auth`, broken down by repository.

### XDev

#### Dev Tools

- [Playwright](https://playwright.dev/): Playwright enables reliable end-to-end testing for modern web apps.  
   The [Playwright VS Code extension](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright) is the easiest way to run these tests.
- [pnpm](https://pnpm.io/): Fast, disk space efficient package manager.
- [Storybook](https://storybook.js.org/): Storybook is a frontend workshop for building UI components and pages in isolation.
- [Vite](https://vitejs.dev/): Next generation frontend tooling for building and packaging the client app.
- [xo](https://github.com/xojs/xo): JavaScript/TypeScript linter (ESLint wrapper) with great defaults  
  The [xo VS Code extension](https://marketplace.visualstudio.com/items?itemName=samverschueren.linter-xo) can help run the linter while you're working.

#### Dependencies

- [@automerge-repo](https://github.com/automerge/automerge-repo): Automerge Repo is a wrapper for the Automerge CRDT library which provides facilities to support working with many documents at once, as well as pluggable networking and storage.
- [@localfirst/auth](https://github.com/local-first-web/auth): @localfirst/auth is a TypeScript library providing decentralized authentication and authorization for team collaboration, using a secure chain of cryptographic signatures.
- [React](https://react.dev/): The library for web and native user interfaces
- [Remix](https://remix.run/): Remix is a full stack web framework that lets you focus on the user interface and work back through web standards to deliver a fast, slick, and resilient user experience.
- [Tailwind CSS](https://tailwindcss.com/): Rapidly build modern websites without ever leaving your HTML.
- [zod](https://www.npmjs.com/package/zod): TypeScript-first schema validation with static type inference

### XDev Sync Server

#### Dev Tools

- [pnpm](https://pnpm.io/): Fast, disk space efficient package manager

#### Dependencies

- [@localfirst/auth](https://github.com/local-first-web/auth): @localfirst/auth is a TypeScript library providing decentralized authentication and authorization for team collaboration, using a secure chain of cryptographic signatures.

### @localfirst/auth

#### Dev Tools

- [lerna](https://lerna.js.org/docs/introduction): Lerna is a fast, modern build system for managing and publishing multiple JavaScript/TypeScript packages from the same repository.
- [pnpm](https://pnpm.io/): Fast, disk space efficient package manager

#### Dependencies

- [@automerge-repo](https://github.com/automerge/automerge-repo): Automerge Repo is a wrapper for the Automerge CRDT library which provides facilities to support working with many documents at once, as well as pluggable networking and storage.
- [XState](https://stately.ai/docs/xstate): XState is a state management and orchestration solution for JavaScript and TypeScript apps.  
   The [XState VSCode extension](https://marketplace.visualstudio.com/items?itemName=statelyai.stately-vscode) provides some nice enhancements for working with the state machines.

## Deployment

We've configured [GitHub Actions](https://github.com/DevResults/xdev/actions) to lint, test, and
build every time changes are pushed to this repo. The configuration lives in the
[workflow file](https://github.com/DevResults/xdev/blob/main/.github/workflows/build-and-deploy_devresults-xdev.yml).

Additional information about deploying this app and the [XDev sync server](https://github.com/DevResults/xdev-syncserver)
is available in the [XDev Hosting wiki page](https://github.com/DevResults/xdev/wiki/XDev-Hosting).

There is significant overlap to how we do things in [DevResults](https://github.com/DevResults/DevResults),
at least at a high level.

---

<small>Readme last updated 2024-05-22</small>
