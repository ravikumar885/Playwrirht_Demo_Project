const{test,expect}=require('@playwright/test')

test('mousehover',async({page})=>{
await page.goto('https://demo.nopcommerce.com/')
const desktop=await page.locator("(//a[@role='button'])[1]")
const notbook=await page.locator("//a[normalize-space()='Notebooks']")
await desktop.hover()
await notbook.click()


})