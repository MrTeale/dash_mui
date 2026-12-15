/* Automatic: every gallery page must render with a clean console. */
const {test, expect, components, openGallery} = require('./gallery');

for (const component of components) {
    test(`${component} gallery page renders`, async ({page}) => {
        await openGallery(page, component);
        expect(await page.locator('.story').count()).toBeGreaterThan(0);
    });
}
