import { test, expect } from '@playwright/test';
import {loginpage} from '../tests/pages/loginpage.js';
import {homepage} from '../tests/pages/homepage.js';
import {Cartpage} from '../tests/pages/Cartpage.js';

test('test',async({page})=>{

const log=new loginpage(page)
await log.gotoLoginpage()
await log.Login('pavanol','test@123')
await page.waitForTimeout(3000)

const home=new homepage(page)
await home.AddProductTocart('Nexus 6')
await page.waitForTimeout(3000)
await home.gotoCart()

const cart=new Cartpage(page)
await page.waitForTimeout(3000)
const status=await cart.CheckproductIncart('Nexus 6')

expect(await status).toBe(true)


})