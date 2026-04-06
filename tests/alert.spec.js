const {test,expect}=require("@playwright/test")

test.skip('alert',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

page.on('dialog',async dialog=>{
expect (dialog.type()).toContain('alert')

expect(dialog.message()).toContain('I am an alert box!')

await dialog.accept()
})

await page.click("//button[@id='alertBtn']")

await page.waitForTimeout(3000)


})

test.skip('prompalrt',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

page.on('dialog',async dialog=>{
expect (dialog.type()).toContain('confirm')

expect(dialog.message()).toContain('Press a button!')

await dialog.accept()

//await dialog.dismiss()
})

await page.click("//button[@id='confirmBtn']")

await expect(await page.locator("//p[@id='demo']")).toHaveText('You pressed OK!')

await page.waitForTimeout(3000)

})


test('prompt dialog',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

page.on('dialog',async dialog=>{
expect (dialog.type()).toContain('prompt')

expect(dialog.message()).toContain('Please enter your name:')
await expect(dialog.defaultValue()).toContain('Harry Potter')
await dialog.accept('RaviRathod')

//await dialog.dismiss()
})

await page.click("//button[@id='promptBtn']")

await expect(await page.locator("//p[@id='demo']")).toHaveText('Hello RaviRathod! How are you today?')

await page.waitForTimeout(3000)

})