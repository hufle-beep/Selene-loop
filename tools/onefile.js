// Packs the game into one HTML file: node tools/onefile.js [out]. For sharing a copy that needs no web server; the source stays in js/ and css/.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), out = process.argv[2] || path.join(root, 'dist/selene-loop.html');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const css = read('css/style.css').replace(/url\(((?:fonts|art)\/[^)]+)\)/g, (m, f) => `url(data:${/woff2$/.test(f) ? 'font/woff2' : 'image/webp'};base64,${fs.readFileSync(path.join(root, 'css', f)).toString('base64')})`);
const html = read('index.html').replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n/g, '')
  .replace('<link rel="stylesheet" href="css/style.css">', () => `<style>\n${css}</style>`)
  .replace(/<script src="([^"]+)"><\/script>/g, (m, f) => `<script>\n${read(f)}</script>`);
fs.mkdirSync(path.dirname(out), {recursive:true}); fs.writeFileSync(out, html); console.log(`${out}: ${html.length} bytes`);
