const{test,expect,chromium}=require('@playwright/test')

test('multiple window',async()=>{

   const browser= await chromium.launch()
   const context=await browser.newContext()

   const page=await context.newPage()

   await page.goto('https://demo.guru99.com/test/drag_drop.html')
   await expect(page).toHaveTitle('Drag and Drop Action')

   const promise=context.waitForEvent('page')
   await page.locator("(//a[@target='_blank'])[4]").click()

  const newpage= await promise

  const text=await newpage.locator("//h1[contains(text(),'Subscribe To Guru99’s Newsletter')]")

  await expect(text).toHaveText('Subscribe To Guru99’s Newsletter')

  await page.waitForTimeout(2000)
  await newpage.waitForTimeout(2000)

   await page.bringToFront()
   const dr=await page.locator("(//a[contains(@class,'button button-orange')])[2]")
   const target=await page.locator("(//li[@class='placeholder'])[2]")

   await dr.dragTo(target)




})