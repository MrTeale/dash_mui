/*
 * Automatic: one screenshot per story on every gallery page, compared with
 * the baseline in tests/__screenshots__/<component>/<story>.png.
 * Adding a story to the gallery adds it here; there is nothing to write.
 */
const {test, expect, components, openGallery} = require('./gallery');

for (const component of components) {
    test(`${component} stories match their baselines`, async ({page}) => {
        await openGallery(page, component);
        for (const section of await page.locator('.story').all()) {
            const name = await section.getAttribute('data-story');
            // Soft, so one changed story does not hide the others.
            await expect
                .soft(section.locator('.story-canvas'), `story "${name}"`)
                .toHaveScreenshot([component, `${name}.png`]);
        }
    });
}
