const{test,expect}=require('@playwright/test')

test.only('screenshot demo',async({page})=>{

    await page.goto('https://www.demoblaze.com/index.html') 
    await expect(page).toHaveTitle('STORE')

    //full page screenshot
    await page.screenshot({path:'screenshot/ravipage.png',fullPage:true}) 
})

test('single element screenshot',async({page})=>{  
    await page.goto('https://www.demoblaze.com/index.html') 
    await expect(page).toHaveTitle('STORE')
    //single element screenshot
    await page.locator("//a[@id='login2']").screenshot({path:'screenshot/singleelement.png'})
})