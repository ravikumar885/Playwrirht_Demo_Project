//const {test, expect } = require('@playwright/test');
import {test,expect} from '@playwright/test'

test('Locator',async({page})=>{

await page.goto('https://www.demoblaze.com/index.html');

//page.locator('id=login2').click();
await page.click('id=login2');
//await page.locator('#loginusername').fill('pavanol');
await page.fill('#loginusername','pavanol');
await page.locator('#loginpassword').fill('test@123');

await page.click("//button[@onclick='logIn()']");

const logout=await page.locator("//a[@id='logout2']");

await expect(logout).toBeVisible();

await page.close();

});
