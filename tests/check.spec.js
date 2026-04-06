const {test,expect}=require('@playwright/test')


test('check',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator("//input[@id='sunday']").check()

await expect(await page.locator("//input[@id='sunday']")).toBeChecked()

await expect(await page.locator("//input[@id='sunday']").isChecked()).toBeTruthy()

await expect(await page.locator("//input[@id='monday']").isChecked()).toBeFalsy()

const checkboxlocator=[

"//input[@id='sunday']",
"//input[@id='monday']",
"//input[@id='wednesday']"

];

for(const checkbox of checkboxlocator)
{
    await page.locator(checkbox).check()
}
await page.waitForTimeout(500)
for(const checkbox of checkboxlocator)
{
    if(await page.locator(checkbox).isChecked())
    await page.locator(checkbox).uncheck()
}

await page.waitForTimeout(500)




})