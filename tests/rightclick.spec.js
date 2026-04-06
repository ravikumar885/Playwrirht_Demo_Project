const{test,expect}=require('@playwright/test')

test('rightclick',async({page})=>{
await page.goto('http://swisnl.github.io/jQuery-contextMenu/demo.html')

const button=await page.locator("//span[text()='right click me']")
await button.click({button:'right'})

await page.waitForTimeout(3000)
})