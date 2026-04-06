const{test,expect}=require('@playwright/test')

test('drop down',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

//const country=await page.locator('#country')
//await country.selectOption({index:2})



const allcountry=await page.$$("//select[@id='country']//option")
console.log(allcountry.length)
await expect(allcountry.length).toBe(10)
for(const countries of allcountry)
{
    console.log(await countries.textContent())
}

await page.waitForTimeout(3000)


})