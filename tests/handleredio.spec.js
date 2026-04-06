const{test,expect}=require('@playwright/test')

test('handleredio',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator("//input[@id='male']").check()
//await page.check('#gender-male')
await expect(await page.locator("//input[@id='male']")).toBeChecked()

await expect(await page.locator("//input[@id='male']").isChecked()).toBeTruthy()


await expect(await page.locator("//input[@id='female']").isChecked()).toBeFalsy()



await page.waitForTimeout(500)



})