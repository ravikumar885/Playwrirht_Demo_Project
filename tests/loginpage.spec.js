const{test,expect}=require('@playwright/test')

test('loginpage',async({page})=>{

    await page.goto('https://www.demoblaze.com/')

    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')

    await page.locator('#loginpassword').fill('test@123')
    await page.locator("//button[@onclick='logIn()']").click()

    await page.locator("//a[text()='Samsung galaxy s6']").click()

    await page.locator("//a[text()='Add to cart']").click()

    await page.waitForTimeout(3000)



    page.on('dialog',async dialog=>{
    dialog.accept()

    

    })

    await page.locator("//a[text()='Cart']").click()
    if(page.locator("//td[text()='Samsung galaxy s6']")===('Samsung galaxy s6'))
    {console.log('test is pass')}
    else
    {
        console.log('test is failed')
    }



})