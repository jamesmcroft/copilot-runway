#!/usr/bin/env node

// Copilot Runway CLI entry point
// Sets cwd to the package root so Express can find public/ and node_modules/

const path = require('path');
const packageRoot = path.join(__dirname, '..');
const { version } = require(path.join(packageRoot, 'package.json'));

const HELP = `copilot-runway

Usage:
  copilot-runway              start the dashboard server
  copilot-runway --help       show this help
  copilot-runway --version    print the installed version
`;

const [firstArg] = process.argv.slice(2);
if (firstArg === '--help' || firstArg === '-h') {
  process.stdout.write(HELP);
  process.exit(0);
}
if (firstArg === '--version' || firstArg === '-V') {
  process.stdout.write(`copilot-runway ${version}\n`);
  process.exit(0);
}

process.chdir(packageRoot);

require('../server.js');
