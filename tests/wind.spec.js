const{test,expect,chromium}=require('@playwright/test')

test('wind',async()=>{

   const browser= await chromium.launch()

 const context=await browser.newContext()

 const page=await context.newPage()

 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

 await expect(page).toHaveTitle('OrangeHRM')
await page.locator("//a[contains(text(),'OrangeHRM, Inc')]").click()
 const promise=context.waitForEvent('page')

 const newPage=await promise

 await expect(newPage).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM')
await newPage.bringToFront()
 await newPage.waitForTimeout(3000)


})