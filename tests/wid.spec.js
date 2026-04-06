const{test,expect,chromium}=require('@playwright/test');
const { promises } = require('dns');

test('window handles',async()=>{
const browser=await chromium.launch()
const context=await browser.newContext()
const page=await context.newPage()

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await expect(page).toHaveTitle('OrangeHRM')
await page.locator("//a[contains(text(),'OrangeHRM, Inc')]").click()

const [newPage]=await promise.all([

    context.waitForEvent('page')
])
await expect(newPage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')
await page.waitForTimeout(3000)
await newPage.waitForTimeout(3000)

})