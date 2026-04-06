const{test,expect}=require('@playwright/test')

test('Dropdown',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

const country=await page.$$("//select[@id='country']")

//await country.selectOption('Japan')

//await country.selectOption({index:2})

//await expect(country).toHaveText('Japan')

for(const option of country)
{
    
    console.log(await option.textContent())
}

await page.waitForTimeout(3000)



    
})