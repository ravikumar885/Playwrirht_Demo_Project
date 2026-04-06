const{test,expect}=require('@playwright/test')

test('login page',async({page})=>{

await page.goto('https://www.demoblaze.com/')
await expect(page).toHaveTitle('STORE')

await page.locator("//a[contains(text(),'Log in')]").click()
await page.locator('#loginusername').fill('pavanol')
await page.locator('#loginpassword').fill('test@123')
await page.locator("//button[contains(text(),'Log in')]").click()

await page.waitForTimeout(3000)




})