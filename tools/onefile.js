// Packs the game into one HTML file: node tools/onefile.js [out]. For sharing a copy that needs no web server; the source stays in js/ and css/.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), out = process.argv[2] || path.join(root, 'dist/selene-loop.html');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const pic = f => `data:image/webp;base64,${fs.readFileSync(path.join(root, f)).toString('base64')}`;
const art = read('css/art.css').replace(/url\((art\/[^)]+)\)/g, (m, f) => `url(${pic('css/' + f)})`);
const css = read('css/style.css').replace(/url\(((?:fonts|art)\/[^)]+)\)/g, (m, f) => `url(data:${/woff2$/.test(f) ? 'font/woff2' : 'image/webp'};base64,${fs.readFileSync(path.join(root, 'css', f)).toString('base64')})`);
// app.js names two kinds of picture itself: the growths and the slice of the trunk
const inline = t => `const PICS = ${JSON.stringify(Object.fromEntries(fs.readdirSync(path.join(root, 'css/art')).map(f => ['css/art/' + f, pic('css/art/' + f)])))};\n` + t.replace('src="css/art/${g.id}.webp"', 'src="${PICS[`css/art/${g.id}.webp`]}"').replace("SLICE.src = 'css/art/slice.webp'", "SLICE.src = PICS['css/art/slice.webp']");
// the three sounds too
const ring = t => t.replace(/'(sounds\/\w+\.mp3)'/g, (m, f) => `'data:audio/mpeg;base64,${fs.readFileSync(path.join(root, f)).toString('base64')}'`);
// and js/ship.js names the pictures it moves
const PIC_SRC = `const SHIP_PICS = ${JSON.stringify(Object.fromEntries(['ship', 'roots', 'mind', 'gardens', 'grafts', 'vault', 'grove'].map(f => ['css/art/' + f + '.webp', pic('css/art/' + f + '.webp')])))};\n`;
const html = read('index.html').replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n/g, '')
  .replace('<link rel="stylesheet" href="css/style.css">', () => `<style>\n${css}</style>`)
  .replace('<link rel="stylesheet" href="css/art.css">', () => `<style>\n${art}</style>`)
  .replace(/<script src="([^"]+)"><\/script>/g, (m, f) => `<script>\n${f === 'js/app.js' ? inline(ring(read(f))) : f === 'js/ship.js' ? PIC_SRC + read(f).replace('const src = f => f;', 'const src = f => SHIP_PICS[f];') : read(f)}</script>`);
fs.mkdirSync(path.dirname(out), {recursive:true}); fs.writeFileSync(out, html); console.log(`${out}: ${html.length} bytes`);
