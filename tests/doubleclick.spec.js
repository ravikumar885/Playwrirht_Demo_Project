const {test,xpec, expect}=require('@playwright/test')

test('doubleclcik',async({page})=>{


    const button=await page.locator("//button[normalize-space()='Copy Text']")
await button.dblclick()

const f2=await page.locator('#field2')

await expect(f2).toHaveText('Hello World!')
    



})