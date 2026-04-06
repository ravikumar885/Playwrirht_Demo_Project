const{test,expect}=require ('@playwright/test')

test('innserframe',async( {page} )=>{

await page.goto('https://ui.vision/demo/webtest/frames/')

const frame3=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})

await frame3.fill("//input[@name='mytext3']",'Hello Bachha')


const child=frame3.childFrames()

await child[0].locator("//div[@id='i6']//div[@class='AB7Lab Id5V1']").check()

await page.waitForTimeout(3000)

})