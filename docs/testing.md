# Testing

## Browser setup

After installing or updating Playwright, install its matching Chromium browser:

```powershell
npx playwright install chromium
```

If the download fails with `SELF_SIGNED_CERT_IN_CHAIN` on Windows, let Node use
the system's trusted certificate store and retry:

```powershell
$env:NODE_USE_SYSTEM_CA = '1'
npx playwright install chromium
```

This keeps certificate verification enabled. The setting applies to the current
terminal session; it does not change the project or system configuration.

## Running tests

Playwright starts its own server on port 4350, separate from the usual
development server on port 4321. Stop any process already using port 4350
before running the suite; tests do not reuse an existing server.

In the default dev mode, the test server rebuilds Vite's dependency
optimizations at startup in `node_modules/.vite-e2e`, separate from the normal
dev server's cache. It also disables Astro's dev toolbar so it cannot cover
site controls. Startup can take longer, and dependencies discovered later
can still trigger re-optimization. `TEST_MODE=preview` uses a production build
instead and does not use this test dev-server cache.

Tests that do not require the production font files can use
`useFallbackFonts(context)` before navigation. It serves an empty Google Fonts
stylesheet for all tabs in that context, avoiding a live CDN dependency while
still allowing the browser to finish loading and Astro to initialize normally.

### Run single test by exact name
`npx playwright test -g "^exact test name$" --config=tests/e2e/playwright.config.ts`

### Run a specific set of tests matching multiple names using regex
`npx playwright test tests/e2e -g "Test name one|Test name two" --config=tests/e2e/playwright.config.ts`

### Run all tests in a feature folder
`npx playwright test tests/e2e/landing-page/ --config=tests/e2e/playwright.config.ts`

### Run specific test file
`npx playwright test tests/e2e/landing-page/smoke.spec.ts --config=tests/e2e/playwright.config.ts`

### Run all tests
`npm run test:e2e`

## Hostido deployment regression tests

`tests/test_hostido_deploy.py` exercises the actual deployment script with
the real `lftp` mirror engine against disposable local `file://` fixtures.
A wrapper rejects non-fixture hosts and redirects the remote root into a
temporary directory. These checks never connect to Hostido or use real secrets.

Run only when explicitly requested, on Linux/WSL with Python 3, Bash and
`lftp` already installed:

```sh
python3 tests/test_hostido_deploy.py
```

The suite covers the non-deleting default, opt-in cleanup, preservation of
the deployment marker and `.well-known`, invalid modes, wrong markers,
upload failures and rejection of protected paths in the build.
It skips when POSIX Bash or `lftp` is unavailable. It is not run automatically
by the production workflow and does not verify FTPS/TLS server behavior.

## Checking test results

Test output can be checked in standard terminal stdout or outputed (as json)

`npx playwright test tests/e2e --config=tests/e2e/playwright.config.ts --reporter=json > test-results.json`

## Testing Internal Hooks

To allow Playwright to test memory leaks and cleanup of deeply internal libraries (like GSAP ScrollTrigger) without shipping test-only variables to production users, the test suite injects a special global flag: `window.__E2E_TEST__ = true` before the application loads. 

The application can safely check `if (window.__E2E_TEST__)` to expose internals. For example, in `Navigation.astro`, we expose `gsap` to `window` only if this flag is present, allowing tests to deterministically fast-forward, pause, and inspect GSAP tweens and timelines during navigations and section transitions.
