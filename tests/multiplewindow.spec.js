const{test, expect,chromium}=require('@playwright/test')


test('handle page/windows',async()=>{

   const browser= await chromium.launch();
   const context=await browser.newContext()

  const page1=await context.newPage()
  const page2=await context.newPage()

  const allpages=context.pages()

  console.log(allpages.length)


  await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

  await expect(page1).toHaveTitle('OrangeHRM')

  await page2.goto('https://www.orangehrm.com/')

  await expect(page2).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')

})

test.only('handle multiple page/windows',async()=>{

   const browser= await chromium.launch();
   const context=await browser.newContext()

  const page1=await context.newPage()
  

  const allpages=context.pages()
  console.log(allpages.length)

  await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

  await expect(page1).toHaveTitle('OrangeHRM')

  const promise=context.waitForEvent('page')

  await page1.locator("//a[normalize-space()='OrangeHRM, Inc']").click()

 const newpage= await promise()

 await expect(newpage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')

await page1.waitForTimeout(3000)

await newpage.waitForTimeout(3000)
  

})