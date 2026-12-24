'use strict';

// Smoke-test the browserified bundles that `make browserify` regenerates from
// lib/ and that ship in the tarball (dist/ is the unpkg/jsdelivr entry point).
// The Travis mocha suite only exercises lib/, so this is the only check that
// the rebuilt bundles load and parse.

var assert = require('assert');
var path = require('path');

['dist/js-yaml.js', 'dist/js-yaml.min.js'].forEach(function (file) {
  var yaml = require(path.resolve(file));

  var doc = yaml.safeLoad('base: &b { a: 1 }\nderived:\n  <<: *b\n  c: 2\n');
  assert.deepStrictEqual(doc.derived, { a: 1, c: 2 });

  var omap = yaml.safeLoad('!!omap [ { x: 1 }, { y: 2 } ]');
  assert.deepStrictEqual(omap, [ { x: 1 }, { y: 2 } ]);

  assert.strictEqual(yaml.safeDump({ k: [ 1, 'two' ] }), 'k:\n  - 1\n  - two\n');

  console.log(file + ': ok');
});
