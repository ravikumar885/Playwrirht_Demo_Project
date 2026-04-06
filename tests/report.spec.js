const{test,expect}=require('@playwright/test')

test('line',async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await expect(page).toHaveTitle('OrangeHRM')

})

test('line1',async({page})=>{

    await page.goto('https://www.demoblaze.com/index.html')

    await expect(page).toHaveTitle('STORE')

})

test('line2',async({page})=>{

    await page.goto('https://playwright.dev/docs/locators')

    await expect(page).toHaveTitle('Locators | Playwright')

})