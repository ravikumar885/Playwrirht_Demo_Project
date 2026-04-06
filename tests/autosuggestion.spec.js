const {test,expect}=require('@playwright/test')

test('autosuggestion',async({page})=>{
await page.goto('https://www.google.com/?zx=1760621677099&no_sw_cr=1')

await page.locator("//textarea[@title='Search']").fill('Delhi')


const options=await page.$$("//div[@class='wM6W7d']//span")

//console.log(options.length)

for(const all of options)
{
    console.log(all.textContent())
}

})