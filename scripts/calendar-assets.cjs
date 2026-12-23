const fs = require('node:fs');
const opentype = require('opentype.js');
const { Resvg } = require('@resvg/resvg-js');

const bold = opentype.loadSync('styles/fonts/bold.woff');
const serif = opentype.loadSync('styles/fonts/title.woff');
const script = opentype.loadSync('styles/fonts/script.woff');
const openSans = opentype.loadSync('styles/fonts/opensans.woff');
const lotusSvg = fs.readFileSync('Desktop/Lotus-new.svg', 'utf8');
const lotus = Buffer.from(lotusSvg).toString('base64');
fs.mkdirSync('calendar-assets', { recursive: true });

function label(font, text, size, x, y, fill, centered = false) {
  const offset = centered ? font.getAdvanceWidth(text, size) / 2 : 0;
  const path = font.getPath(text, x - offset, y, size);
  path.fill = fill;
  return path.toSVG(2);
}

function render(file, width, height, content) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}">${content}</svg>`;
  fs.writeFileSync(file, new Resvg(svg).render().asPng());
}

function artwork(year, base) {
  const paper = '#fff7e6';
  const ink = '#270e40';
  const bg = paper;
  const fg = ink;
  const accent = '#a34220';
  const center = 310;
  const pattern = fs.readFileSync('Desktop/Mandela-purple.png').toString('base64');
  render(`${base}-og.png`, 1200, 630, `
    <rect width="1200" height="630" fill="${bg}"/>
    <image x="575" y="-55" width="740" height="740" xlink:href="data:image/png;base64,${pattern}"/>
    <circle cx="945" cy="315" r="151" fill="${bg}"/>
    <circle cx="945" cy="315" r="139" fill="none" stroke="${accent}" stroke-width="2"/>
    ${label(bold, year, 96, 945, 349, fg, true)}
    <image x="${center - 47}" y="102" width="94" height="54" xlink:href="data:image/svg+xml;base64,${lotus}"/>
    ${label(script, 'Shri Maha Laxmi', 46, center, 212, fg, true)}
    ${label(openSans, 'Hindu Heritage Society', 22, center, 244, fg, true)}
    ${label(serif, 'Hindu', 118, center, 413, fg, true)}
    ${label(serif, 'Calendar', 118, center, 521, fg, true)}
  `);

  // Center the mandala on the top edge and fade it into solid purple halfway down.
  const purple = '#35085b';
  const icon = `
    <linearGradient id="wash" x2="0" y2=".78">
      <stop stop-color="#9151bd"/>
      <stop offset="1" stop-color="${purple}"/>
    </linearGradient>
    <linearGradient id="fade" x2="0" y2=".5">
      <stop stop-color="${purple}" stop-opacity="0"/>
      <stop offset="1" stop-color="${purple}"/>
    </linearGradient>
    <rect width="180" height="180" fill="url(#wash)"/>
    <image x="-65" y="-155" width="310" height="310" opacity=".63" xlink:href="data:image/png;base64,${pattern}"/>
    <rect width="180" height="180" fill="url(#fade)"/>
    <image x="49" y="51" width="82" height="46.74" xlink:href="data:image/svg+xml;base64,${lotus}"/>
    ${label(openSans, year, 53, 90, 153, paper, true)}
  `;
  render(`${base}-180.png`, 180, 180, icon);
  if (year === '2027') {
    for (const size of [192, 512]) {
      render(`${base}-${size}.png`, size, size,
        `<g transform="scale(${size / 180})">${icon}</g>`);
    }
  }
}

for (const page of fs.readdirSync('.').filter(name => /^\d{4}-calendar\.html$/.test(name))) {
  const year = page.slice(0, 4);
  const base = `calendar-assets/${year}`;
  artwork(year, base);

  const html = fs.readFileSync(page, 'utf8');
  const tags = `    <meta property="og:image" content="https://laxmimandir.com/${base}-og.png" />
    <link rel="icon" href="/Desktop/Lotus-new.svg" />
    <link rel="apple-touch-icon" sizes="180x180" href="/${base}-180.png" />`;
  const updated = html
    .replace(/^[ \t]*<(?:meta property="og:image"|link rel="(?:apple-touch-)?icon")[^>]*>\r?\n/gm, '')
    .replace('  </head>', `${tags}\n  </head>`);
  if (!updated.includes(tags)) throw new Error(`Cannot insert metadata in ${page}`);
  if (updated !== html) fs.writeFileSync(page, updated);
}
