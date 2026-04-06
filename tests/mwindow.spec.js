const{test,expect,chromium}=require('@playwright/test')


test('mwindowhandles',async()=>{

const browser=await chromium.launch()
const context=await browser.newContext()

const page1=await context.newPage()
const page2=await context.newPage()

const allpages=context.pages()

console.log(allpages.length)

await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

await expect(page1).toHaveTitle('OrangeHRM')

await page2.goto('https://testautomationpractice.blogspot.com/')

await expect(page2).toHaveTitle('Automation Testing Practice')

})

test('mwindowhandles/handles',async()=>{

const browser=await chromium.launch()
const context=await browser.newContext()

const page1=await context.newPage()


const allpages=context.pages()

console.log(allpages.length)

await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

await expect(page1).toHaveTitle('OrangeHRM')

const promise=context.waitForEvent('page')

await page1.locator("//a[contains(text(),'OrangeHRM, Inc')]").click()

//const newpage=await promise()

await newpage.waitLoadState()

await expect(newpage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')

await page1.waitForTimeout(2000)



})

test.only('Handle new tab in Playwright - OrangeHRM', async ({ page }) => {

  // 1. Open OrangeHRM login page
  await page.goto('https://opensource-demo.orangehrmlive.com/');

  // 2. Click on "OrangeHRM, Inc" link which opens in new tab
  const [newPage] = await Promise.all([
    page.context().waitForEvent('page'),
    page.locator("//a[contains(text(),'OrangeHRM, Inc')]").click()
  ]);

  // 3. Wait for new tab to load
  await newPage.waitForLoadState('domcontentloaded');

  // 4. Validate title of new tab
  await expect(newPage).toHaveTitle(
    'Human Resources Management Software | HRMS | OrangeHRM'
  );

});