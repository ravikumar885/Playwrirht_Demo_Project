const{test,expect,chromium}=require('@playwright/test')
test('alert parctice',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
await expect(page).toHaveTitle('Automation Testing Practice')
await page.waitForTimeout(2000)
page.on('dialog',async(dialog)=>{
    console.log(dialog.message())
    await dialog.accept()   
})
await page.locator('#alertBtn').click()
await page.waitForTimeout(3000)


})