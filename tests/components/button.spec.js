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

test('an external href renders a plain link', async ({page}) => {
    const link = story(page, 'link').getByRole('link', {name: 'Open MUI docs'});
    await expect(link).toHaveAttribute('href', 'https://mui.com/');
    await expect(link).toHaveAttribute('target', '_blank');
});

test('an internal href navigates without reloading the page', async ({page}) => {
    await page.evaluate(() => {
        window.stillTheSamePage = true;
    });

    await page.locator('#button-internal').click();

    await expect(page).toHaveURL(/\/button\?visited=1$/);
    expect(await page.evaluate(() => window.stillTheSamePage)).toBe(true);
});

test('clicks set n_clicks_timestamp', async ({page}) => {
    const output = page.locator('#button-dash-props-output');
    await expect(output).toHaveText('timestamp: no, uncounted: 0');

    await page.locator('#button-timestamp').click();

    await expect(output).toHaveText('timestamp: yes, uncounted: 0');
});

test('disable_n_clicks stops clicks being reported', async ({page}) => {
    await page.locator('#button-uncounted').click();
    await page.locator('#button-timestamp').click();

    await expect(page.locator('#button-dash-props-output')).toHaveText(
        'timestamp: yes, uncounted: 0'
    );
});

test('native button attributes reach the element', async ({page}) => {
    const button = page.locator('#button-native');
    await expect(button).toHaveAttribute('type', 'submit');
    await expect(button).toHaveAttribute('name', 'action');
    await expect(button).toHaveAttribute('value', 'save');
    await expect(button).toHaveAttribute('title', 'Save the form');
    await expect(button).toHaveAttribute('tabindex', '3');
});
