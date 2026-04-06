const{test,expect}=require('@playwright/test')

test('House Hover',async({page})=>{
await page.goto('https://www.nopcommerce.com/en/get-started')

await page.locator("//span[contains(text(),'Product')]").hover()
await page.locator("//span[contains(text(),'Why for d')]").hover()
//await page.locator("//span[contains(text(),'Why for d')]").click()
await page.locator("//span[contains(text(),'Why for d')]").dblclick()

})