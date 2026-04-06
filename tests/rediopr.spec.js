const{test,expect}=require('@playwright/test')

test('redio buttton',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
   await page.locator('#male').check()

   await expect(page.locator('#male')).toBeChecked()

   await page.locator('#female').check()

   await expect(page.locator('#female')).toBeChecked().toBeTruthy()

await page.waitForTimeout(3000)


})