// The part of js/app.js that keeps saves, without a browser: tools/savecode.js runs it, tests/savecases.js says what is right (0.100.0). The browser groups saves, safety and tabs try the same with real taps.
const test = require('node:test'), {world} = require('../tools/savecode.js');
for (const [name, f] of require('./savecases.js')) test('save code: ' + name, () => f(o => world(undefined, o)));
