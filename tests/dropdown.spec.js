const {test,expect}=require('@playwright/test')

test('dropdown',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

//await page.locator("//select[@id='country']").selectOption({label:'India'})

//await page.locator("//select[@id='country']").selectOption('India')

//await page.locator("//select[@id='country']").selectOption({value:'uk'})

//await page.locator("//select[@id='country']").selectOption({index:2})
//await page.selectOption("//select[@id='country']",'India')
//we can check total numbers in dropdown

/*const options=await page.locator("//select[@id='country']//option")
await expect(options).toHaveCount(10)
console.log(options.textContent)
*/

//checking number of option 

/*const options=await page.$$("//select[@id='country']//option")

//console.log("number of options",options.length)
await expect(options.length).toBe(10)
for(const totaloption of options)
{
    console.log(totaloption.textContent)
}*/

/*const content=await page.locator("//select[@id='country']").textContent()
await expect(content.includes('India')).toBeTruthy()
*/
const options=await page.$$("//select[@id='country']//option")
//let status=false;


for(const alloption of options)
{
    console.log(await alloption.textContent())
    
}
await page.waitForTimeout(500)





})