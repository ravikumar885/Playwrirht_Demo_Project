const{test,expect}=require('@playwright/test')

test('screenshot',async({page})=>{

await page.goto('https://www.demoblaze.com/index.html')

await page.screenshot({path:'tests/screenshot/'+Date.now()+'hompepage.png'})


})



test('fullpage',async({page})=>{

await page.goto('https://www.demoblaze.com/index.html')

await page.screenshot({path:'tests/screenshot/'+Date.now()+'fullpage.png',fullPage:true})
})

test.only('WebElement',async({page})=>{

await page.goto('https://www.demoblaze.com/index.html')
//const product=await page.locator('.container')
await page.locator('.container').screenshot({path:'tests/screenshot/'+Date.now()+'product.png'})
})