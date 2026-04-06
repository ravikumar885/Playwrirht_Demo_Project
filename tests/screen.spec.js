import {test,expect} from '@playwright/test';

test('Screenshot',async({page})=>{
   await page.goto('https://testautomationpractice.blogspot.com/')

   await page.screenshot({path:'test/screenshot/'+Date.now()+'ravikumar.png',page:true})


})