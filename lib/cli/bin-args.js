// Argument parsing for the `copilot-runway` bin entry point.
// Pure function so it can be unit-tested without spawning the server.

const USAGE = `Usage: copilot-runway [options]

Starts the Copilot Runway dashboard on http://127.0.0.1:3847 and opens
it in your default browser.

Options:
  -h, --help     Show this help and exit
  -v, --version  Print the installed version and exit
`;

function parseBinArgs(argv, { version } = {}) {
  const args = Array.isArray(argv) ? argv : [];

  for (const arg of args) {
    if (arg === '-h' || arg === '--help') {
      return { action: 'help', exitCode: 0, output: USAGE, stream: 'stdout' };
    }
    if (arg === '-v' || arg === '--version') {
      return { action: 'version', exitCode: 0, output: `${version || 'unknown'}\n`, stream: 'stdout' };
    }
  }

  if (args.length > 0) {
    return {
      action: 'error',
      exitCode: 1,
      output: `copilot-runway: unrecognized argument(s): ${args.join(' ')}\n\n${USAGE}`,
      stream: 'stderr',
    };
  }

  return { action: 'start', exitCode: 0 };
}

module.exports = { parseBinArgs, USAGE };
