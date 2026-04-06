const{test,expect}=require('@playwright/test')

test('dropdown',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#country').selectOption('India')

   await page.waitForTimeout(3000)

  const totaldropdown= await page.$$("//select[@id='country']//option")
console.log('Total number of dropdown are ',totaldropdown.length)

  await expect(totaldropdown).toHaveLength(10)
  for(const alloption of totaldropdown)
  {
    console.log(await alloption.textContent())
  }

  await page.waitForTimeout(500)

  await page.locator('#country').selectOption('Australia')
  await page.waitForTimeout(3000) 
  await page.locator('#country').selectOption('China')
  await page.waitForTimeout(3000)
  await page.locator('#country').selectOption('Denmark')
  await page.waitForTimeout(3000)
  await page.locator('#country').selectOption('Germany')
  
})