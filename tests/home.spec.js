const {test,expect}=require('@playwright/test')

test('home',async({page})=>{

await page.goto('https://www.demoblaze.com/index.html')

const pagetitle=await page.title();

console.log(pagetitle)
await expect(page).toHaveTitle('STORE')

const link=page.url()

console.log(link)

await page.locator("//a[@id='login2']").click()



})