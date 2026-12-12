// Writes the SVG files of the APsemble mark and banner from the Sanctuary palette.
// With --check, writes nothing and exits non-zero when a committed file differs.
import { readFileSync, writeFileSync } from 'node:fs';
import { profileBanner, renderBanner } from './banner.ts';
import { render } from './mark.ts';

const files = [
  { path: new URL('apsemble-mark.svg', import.meta.url), svg: () => render({ flavor: 'compline', transparent: false }) },
  { path: new URL('apsemble-mark-transparent.svg', import.meta.url), svg: () => render({ flavor: 'compline', transparent: true }) },
  { path: new URL('banner.svg', import.meta.url), svg: () => renderBanner(profileBanner) },
];

const check = process.argv.includes('--check');
let stale = 0;
for (const { path, svg: draw } of files) {
  const svg = draw();
  if (check) {
    if (readFileSync(path, 'utf8') !== svg) {
      console.error(`${path.pathname.split('/').pop()} is out of date. Run \`pnpm run generate\`.`);
      stale += 1;
    }
  } else {
    writeFileSync(path, svg);
  }
}
process.exit(stale > 0 ? 1 : 0);
