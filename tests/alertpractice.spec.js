const{test,expect}=require('@playwright/test')
test('Alerthandle',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

const alert=await page.locator('#alertBtn')
alert.click()

page.on('dialog',async dialog=>{

    expect(dialog.type()).toContain('alert')

    await dialog.accept()

})
await page.waitForTimeout(2000)

})