const{test,expect,chromium}=require("@playwright/test")

test('windowhandles',async()=>{

    const browser=await chromium.launch()

const constext=await browser.newContext()

const page1=constext.newPage()
const page2=constext.newPage()

const allpages=constext.pages()

await console.log('Total number of oages',allpages.length)



})

test('multiplewindow',async()=>{
const browser=chromium.launch()
const context=await browser.newContext()
const page1=context.newPage()

await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await expect(page1).toHaveTitle('OrangeHRM')

const promises=context.waitForEvent('page')



const newpage=await promises



})