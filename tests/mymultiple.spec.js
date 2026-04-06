const{test,expect}=require('@playwright/test')


test('mymultiple',async({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

const [newPage]=await Promise.all([

 page.context().waitForEvent('page'),
 page.locator("//a[contains(text(),'OrangeHRM, Inc')]").click()
]);

await newPage.waitForLoadState('domcontentloaded')

await expect(newPage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')

await newPage.waitForTimeout(3000)




})