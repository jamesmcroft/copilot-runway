const test = require('node:test');
const assert = require('node:assert/strict');

const { parseBinArgs, USAGE } = require('../lib/cli/bin-args');

test('parseBinArgs: no args returns start action', () => {
  const result = parseBinArgs([], { version: '1.2.3' });
  assert.equal(result.action, 'start');
  assert.equal(result.exitCode, 0);
});

test('parseBinArgs: --help prints usage to stdout and exits 0', () => {
  const result = parseBinArgs(['--help'], { version: '1.2.3' });
  assert.equal(result.action, 'help');
  assert.equal(result.exitCode, 0);
  assert.equal(result.stream, 'stdout');
  assert.equal(result.output, USAGE);
});

test('parseBinArgs: -h is treated the same as --help', () => {
  const result = parseBinArgs(['-h'], { version: '1.2.3' });
  assert.equal(result.action, 'help');
  assert.equal(result.exitCode, 0);
  assert.equal(result.output, USAGE);
});

test('parseBinArgs: --version prints the package version to stdout', () => {
  const result = parseBinArgs(['--version'], { version: '1.2.3' });
  assert.equal(result.action, 'version');
  assert.equal(result.exitCode, 0);
  assert.equal(result.stream, 'stdout');
  assert.equal(result.output, '1.2.3\n');
});

test('parseBinArgs: -v is treated the same as --version', () => {
  const result = parseBinArgs(['-v'], { version: '9.9.9' });
  assert.equal(result.action, 'version');
  assert.equal(result.output, '9.9.9\n');
});

test('parseBinArgs: --version falls back to "unknown" when version is missing', () => {
  const result = parseBinArgs(['--version'], {});
  assert.equal(result.action, 'version');
  assert.equal(result.output, 'unknown\n');
});

test('parseBinArgs: unknown flag returns error on stderr with exit 1', () => {
  const result = parseBinArgs(['--bogus'], { version: '1.2.3' });
  assert.equal(result.action, 'error');
  assert.equal(result.exitCode, 1);
  assert.equal(result.stream, 'stderr');
  assert.match(result.output, /unrecognized argument\(s\): --bogus/);
  assert.match(result.output, /Usage: copilot-runway/);
});

test('parseBinArgs: --help short-circuits before unknown-arg validation', () => {
  // Help should win even when other args are present, so users always
  // get the documentation rather than an error.
  const result = parseBinArgs(['--bogus', '--help'], { version: '1.2.3' });
  assert.equal(result.action, 'help');
  assert.equal(result.exitCode, 0);
});
