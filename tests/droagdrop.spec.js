const {test,expect}=require('@playwright/test')

test('dragdrop',async({page})=>{


    await page.goto('https://demo.guru99.com/test/drag_drop.html')

const source=await page.locator("//a[normalize-space()='BANK']")

const targest=await page.locator("//ol[@id='bank']//li[@class='placeholder']")

/*await source.hover()
await page.mouse.down()

await targest.hover()
await page.mouse.up()
*/

source.dragTo(targest)

const source2=await page.locator("//section[@id='g-container-main']//li[4]//a[1]")

const target2=await page.locator("//ol[@id='amt7']//li[@class='placeholder']")

source2.dragTo(target2)


await page.waitForTimeout(5000)

})