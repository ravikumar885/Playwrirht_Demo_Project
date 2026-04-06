const{test,expect}=require('@playwright/test')
let page;
test.beforeEach('hooks',async({browser})=>{

    page=await browser.newPage()

    await page.goto('https://www.demoblaze.com/')
    await page.locator("//a[@id='login2']").click()

    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('test@123')
    await page.locator("//button[contains(text(),'Log')]").click()

})

test.afterAll(async()=>{
await page.locator('#logout2').click()

})

test('addproduct',async()=>{

    await page.locator("//a[contains(text(),'Iphone')]").click()
    await page.locator("//a[contains(@onclick,'addToCart(5)')]").click()

    page.on('dialog',async dialog=>{
    expect(dialog.type()).toContain('alert')
    dialog.accept()

    })


})