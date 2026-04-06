const {test,expect}=require('@playwright/test')

test('Assertion',async({page})=>{
await page.goto('https://demo.nopcommerce.com/register')

await expect(page).toHaveURL('https://demo.nopcommerce.com/register')


await expect(page).toHaveTitle('nopCommerce demo store. Register')

const logo=await page.locator("//img[@alt='nopCommerce demo store']")

await expect(logo).toBeVisible()


const serach=await page.locator('#small-searchterms')

await expect(serach).toBeEditable();

const redio=await page.locator('#gender-male')
redio.click()
await expect(redio).toBeChecked()

const news= page.locator("//input[@id='Newsletter']")
await expect(news).toBeChecked()

const att=await page.locator('#register-button')

await expect(att).toHaveAttribute('type','submit')

const pagetitle=await page.locator('.page-title h1')

await expect(pagetitle).toHaveText('Register')

const emaiimput=await page.locator('#Email');
await emaiimput.fill('ravikumar@gmail.com')

await expect(emaiimput).toHaveValue('ravikumar@gmail.com')


})