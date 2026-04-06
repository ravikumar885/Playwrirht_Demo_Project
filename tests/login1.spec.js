const{test,expect}=require('@playwright/test')

test('login',async({page})=>{

    await page.goto('https://www.demoblaze.com/')

    await expect(page).toHaveTitle('STORE')

    await page.locator("//a[contains(text(),'Log in')]").click()

    await page.locator("//input[@id='loginusername']").fill('pavanol')

    await page.locator("//input[@id='loginpassword']").fill('test@123')

    await page.locator("//button[contains(text(),'Log in')]").click()

    await page.locator("//a[contains(text(),'Samsung galaxy s7')] ").click()
    await page.locator("//a[contains(text(),'Add')]").click()

    page.on('dialog',async(dialog)=>{
await dialog.message()

dialog.accept()


    })

    await page.locator("//a[text()='Cart']").click()



})