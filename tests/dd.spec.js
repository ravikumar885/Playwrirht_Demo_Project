const{test,expect}=require('@playwright/test')

test('dd',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

//await page.locator("//select[@id='country']").selectOption('India')
//await page.locator("//select[@id='country']").selectOption({index:3})


const dropdown=await page.$$("//select[@id='country']")
console.log(dropdown.length)
for(const all of dropdown)
{
    console.log(await all.textContent())
}

await page.waitForTimeout(5000)


})