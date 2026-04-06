const{test,expect}=require('@playwright/test')

test('Alert',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')



page.on('dialog',async dialag=>{

    await expect(dialag.type()).toContain('alert')
    await expect(dialag.message()).toContain('I am an alert box!')
    await dialag.accept()

})
await page.locator("//button[contains(text(),'Simple Alert')]").click()
await page.waitForTimeout(2000)

})