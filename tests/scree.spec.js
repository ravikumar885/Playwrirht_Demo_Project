const{test,ecpect}=require('@playwright/test')

test('Screenshot',async({page})=>{

await page.goto('https://www.demoblaze.com/index.html')
//await page.screenshot({path:'tests/screenshot/'+Date.now()+'myfuulpage.png',fullpage:true})

await page.locator("//div[@id='tbodyid']").screenshot({path:'tests/screenshot/'+Date.now()+'halfpage1.png',fullpage:true})

})