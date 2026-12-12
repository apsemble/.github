# .github

Organization-wide files for [APsemble](https://github.com/apsemble), a suite of modular business systems built on [Sanctuary](https://github.com/sanctuary-ds) design tokens, created by [Anthony Portugal](https://anthonyportugal.github.io).

## What is here

| Path | What it is |
|------|------------|
| `profile/README.md` | The public profile shown on the organization page |
| `brand/` | The APsemble mark, animated profile banner, and the generator that draws them from `@sanctuary-ds/tokens` |

## Working on this repository

The brand SVGs are generated from the typed palette of `@sanctuary-ds/tokens`, so do not edit the SVG files by hand. See [`brand/README.md`](brand/README.md) for how to regenerate them.

```sh
pnpm install
pnpm run typecheck
pnpm test
pnpm run check
```
