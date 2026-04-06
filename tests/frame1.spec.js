const{test,expect}=require('@playwright/test')

test('frames',async({ page })=>{
await page.goto('https://ui.vision/demo/webtest/frames/')

const allframes=await page.frames()

console.log(allframes.length)

const frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})

await frame1.fill("//input[@name='mytext1']",'Hello word')

const frame2=await page.frame({url:'https://ui.vision0/demo/webtest/frames/frame_2.html'})

await frame2.fill("//input[@name='mytext2']",'Duniya')

const inputbox=await page.frameLocator("//frame[@src='frame_3.html']").locator("//input[@name='mytext3']")

inputbox.fill('Mujhe')

await page.waitForTimeout(3000)




})