const{test, chromium,expect}=require('@playwright/test')

test('multiple tabs test',async()=>{
    const browser= await chromium.launch();
    const context=await browser.newContext()

   const page1=await context.newPage()   

   const page2=await context.newPage()

   const allpages=context.pages()

    console.log(allpages.length)

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page1).toHaveTitle('OrangeHRM')
    await page1.fill("//input[@name='username']",'Admin')
    await page1.fill("//input[@name='password']",'admin123')
    await page1.click("//button[@type='submit']")

    await page2.goto('https://www.wikipedia.org/')
    await expect(page2).toHaveTitle('Wikipedia')
    await page2.waitForTimeout(3000)
    //await page2.close()

    await page1.bringToFront()
    await page1.waitForTimeout(3000)
    //await page1.close()

    await page2.bringToFront()
    await page2.waitForTimeout(3000)
    await page2.bringToBack()
    await page2.waitForTimeout(3000)
   

})

