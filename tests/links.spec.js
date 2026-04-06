const{test,expect}=require('@playwright/test')

test('links',async({page})=>{
await page.goto('https://www.demoblaze.com/index.html')

const links=await page.$$('a')

for(const totallink of links)
{
   const alllinks= await totallink.textContent()
   console.log(alllinks)
}



})