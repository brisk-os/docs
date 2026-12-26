# Brisk Docs

Developer documentation for the Brisk accounting API, built with [Holocron](https://holocron.so).

```bash
bun install
bun run dev
```

- `docs.json` holds the navigation and the look. Pages are the `.mdx` files.
- `openapi.json` and `errors.mdx` are copied from the Brisk source code by `bun run sync`. Do not edit them here.
- `bun run build` makes the site, and `bun run start` serves it on port 3000.

## Hosting

Railway builds and runs the site from `main`. It finds bun, the build and the start command in `package.json`, and gives the port in `PORT`.

This repository is public. Use made-up names and values in every example.
