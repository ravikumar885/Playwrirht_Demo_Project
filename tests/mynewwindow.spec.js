const{test,expect,chromium}=require('@playwright/test')

test('multiple window handles',async()=>{

    const browser=await chromium.launch()
    const context= await browser.newContext()
    const page=await context.newPage()

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.locator("//a[contains(text(),'OrangeHRM, Inc')]").click()
    await expect(page).toHaveTitle('OrangeHRM')
    //await page.waitForTimeout(3000)

   const promise=await context.waitForEvent('page')

   const newPage=await promise
   await expect(newPage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')
   await page.waitForTimeout(3000)
   await newPage.waitForTime(3000)



   



})