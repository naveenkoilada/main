// const {test,expect} = require('@playwright/test');

// test('faceBook', async({page})=>{
//     await page.goto('https://www.facebook.com');
//     // await expect(page.getByLabel('Log in to Facebook')).toHaveText('Log in to Facebook');
//     await page.getByLabel('Email address or mobile number').fill('8688050052');
//     await page.getByLabel('Password').fill('123456');
//     await page.getByRole('button', { name: 'Log in' }).click();
//     await expect(page.locator('.x9f619 x1n2onr6 x1ja2u2z x78zum5 xdt5ytf x2lah0s x193iq5w x6s0dn4 x1k70j0n xzueoph xzboxd6 x14l7nz5')).toHaveText('The password you\'ve entered is incorrect.');
// })