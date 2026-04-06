const{test,expect}=require('@playwright/test')

test('hiddendropdown',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

await page.getByPlaceholder('Username').fill('Admin')

await page.getByPlaceholder('Password').fill('admin123')

await page.locator("//button[@type='submit']").click()

await page.locator("//span[normalize-space()='PIM']").click()
await page.locator("//div[6]//div[1]//div[2]//div[1]//div[1]//div[2]//i[1]").click()

//await page.locator("//span[normalize-space()='Chief Executive Officer']").click()
//await page.waitForSelector("//div[@role='listbox']//span")



await page.waitForTimeout(3000)
const options=await page.$$("//div[@role='listbox']//span")

for(const option of options)
{
   const value=await option.textContent()

  // console.log(value)
  if(value.includes('Software Architect'))
  {
    await option.click()
    break;
  }
}
await page.waitForTimeout(3000)

})