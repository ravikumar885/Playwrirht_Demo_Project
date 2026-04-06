const{test,expect}=require('@playwright/test')
let page;
test.beforeEach('hooks',async({browser})=>{
    page=await browser.newPage()
await page.goto('https://www.demoblaze.com/')

await page.locator('#login2').click()
await page.locator('#loginusername').fill('pavanol')
await page.locator('#loginpassword').fill('test@123')
await page.locator("//button[contains(text(),'Log in')]").click()

await expect(page.locator("(//a[normalize-space()='PRODUCT STORE'])[1]")).toBeVisible()
await page.waitForTimeout(2000)

})

test.afterAll(async()=>{
await page.locator('#logout2').click()

})

test('Homepage',async()=>{
const links=await page.$$("//a[@class='hrefch']")
await expect(links).toHaveLength(9)
console.log(links.length)

})