// Reads a save the game uploaded to GitHub or wrote to a file, packed or not, and prints it as text: node tools/unpack.js <file>
const t = require('fs').readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '').trim();
const save = t.startsWith('SEL1:') ? require('zlib').gunzipSync(Buffer.from(t.slice(5), 'base64')).toString() : t;
JSON.parse(save); console.log(save);
