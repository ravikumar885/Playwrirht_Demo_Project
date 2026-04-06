const{test,expect}=require ('@playwright/test')

test('Screenshot',async({page})=>{
await page.goto('https://www.demoblaze.com/')

//await page.screenshot({path:'tests/screenshot/'+Date.now()+'mydemoblazzefullpage.png',fullPage:true})

await page.locator("//div[@id='tbodyid']").screenshot({path:'tests/screenshot/'+Date.now()+'mypoduct.png',productpage:true})

})
