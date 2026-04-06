const {test, expect } = require('@playwright/test');

test('locatlinks',async({page})=>{

    await page.goto('https://www.demoblaze.com/index.html');

    /*const links=await page.$$('a');

    for(const link of links)
    {
     const linktext= await link.textContent();
     console.log(linktext);
    }*/

     const product=await page.$$("//div[@id='tbodyid']//div//h4//a");

     for(const allpr of product)
     {
       const name=allpr.textContent();
       console.log(name);
     }












})

