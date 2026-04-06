const{test,expect}=require('@playwright/test')

test('mousehover',async({page})=>{

await page.goto('https://demo.nopcommerce.com/')

const destop=await page.locator("//ul[@class='top-menu notmobile']//a[normalize-space()='Computers']")

const notebook=await page.locator("//ul[@class='top-menu notmobile']//a[normalize-space()='Notebooks']")

await destop.hover()
await notebook.hover()

await page.waitForTimeout(5000)

})