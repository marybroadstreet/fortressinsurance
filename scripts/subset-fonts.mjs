// Subsets the self-hosted fonts to the characters the site uses (Basic Latin +
// typographic punctuation) and trims the variable axes to the ranges in use.
// Run: node scripts/subset-fonts.mjs   (outputs are committed to public/fonts)
import subsetFont from 'subset-font';
import { readFile, writeFile } from 'node:fs/promises';

const chars =
  Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('') + // printable ASCII
  ' ’‘“”–—•·…©®™°×éñ';

const jobs = [
  {
    src: 'node_modules/@fontsource-variable/raleway/files/raleway-latin-wght-normal.woff2',
    out: 'public/fonts/raleway-subset.woff2',
    axes: { wght: { min: 400, max: 800 } },
  },
  {
    // Italic is only used for short accent lines (tagline, reviews, motto) at one weight.
    src: 'node_modules/@fontsource-variable/raleway/files/raleway-latin-wght-italic.woff2',
    out: 'public/fonts/raleway-italic-subset.woff2',
    axes: { wght: 500 },
  },
];

for (const j of jobs) {
  const input = await readFile(j.src);
  const output = await subsetFont(input, chars, { targetFormat: 'woff2', ...(j.axes ? { variationAxes: j.axes } : {}) });
  await writeFile(j.out, output);
  console.log(`${j.out}: ${(input.length / 1024).toFixed(1)} KB -> ${(output.length / 1024).toFixed(1)} KB`);
}
