const{test,expect}=require('@playwright/test')

test('checkboxes',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator('#thursday').check()

await expect(page.locator('#thursday').isChecked).toBeTruthy()
const allcheckbox=[

    '#sunday',
    '#monday',
    '#friday'

];

for(const all of allcheckbox)
{
    await page.locator(all).check()
}
for(const all of allcheckbox)
{
    await page.locator(all).uncheck()
}

await page.waitForTimeout(2000)

})