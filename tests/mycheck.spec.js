const {test,expect}=require('@playwright/test')

test('mycheck',async( {page} )=>{

await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator("//input[@id='sunday']").check()

    await expect(await page.locator("//input[@id='sunday']")).toBeChecked();

    await expect(await page.locator("//input[@id='sunday']").isChecked).toBeTruthy()
await expect(await page.locator("//input[@id='monday']").isChecked()).toBeFalsy()

const checkboxlocator=[

"//input[@id='sunday']",
"//input[@id='monday']",
"//input[@id='saturday']"

];

for(const checkboc of checkboxlocator)
{
   await page.locator(checkboc).check()
}
await page.waitForTimeout(500)
for(const checkboc of checkboxlocator)
{
    if(await page.locator(checkboc).isChecked())
   await page.locator(checkboc).uncheck()
}



await page.waitForTimeout(500)

})