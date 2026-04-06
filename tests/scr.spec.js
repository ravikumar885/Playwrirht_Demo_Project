const{test,expect}=require('@playwright/test')

test('src',async({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

await page.waitForTimeout(3000)
await page.screenshot({path:'tests/screenshot'+Date.now()+'OrangeHRM.png', fullPage:true})


})