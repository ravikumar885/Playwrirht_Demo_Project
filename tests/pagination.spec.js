const{test,expect}=require('@playwright/test')

test('pagination',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    const table=await page.$$("//table[@id='productTable']//thead//tr//th")

    //console.log(await table.length)

    for(const tab of table)
    {
        console.log(await tab.textContent())
    }


})