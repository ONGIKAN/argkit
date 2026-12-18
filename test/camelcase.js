'use strict';

var parse = require('../');
var test = require('tape');

test('camelCase is disabled by default (legacy dashed keys are kept)', function (t) {
	var argv = parse(['--foo-bar', 'baz']);
	t.deepEqual(argv, { 'foo-bar': 'baz', _: [] });
	t.end();
});

test('camelCase: dashed long option names are normalised in the output', function (t) {
	var argv = parse(['--foo-bar', 'baz', '--hello-world=1'], { camelCase: true });
	t.deepEqual(argv, { fooBar: 'baz', helloWorld: 1, _: [] });
	t.end();
});

test('camelCase: negated --no-foo-bar is also camelCased', function (t) {
	var argv = parse(['--no-foo-bar'], { camelCase: true });
	t.deepEqual(argv, { fooBar: false, _: [] });
	t.end();
});
