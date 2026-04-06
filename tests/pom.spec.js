import {test,expect} from '@playwright/test'

import { lagnin1 } from "../tests/pages1/loginlin1.js";
import{ addproduct } from "../tests/pages1/addproduct.js";

test('login1',async({page})=>{

   const lg=new lagnin1(page)
  await lg.gotologinpage()
   await lg.Lginprocess('pavanol','test@123')

   const add=new addproduct(page)

   add.Addingproduct()
   add.AddingtoCart()




})
