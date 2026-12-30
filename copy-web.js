// Copies the web app (the files GitHub Pages serves from the repo root) into www/,
// which is what gets packaged inside the Android app.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
const files = [
  'index.html', 'sw.js', 'manifest.webmanifest', 'budget-sans.woff2',
  'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'apple-touch-icon.png',
];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of files) {
  const from = path.join(root, f);
  if (!fs.existsSync(from)) {
    console.error(`Missing ${f} in the repo. Upload it next to index.html.`);
    process.exit(1);
  }
  fs.copyFileSync(from, path.join(out, f));
}
console.log(`Copied ${files.length} files into www/`);
