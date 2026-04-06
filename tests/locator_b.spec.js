const{test,expect}=require('@playwright/test')

test('builtin_locator',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')



const logo=await page.getByAltText('company-branding')

await expect(logo).toBeVisible();

const text=await page.getByPlaceholder('Username')
text.fill('Admin')

const pwd=await page.getByPlaceholder('Password')
pwd.fill('admin123')

await page.getByRole('button',{type:'submit'}).click()

const status=await page.title()

console.log(status)

})