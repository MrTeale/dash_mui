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
            // Show one story at a time so it always sits at the same offset.
            // Otherwise a story's sub-pixel position, and so its rendering,
            // depends on the height of every story above it.
            await page.evaluate((current) => {
                for (const el of document.querySelectorAll('.story')) {
                    el.style.display = el.dataset.story === current ? '' : 'none';
                }
            }, name);
            // Soft, so one changed story does not hide the others.
            await expect
                .soft(section.locator('.story-canvas'), `story "${name}"`)
                .toHaveScreenshot([component, `${name}.png`]);
        }
    });
}
