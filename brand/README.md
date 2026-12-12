# Brand

The APsemble mark pairs two interlocking assembly brackets with a pure-vector `AP` monogram. Every system in the suite (starting with StockHub) inherits the exact same outer bracket geometry and corner joiners while substituting its own domain symbol inside.

| File | Use |
|------|-----|
| `apsemble-mark.svg`, `apsemble-mark.png` | Full-bleed mark on Compline stone, 1024 × 1024: organization avatar, touch icons, and social cards |
| `apsemble-mark-transparent.svg`, `apsemble-mark-transparent.png` | Squircle stone badge on a transparent canvas, 512 × 512: favicons and READMEs across light and dark pages |
| `banner.svg` | Animated organization profile banner with typing taglines and creator credit |
| `mark.ts`, `banner.ts`, `generate.ts` | SVG generator typed against `@sanctuary-ds/tokens` |

## Architecture: Shape vs. Theme

Brand identity lives in **shape**, never in a fixed color. Every generated asset reads colors and font stacks from [`@sanctuary-ds/tokens`](https://github.com/sanctuary-ds/tokens):

- **Default brand palette:** Compline (`surface`, `surface-raised-2`, `border`, `text`, `text-muted`, `accent`, and `glass-gilt`).
- **Dynamic product theming:** `render()` accepts any Sanctuary `flavor` and `pigment`, allowing individual products to adapt their logo to the user's active theme without losing brand recognition.
- **Typography:** `Hanken Grotesk` (`text`) and `JetBrains Mono` (`mono`) from Sanctuary, keeping `Cormorant Garamond` exclusive to Sanctuary itself.

## Regenerating

```sh
pnpm install
pnpm run generate
```

`pnpm run check` fails in CI when a committed SVG differs from what `@sanctuary-ds/tokens` produces. To export PNGs from the generated SVGs:

```sh
rsvg-convert -w 1024 -h 1024 brand/apsemble-mark.svg -o brand/apsemble-mark.png
rsvg-convert -w 512 -h 512 brand/apsemble-mark-transparent.svg -o brand/apsemble-mark-transparent.png
```

## Trademark notice

The repository's generator scripts and workflows are licensed under the [MIT License](../LICENSE). The **APsemble** name, wordmark, and logo marks remain the brand identity of APsemble and Anthony Portugal.
