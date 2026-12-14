import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const playwrightCli = fileURLToPath(import.meta.resolve('@playwright/test/cli'));
const args = process.argv.slice(2);
const playwrightArgs = [];
let outputRoot = 'test-results-full';

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--') {
    playwrightArgs.push(...args.slice(i));
    break;
  }
  if (arg === '--output' || arg.startsWith('--output=')) {
    const value = arg === '--output' ? args[++i] : arg.slice('--output='.length);
    if (!value || (arg === '--output' && value.startsWith('-'))) {
      console.error('--output requires a directory');
      process.exit(1);
    }
    outputRoot = value;
  } else {
    playwrightArgs.push(arg);
  }
}

const reportRoot = process.env.PLAYWRIGHT_HTML_OUTPUT_DIR
  || process.env.PLAYWRIGHT_HTML_REPORT
  || 'playwright-report-full';

for (const mode of ['dev', 'preview']) {
  console.log(`\nRunning Playwright in ${mode} mode...\n`);
  const result = spawnSync(process.execPath, [
    playwrightCli,
    'test',
    '--config=tests/e2e/playwright.config.ts',
    '--pass-with-no-tests',
    `--output=${join(outputRoot, mode)}`,
    ...playwrightArgs,
  ], {
    stdio: 'inherit',
    env: {
      ...process.env,
      TEST_MODE: mode,
      NULO_E2E_FULL: '1',
      PLAYWRIGHT_HTML_OUTPUT_DIR: join(reportRoot, mode),
      PLAYWRIGHT_HTML_OPEN: 'never',
    },
  });

  if (result.error) console.error(result.error);
  if (result.status === 130 || result.signal === 'SIGINT') {
    process.exitCode = 130;
    break;
  }
  if (result.status !== 0) process.exitCode = 1;
  if (result.signal) break;
}
