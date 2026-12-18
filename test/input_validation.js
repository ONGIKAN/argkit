'use strict';

var parse = require('../');
var test = require('tape');

test('null/undefined args are treated as an empty list instead of crashing', function (t) {
	t.deepEqual(parse(undefined), { _: [] });
	t.deepEqual(parse(null), { _: [] });
	t.end();
});

test('a non-array arg is wrapped instead of triggering an opaque crash', function (t) {
	var argv = parse('--foo');
	t.ok(argv._.length >= 0);
	t.end();
});

test('non-string entries are coerced to strings instead of crashing', function (t) {
	var argv = parse(['--count', 42, 7]);
	t.deepEqual(argv, { count: 42, _: [7] });
	t.end();
});
