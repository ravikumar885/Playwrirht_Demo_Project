const {test,expect}=require('@playwright/test')

test('hiddendropdown',async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await page.locator("//input[@name='username']").type('Admin')
    await page.locator("//input[@name='password']").type('admin123')

   await page.click("//button[@type='submit']")

   await page.click("//div[@class='oxd-layout-navigation']//li[2]")

   await page.click("//div[6]//div[1]//div[2]//div[1]//div[1]//div[2]//i[1]")
await page.waitForTimeout(3000)
   const options=await page.$$("//div[@role='listbox']//span")

   //console.log(options.length)
   for(const alllist of options)
   {
    const value=await alllist.textContent()
    //console.log(value)
    if(value.includes('Content Specialist'))
    {
        alllist.click()
    }
   }

await page.waitForTimeout(3000)
})