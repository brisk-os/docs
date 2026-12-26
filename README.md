# Brisk Docs

Developer documentation for the Brisk accounting API, built with [Holocron](https://holocron.so).

```bash
npm install
npm run dev
```

- `docs.json` holds the navigation and the look. Pages are the `.mdx` files.
- `openapi.json` and `errors.mdx` are copied from the Brisk source code by `npm run sync`. Do not edit them here.
- `npm run build` makes the site, and `npm start` serves it on port 3000.

This repository is public. Use made-up names and values in every example.
