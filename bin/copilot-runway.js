#!/usr/bin/env node

// Copilot Runway CLI entry point
// Sets cwd to the package root so Express can find public/ and node_modules/

const path = require('path');
const { parseBinArgs } = require('../lib/cli/bin-args');
const pkg = require('../package.json');

const result = parseBinArgs(process.argv.slice(2), { version: pkg.version });
if (result.action !== 'start') {
  const stream = result.stream === 'stderr' ? process.stderr : process.stdout;
  stream.write(result.output);
  process.exit(result.exitCode);
}

process.chdir(path.join(__dirname, '..'));

require('../server.js');
