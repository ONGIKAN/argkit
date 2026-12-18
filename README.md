# argkit

A tiny command-line argv parser. This is an **ONGIKAN variant** of the upstream
`minimist` library: a pure CommonJS parser with one opt-in convenience option
(`camelCase`) and a small amount of input hardening.

## Upstream / provenance

- **Upstream repository:** <https://github.com/minimistjs/minimist>
- **Upstream version / commit:** `v1.2.8`, commit
  `ecfdaea23e7931c0d529c52b743c711c3278a8ce`
- **License:** MIT — Copyright (c) 2013 James Halliday and contributors.
  Upstream license file:
  <https://github.com/minimistjs/minimist/blob/main/LICENSE>
- The upstream `LICENSE` file is retained unchanged in this repository, and the
  original author attribution is kept in `package.json`. This variant is
  distributed under the same MIT terms; no additional license is claimed.

## What this variant changes relative to upstream

All line numbers refer to this repository's `index.js`.

1. **Feature / behavior — opt-in `camelCase` option**
   (`index.js:24-28` helper `camelize`, `index.js:43` flag, `index.js:147-148`
   output normalization; test: `test/camelcase.js`).
   When `opts.camelCase === true`, dashed long option names in the parsed
   result are converted to camelCase: `--foo-bar` → `fooBar`,
   `--hello-world` → `helloWorld`, and `--no-foo-bar` → `fooBar = false`.
   The option is **off by default**, so upstream's dashed-key output is
   unchanged unless it is explicitly enabled.

2. **Reliability / hardening — defensive input normalization**
   (`index.js:34-37`; test: `test/input_validation.js`).
   `null` / `undefined` argv are treated as an empty list; any other
   non-array value is wrapped into an array; non-string entries are coerced to
   strings before reaching the regex matchers. This prevents a malformed caller
   from triggering an opaque `Cannot read property ...` crash. Valid callers
   that already pass an array of strings see no behavior change.

3. **Docs / availability**
   (`README.md`; `example/parse.js`, `example/parse.mjs`).
   This README documents the new `camelCase` option and the build/test steps.
   The CJS and ESM examples now self-reference the local package instead of
   requiring the upstream `minimist` package name, so they run from a fresh
   clone.

## Install / build

There is no compile step; the package is plain CommonJS.

```bash
npm install
```

## Run the tests

```bash
# lint (eslint)
npm run lint

# tests (nyc + tape)
npm run tests-only

# or run the tape suite directly without coverage
npx tape test/*.js
```

Recorded validation on this machine (Linux container, Node v22.23.4):

- `npx tape test/*.js` → **178 / 178 passing**, exit code `0`.
- `npm run lint` (eslint) → **0 errors** (the remaining warnings are the same
  pre-existing style warnings the upstream codebase already carries).

## Usage

```js
const parse = require('argkit');

// default (legacy dashed keys)
parse(['--foo-bar', 'baz']);            // { _: [], 'foo-bar': 'baz' }

// opt-in camelCase normalization
parse(['--foo-bar', 'baz', '--hello-world=1'], { camelCase: true });
// { _: [], fooBar: 'baz', helloWorld: 1 }
```

Run the bundled examples:

```bash
node example/parse.js --foo-bar baz --hello-world=1
node example/parse.mjs -n 42 --name demo
```

## Not verified

- Publishing to the npm registry, package publishing metadata, and the
  upstream `posttest` npm audit step were not run.
- Windows / Android / packaged binary builds were not produced; this machine
  is a Linux container.
- Upstream CI, coverage badges, and screenshots were **not** reproduced here;
  none are claimed as this variant's own results.
