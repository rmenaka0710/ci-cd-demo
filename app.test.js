const test = require('node:test');
const assert = require('node:assert/strict');
const add = require('./app');
test('Addition should work correctly', () => assert.equal(add(10, 20), 30));
