/**
 * Shared test helpers. Import `test` and `expect` from here, not from
 * '@playwright/test', so every test gets the clean-console check.
 */
const fs = require('fs');
const path = require('path');
const base = require('@playwright/test');

const STORIES_DIR = path.join(__dirname, '..', 'gallery', 'stories');

/** Gallery page slugs, one per gallery/stories/<name>.py. */
const components = fs
    .readdirSync(STORIES_DIR)
    .filter((file) => file.endsWith('.py') && !file.startsWith('_'))
    .map((file) => file.replace(/\.py$/, '').replace(/_/g, '-'))
    .sort();

const test = base.test.extend({
    // Any console error or warning (React prop-type failures, unknown DOM
    // attributes, callback errors) fails the test that triggered it.
    page: async ({page}, use) => {
        const problems = [];
        page.on('console', (message) => {
            if (['error', 'warning'].includes(message.type())) {
                problems.push(`[${message.type()}] ${message.text()}`);
            }
        });
        page.on('pageerror', (error) => {
            problems.push(`[pageerror] ${error.message}`);
        });
        await use(page);
        base.expect(problems, 'browser console should be clean').toEqual([]);
    },
});

/** Open a component's gallery page and wait until every story has rendered. */
async function openGallery(page, component) {
    await page.goto(`/${component}`);
    const canvases = page.locator('.story-canvas');
    await base.expect(canvases.first()).toBeVisible();
    for (const canvas of await canvases.all()) {
        await base.expect(canvas.locator('> *').first()).toBeVisible();
    }
    await page.evaluate(() => document.fonts.ready);
}

/** The canvas (rendered content) of one named story. */
function story(page, name) {
    return page.locator(`[data-story="${name}"] .story-canvas`);
}

module.exports = {test, expect: base.expect, components, openGallery, story};
