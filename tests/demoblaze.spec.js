const{test,expect}=require('@playwright/test')

test('demoblaze',async({page})=>{
await page.goto('https://www.demoblaze.com/index.html')

await page.locator("//a[@id='login2']").click()
await page.locator("//input[@id='loginusername']").fill('pavanol')
await page.locator("//input[@id='loginpassword']").fill('test@123')
await page.locator("//button[@onclick='logIn()']").click()

const text=await page.locator("(//a[normalize-space()='PRODUCT STORE'])[1]")

await expect(text).toBeTruthy()


await page.locator("//a[text()='Samsung galaxy s6']").click()
await page.locator("//a[text()='Add to cart']").click()

page.on('dialog',async dialog=>{
await dialog.accept()

})

await page.locator("//a[text()='Cart']").click()

//if(await page.locator("//td[text()='Samsung galaxy s6']").textContent('Samsung galaxy s6'))

})