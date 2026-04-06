const{test,expect}=require('@playwright/test')

test('checkbox',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator('#sunday').check()
await expect(page.locator('#sunday')).toBeChecked()
await expect(page.locator('#sunday').isChecked).toBeTruthy()
await page.locator('#friday').check()

await expect(page.locator('#friday')).toBeChecked()
///await page.locator('#sunday').uncheck()
const a=[
      '#saturday',
      '#friday',
      '#monday',
      '#wednesday'




];

for(const select of a)
{
    await page.locator(select).check()
}

await page.waitForTimeout(3000)

})