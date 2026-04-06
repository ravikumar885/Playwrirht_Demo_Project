const{test,expect,chromium}=require('@playwright/test')

test('drop down',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
await page.locator('#country').selectOption('Japan')
//const country=await page.locator('#country')
//await expect(country).toHaveText('Japan')
await page.waitForTimeout(3000)



})