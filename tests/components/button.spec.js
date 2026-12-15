const {test, expect, openGallery, story} = require('../gallery');

test.beforeEach(async ({page}) => {
    await openGallery(page, 'button');
});

test('clicks are reported to callbacks through n_clicks', async ({page}) => {
    const output = page.locator('#button-counter-output');
    await expect(output).toHaveText('Clicked 0 times (disabled: 0)');

    await page.locator('#button-counter').click();
    await page.locator('#button-counter').click();

    await expect(output).toHaveText('Clicked 2 times (disabled: 0)');
});

test('a disabled button does not report clicks', async ({page}) => {
    const disabled = page.locator('#button-counter-disabled');
    await expect(disabled).toBeDisabled();

    await disabled.click({force: true});
    await page.locator('#button-counter').click();

    await expect(page.locator('#button-counter-output')).toHaveText(
        'Clicked 1 times (disabled: 0)'
    );
});

test('href renders a link', async ({page}) => {
    const link = story(page, 'link').getByRole('link', {name: 'Open MUI docs'});
    await expect(link).toHaveAttribute('href', 'https://mui.com/');
    await expect(link).toHaveAttribute('target', '_blank');
});
