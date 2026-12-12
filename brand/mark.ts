// Draws the APsemble modular bracket mark: two interlocking assembly brackets framing
// a pure-vector AP monogram, colored from the typed palette of @sanctuary-ds/tokens.
// Shape defines the brand identity; pigment/flavor are theme layers injected at render time.
import type { ColorName, FlavorId, PigmentId } from '@sanctuary-ds/tokens/palette';
import { flavors } from '@sanctuary-ds/tokens/palette';

export interface MarkOptions {
  /** The flavor that supplies stone, border, and text colors. */
  flavor: FlavorId;
  /** Optional pigment for the primary assembly bracket; defaults to the flavor's gilt glass. */
  pigment?: PigmentId;
  /** Uses a compact squircle stone badge on a transparent canvas for favicons and READMEs. */
  transparent: boolean;
}

const colorHex = (flavor: FlavorId, name: ColorName): string => flavors[flavor].colors[name].hex;

/**
 * Draws the shared APsemble interlocking brackets and corner joiner pins around a 256×256 canvas.
 * Sibling products (such as StockHub) reuse this exact outer frame with their own inner geometry.
 */
export function bracketsMarkup(flavor: FlavorId, pigment: PigmentId = 'gilt'): string {
  const bracketAccent = colorHex(flavor, `glass-${pigment}`);
  const bracketStone = colorHex(flavor, 'text');
  const pin = colorHex(flavor, 'surface-raised-2');

  return `<path d="M44 120 L44 56 A12 12 0 0 1 56 44 L120 44 L120 66 L66 66 L66 120 Z" fill="${bracketAccent}"/>
  <path d="M212 136 L212 200 A12 12 0 0 1 200 212 L136 212 L136 190 L190 190 L190 136 Z" fill="${bracketStone}"/>
  <rect x="190" y="44" width="22" height="22" rx="4" fill="${pin}"/>
  <rect x="44" y="190" width="22" height="22" rx="4" fill="${pin}"/>`;
}

/**
 * Pure-vector geometric "AP" monogram centered in the 256×256 bracket canvas (x: 80..176, y: 92..164).
 * Uses explicit paths rather than <text> so every renderer draws identical geometry without local fonts.
 */
export function monogramMarkup(flavor: FlavorId): string {
  const ink = colorHex(flavor, 'text');

  return `<path fill-rule="evenodd" d="M80 164 L96 92 L110 92 L126 164 L112 164 L109 149 L97 149 L94 164 Z M99 137 L107 137 L103 111 Z" fill="${ink}"/>
  <path fill-rule="evenodd" d="M135 92 L155 92 A21 21 0 0 1 155 134 L149 134 L149 164 L135 164 Z M149 104 L149 122 L155 122 A9 9 0 0 0 155 104 Z" fill="${ink}"/>`;
}

/** Complete APsemble mark geometry (brackets + vector AP monogram) in 256×256 coordinates. */
export function markMarkup(flavor: FlavorId, pigment: PigmentId = 'gilt'): string {
  return `${bracketsMarkup(flavor, pigment)}
  ${monogramMarkup(flavor)}`;
}

/** Renders the standalone SVG mark (1024×1024 solid avatar or 512×512 transparent squircle badge). */
export function render({ flavor, pigment = 'gilt', transparent }: MarkOptions): string {
  const surface = colorHex(flavor, 'surface');
  const border = colorHex(flavor, 'border');
  const glowColor = colorHex(flavor, `glass-${pigment}`);
  const size = transparent ? 512 : 1024;

  const backdrop = transparent
    ? `<rect x="4" y="4" width="248" height="248" rx="48" fill="${surface}" stroke="${border}" stroke-width="2"/>`
    : `<rect width="256" height="256" fill="${surface}"/>
  <circle cx="128" cy="128" r="120" fill="url(#glow)"/>`;

  const defs = transparent
    ? ''
    : `\n  <defs>
    <radialGradient id="glow"><stop offset="0.35" stop-color="${glowColor}" stop-opacity="0.22"/><stop offset="1" stop-color="${surface}" stop-opacity="0"/></radialGradient>
  </defs>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="${size}" height="${size}">${defs}
  ${backdrop}
  ${markMarkup(flavor, pigment)}
</svg>
`;
}
