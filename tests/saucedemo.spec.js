const {test, expect} = require('@playwright/test');

test('happypath', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('.login_logo')).toBeVisible();
    await expect(page.locator('.login_logo')).toHaveText('Swag Labs');
    await expect(page.locator('#login_credentials')).toContainText('Accepted usernames are:');
    await expect(page.locator('.login_password')).toContainText('Password for all users:');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page.locator('.title')).toHaveText('Products');;
    await page.locator('.product_sort_container').selectOption('za');
    await page.getByText('Sauce Labs Bike Light').click();
    await page.getByText('Back to products').click();
    await page.locator('#react-burger-menu-btn').click();
    await page.getByText('Logout').click();
});

