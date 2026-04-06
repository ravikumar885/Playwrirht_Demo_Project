const{test,expect}=require('@playwright/test')

test('checkbox',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator('#sunday').check()

await expect(page.locator('#sunday')).toBeChecked()
await expect(page.locator('#sunday').isChecked()).toBeTruthy()

await page.locator('#monday').check()

await expect(page.locator('#monday')).toBeChecked()

await expect(page.locator('#monday').isChecked()).toBeTruthy()

const checkboxlocator=[
         '#sunday',
         '#monday',
         '#saturday',
         '#thursday'


];

for(const checkbo of checkboxlocator)
{
    await page.locator(checkbo).check()
}
await page.waitForTimeout(3000)
for(const checkbo of checkboxlocator)
{
    if(await page.locator(checkbo).isChecked())
    {
        await page.locator(checkbo).uncheck()
    }
}
})