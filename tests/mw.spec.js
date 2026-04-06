const{test,expect}=require('@playwright/test')

test('mw',async({page})=>{
await page.goto('https://openai.com/index/chatgpt/')

const [newPage]=await Promise.all([

page.context().waitForEvent(page),

page.locator("//a[@data-analytics='try_chatgpt']").click()

]);

await newPage.waitForLoadState('domcontentloaded')

await expect(newPage).toHaveTitle('ChatGPT')

await newPage.waitForTimeout(2000)


})