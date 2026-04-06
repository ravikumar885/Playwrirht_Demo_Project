const {test, expect}=require('@playwright/test')


test('listofdropdown',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

const countrylist=await page.locator('#country option')

await expect(countrylist).toHaveCount(10)







})