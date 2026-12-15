const {defineConfig, devices} = require('@playwright/test');

const port = process.env.GALLERY_PORT || '8050';
const baseURL = `http://127.0.0.1:${port}`;

module.exports = defineConfig({
    testDir: 'tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    // In CI a missing baseline is a failure, never silently created.
    updateSnapshots: process.env.CI ? 'none' : 'missing',
    reporter: [[process.env.CI ? 'github' : 'list'], ['html', {open: 'never'}]],

    // One baseline per story, no per-platform suffix: baselines are only ever
    // rendered inside the pinned Playwright container (see CONTRIBUTING.md).
    snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
    expect: {
        toHaveScreenshot: {animations: 'disabled', caret: 'hide'},
    },

    use: {
        ...devices['Desktop Chrome'],
        baseURL,
        viewport: {width: 1000, height: 800},
        launchOptions: {
            // Optional: point at a system Chromium instead of the bundled one.
            executablePath: process.env.CHROMIUM_PATH || undefined,
        },
    },

    projects: [
        {name: 'functional', testIgnore: /visual\.spec\.js/},
        // Pixels only match inside the container, so the visual project is
        // opt-in. `npm run test:visual` and CI set VISUAL=1.
        ...(process.env.VISUAL
            ? [{name: 'visual', testMatch: /visual\.spec\.js/}]
            : []),
    ],

    webServer: {
        command: `${process.env.PYTHON || 'python'} -m gallery`,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        env: {GALLERY_PORT: port},
    },
});
