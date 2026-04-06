const{test, expect}=require('@playwright/test')

test('automaticscreenshot',async({page})=>{

    await page.goto('https://www.demoblaze.com/index.html')

    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('test@123')
    await page.locator("//button[@onclick='logIn()']").click();

    console.log(await page.title())

})