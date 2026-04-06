const{test,expect}=require('@playwright/test')

test('mucheckbox',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('#sunday').check()

    await expect(page.locator('#sunday')).toBeChecked()
    await expect(page.locator('#sunday').isChecked).toBeTruthy()


const a=[
   '#saturday',
   '#friday',
   '#thursday',

];

for(const select of a)
{
    await page.locator(select).check()
    await expect(page.locator(select).isChecked).toBeTruthy()
}


await page.waitForTimeout(3000)
})