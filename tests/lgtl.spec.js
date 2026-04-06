const{test,expect}=require('@playwright/test')

test('loginpage and validate the title',async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await page.getByPlaceholder('Username').fill('Admin')

    await page.getByPlaceholder('Password').fill('admin123')

    await page.locator("//button[@type='submit']").click()

await expect(page).toHaveTitle('OrangeHRM')

await page.locator("//span[normalize-space()='PIM']").click()

await page.locator("//div[6]//div[1]//div[2]//div[1]//div[1]//div[2]//i[1]").click()

const csm=await page.locator("//span[contains(text(),'Customer Success Manager')]")

await csm.waitFor({ state: 'visible', timeout: 60000 });
await csm.click();

//await page.waitForTimeout(3000)


})