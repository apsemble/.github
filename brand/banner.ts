// Draws the animated banner of the organization profile: the APsemble bracket mark gently
// assembling beside the wordmark, with lines that type themselves out one after another.
// GitHub strips CSS and scripts from READMEs, so shipping this as an SVG <img> keeps the motion.
import type { FlavorId, FontRole, PigmentId } from '@sanctuary-ds/tokens/palette';
import { flavors, fonts } from '@sanctuary-ds/tokens/palette';
import { markMarkup } from './mark.ts';

export interface BannerOptions {
  flavor: FlavorId;
  pigment: PigmentId;
  lines: readonly string[];
  creator: string;
}

const width = 800;
const height = 240;
const seconds = 4;

const quote = (name: string): string => (/\s/.test(name) ? `'${name}'` : name);
const stack = (role: FontRole): string => {
  const { family, fallbacks, generic } = fonts[role];
  return [family, ...fallbacks, generic].map(quote).join(', ');
};
const escape = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Profile banner copy and theme for the APsemble GitHub organization. */
export const profileBanner: BannerOptions = {
  flavor: 'compline',
  pigment: 'gilt',
  creator: 'Anthony Portugal',
  lines: [
    'Modular software systems for real businesses.',
    'Starting with StockHub for sales & inventory.',
    'Built on Sanctuary tokens and clean geometry.',
    'One shared architecture, adaptable to any theme.',
  ],
};

export function renderBanner({ flavor, pigment, lines, creator }: BannerOptions): string {
  const colors = flavors[flavor].colors;
  const cycle = lines.length * seconds;
  const longest = Math.max(...lines.map((line) => line.length));
  const typed = lines
    .map(
      (line, i) =>
        `<text class="line${i === 0 ? ' first' : ''}" x="250" y="144" style="animation-delay:${i * seconds}s">${escape(line)}</text>`,
    )
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img">
  <title>APsemble: ${escape(lines[0])} Created by ${escape(creator)}.</title>
  <style>
    .title { font: 700 50px ${stack('text')}; fill: ${colors.text.hex}; letter-spacing: -0.5px; }
    .title-muted { font-weight: 400; fill: ${colors['text-muted'].hex}; }
    .line { font: 500 19px ${stack('mono')}; fill: ${colors.accent.hex}; opacity: 0; clip-path: inset(0 100% 0 0); animation: type ${cycle}s steps(${longest}, end) infinite; }
    .credit { font: 500 14px ${stack('text')}; fill: ${colors['text-muted'].hex}; }
    .pulse { animation: breathe 6s ease-in-out infinite; transform-origin: 128px 128px; }
    @keyframes type {
      0% { opacity: 1; clip-path: inset(0 100% 0 0); }
      10% { clip-path: inset(0 0 0 0); }
      ${Math.round(100 / lines.length) - 5}% { opacity: 1; clip-path: inset(0 0 0 0); }
      ${Math.round(100 / lines.length)}% { opacity: 0; clip-path: inset(0 0 0 0); }
      100% { opacity: 0; clip-path: inset(0 100% 0 0); }
    }
    @keyframes breathe {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.03); }
    }
    @media (prefers-reduced-motion: reduce) {
      .pulse, .line { animation: none; }
      .line { clip-path: none; }
      .first { opacity: 1; }
    }
  </style>
  <rect width="${width}" height="${height}" rx="18" fill="${colors.surface.hex}"/>
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="17.5" fill="none" stroke="${colors.border.hex}"/>
  <g transform="translate(29 24) scale(0.75)"><g class="pulse">
  ${markMarkup(flavor, pigment)}
  </g></g>
  <text class="title" x="248" y="102">AP<tspan class="title-muted">semble</tspan></text>
  <g>
    ${typed}
  </g>
  <text class="credit" x="250" y="204">Created by ${escape(creator)}</text>
</svg>
`;
}
