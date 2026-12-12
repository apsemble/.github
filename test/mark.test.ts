import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { flavors } from '@sanctuary-ds/tokens/palette';
import { render } from '../brand/mark.ts';

const committed = (name: string): string => readFileSync(new URL(`../brand/${name}`, import.meta.url), 'utf8');

test('the committed marks match what the palette produces', () => {
  assert.equal(committed('apsemble-mark.svg'), render({ flavor: 'compline', transparent: false }));
  assert.equal(committed('apsemble-mark-transparent.svg'), render({ flavor: 'compline', transparent: true }));
});

test('the mark uses pure vector paths with no font-dependent text nodes', () => {
  const svg = render({ flavor: 'compline', transparent: true });
  assert.ok(!svg.includes('<text'));
  assert.ok(svg.includes('<path'));
});

test('the solid mark renders full-bleed stone with glow, while transparent renders a squircle badge', () => {
  const solid = render({ flavor: 'compline', transparent: false });
  const clear = render({ flavor: 'compline', transparent: true });
  assert.ok(solid.includes('width="1024" height="1024"'));
  assert.ok(solid.includes('url(#glow)'));
  assert.ok(clear.includes('width="512" height="512"'));
  assert.ok(!clear.includes('url(#glow)'));
  assert.ok(clear.includes('rx="48"'));
});

test('flavor and pigment are decoupled so the mark adapts to any Sanctuary theme', () => {
  const laudsAzure = render({ flavor: 'lauds', pigment: 'azure', transparent: false });
  assert.ok(laudsAzure.includes(flavors.lauds.colors.surface.hex));
  assert.ok(laudsAzure.includes(flavors.lauds.colors['glass-azure'].hex));
});
