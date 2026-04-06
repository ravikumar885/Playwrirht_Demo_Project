
import {test,expect} from '@playwright/test'
import { mypracticepom } from "./pages/mypracticepom.js";

let page;

test.beforeEach('loginpage',async({browser})=>{
page=await browser.newPage()
    const my=new mypracticepom(page)

  await  my.gotologinurl()
   await my.loginprocess('Admin','admin123')

})

test.afterEach('Logout',async()=>{

  const my1=new mypracticepom(page)

  await my1.logoutprocess()
  


})