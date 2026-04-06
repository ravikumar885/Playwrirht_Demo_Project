const{test,expect}=require('@playwright/test')



test('confirmation',async( {page} )=>{
await page.goto('https://testautomationpractice.blogspot.com/')

page.on('dialog',async dialog=>{

    expect(dialog.type()).toContain('confirm')

    expect(dialog.message()).toContain('Press a button!')

    await dialog.accept()

})

await page.locator("//button[@id='confirmBtn']").click()

await expect(await page.locator("//p[@id='demo']")).toHaveText('You pressed OK!')

await page.waitForTimeout(3000)

})