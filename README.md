# XDev: Project X for DevResults

This is a local-first application for internal use by DevResults staff. The objectives of this project are:

- Get engineers familiar with the next tech stack and the local-first architecture.
- Lay the foundation for building a suite of "just-right" internal tools.
- Begin to put some of our resources towards our next product, whatever that ends up being.

See also:

- [Project X vision](https://github.com/DevResults/DevResults/wiki/Product-vision-Project-X)
- [Original XDev pitch](https://github.com/DevResults/DevResults/issues/3518)

## Running locally

1. Clone this repo
2. Open VS Code and click "install" for VS Code recommended extensions
3. Install pnpm if needed `npm i -g pnpm`, then

```
pnpm install
pnpm dev
```

This will start a local sync server, and run `vite` in parallel to build and launch the application
with hot reloading after code changes.

## Additional topics

- [[Tests and stories]]
- [[Repository structure]]
- [[Component architecture]]
- [[Linking to local dependencies]]
- [[Debugging]]
- [[Tools and packages]]
- [[Deployment]]
