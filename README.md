# XDev: Project X for DevResults

This is a local-first application for internal use by DevResults staff.

## Developing

After cloning this repo and installing VS Code recommended extensions:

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
   ```

You only need to do that part once.

Then as needed, in the root directory of this repository, you can run `pnpm linklocal` to link to
your local clones of both dependencies.

To further speed up the feedback loop, you can run `pnpm watch` on the dependency while running
`pnpm dev` on XDev; this way your code changes in the dependency will be immediately reflected in
XDev, sometimes without even requiring a reload.

Run `pnpm unlinklocal` to unlink both dependencies and reinstall the latest versions published on
npm.

[^1]:
    DevResults staff working on XDev should have commit rights to both of these; let @HerbCaudill
    know if that's not the case.

## Deployment

We've configured [GitHub Actions](https://github.com/DevResults/xdev/actions) to lint, test, and
build every time changes are pushed to the repo. The configuration lives in the
[workflow file](https://github.com/DevResults/xdev/blob/main/.github/workflows/build-and-deploy_devresults-xdev.yml)
and there is additional context in [the PR that hooked things up](https://github.com/DevResults/xdev/pull/7).

There is significant overlap to how we do things in [DevResults](https://github.com/DevResults/DevResults),
at least at a high level.

NOTE: there is no deployment at this time (automatic or otherwise), and we need to figure out

- where to serve the app
- where to serve the sync server
- how to put those two things in those two places

---

<small>Readme last updated 2024-05-08</small>
