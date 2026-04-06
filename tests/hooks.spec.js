const {test,expect}=require('@playwright/test')
let page;
test.beforeEach(async({browser})=>{
page=await browser.newPage()
await page.goto('https://www.demoblaze.com/index.html')
await page.locator('#login2').click()

await page.locator('#loginusername').fill('pavanol')
await page.locator('#loginpassword').fill('test@123')
await page.locator("//button[@onclick='logIn()']").click()

})
test.afterAll(async()=>{
await page.locator('#logout2').click()

})
test('homepage',async()=>{
 
const products=await page.$$('.hrefch')
await expect(products).toHaveLength(9)


})


test('addproduct',async()=>{
     
await page.locator("//a[text()='Samsung galaxy s6']").click()
await page.locator("//a[text()='Add to cart']").click()
page.on('dialog',async dialog=>{

    await expect(dialog.message()).toContain('Product added.')
    await dialog.accept()



})

})