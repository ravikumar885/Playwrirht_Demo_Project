const{test,expect}=require('@playwright/test')

test('inputbox',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
const text=await page.locator('#name');

await expect(text).toBeVisible()
const textstatus=await page.locator('#name')

await expect(textstatus).toBeEmpty()
const textedit=await page.locator('#name')

await expect(textedit).toBeEditable()

const textenable=await page.locator('#name')

await expect(textenable).toBeEnabled()


await page.locator('#name').fill('John')

await page.waitForTimeout(5000)



})