const{test,chromium,expect}=require('@playwright/test')

test('frames handling',async({page})=>{
await page.goto('https://ui.vision/demo/webtest/frames/')

const allframes=await page.frames()

console.log(allframes.length)
const frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
await frame1.fill("//input[@name='mytext1']",'Hello World')

const frame2=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_2.html'})
await frame2.fill("//input[@name='mytext2']",'Hello India')

const frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})

await frame3.fill("//input[@name='mytext3']",'Hello Universe')
const googleform=await page.frameLocator("iframe")
await googleform.locator("//div[@id='i6']//div[@class='AB7Lab Id5V1']").click()
await page.waitForTimeout(3000)

})