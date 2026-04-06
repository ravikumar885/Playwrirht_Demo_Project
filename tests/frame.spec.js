const{test, expect}=require('@playwright/test')

test('frame',async({page})=>{
await page.goto('https://ui.vision/demo/webtest/frames/')


const allframe=await page.frames()

console.log('number of grames',allframe.length)

/*const frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})

await frame1.fill("[name='mytext1']",'Hello')
*/

const input=page.frameLocator("//frame[@src='frame_1.html']").locator("[name='mytext1']")
input.fill('Hello')
const frame2=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_2.html'})

await frame2.fill("//input[@name='mytext2']",'Hello world')



await page.waitForTimeout(3000)

})