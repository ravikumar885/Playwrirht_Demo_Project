const{test,expect,chromium}=require('@playwright/test')

test('multple windoe/handles',async()=>{
const browser=await chromium.launch()
const context=await browser.newContext()
const page=await context.newPage()
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await expect(page).toHaveTitle('OrangeHRM')
await page.locator("//a[contains(text(),'OrangeHRM, Inc')]").click()
const promise=context.waitForEvent('page')
const newpage=await promise
await expect(newpage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')
await page.waitForTimeout(3000)
await newpage.waitForTimeout(3000)




})