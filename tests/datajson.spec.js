const{test,expect}=require('@playwright/test')


const testdata=require('../testdata/data.json')



test('data',async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.locator("//input[@name='username']").fill(testdata.username)
    await page.locator("//input[@name='password']").fill(testdata.password)
    await page.locator("//button[@type='submit']").click()


})