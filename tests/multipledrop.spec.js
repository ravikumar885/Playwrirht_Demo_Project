const {test,expect}=require('@playwright/test')

test('multipledrop',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

//await page.selectOption('#colors',['red','Blue','Yellow'])



//check number of option

//await expect(page.locator("//select[@id='colors']//option")).toHaveCount(7)

const options=await page.$$("//select[@id='colors']//option")
//console.log(options.length)
for(const allop of options)
{
    console.log(await allop.textContent())
}
//await expect(options.length).toBe(7)

/*const content=await page.locator('#colors').textContent()

await expect(content.includes('Blue')).toBeTruthy();
await expect(content.includes('Black')).toBeFalsy()
 await page.waitForTimeout(5000)
*/

})