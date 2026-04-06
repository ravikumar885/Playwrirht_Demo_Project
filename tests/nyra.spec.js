const{test,chromium,expect}=require('@playwright/test')


test('muilple window test',async()=>{
const browser=await chromium.launch()

const context=await browser.newContext()
const page=await context.newPage()

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

await expect(page).toHaveTitle('OrangeHRM')

await page.getByText('OrangeHRM, Inc').click()
const promise=context.waitForEvent('page')

const newPage=await promise()
await expect(newPage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')

//await page1.waitForTimeout(3000)
//await newPage.waitForTimeout(3000)

})