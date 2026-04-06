const{test,expect}=require('@playwright/test')

test('checkbox',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('#tuesday').check()

    await expect(page.locator('#tuesday')).toBeChecked()
    await expect(page.locator('#tuesday').isChecked).toBeTruthy()

    await page.waitForTimeout(3000)

    

const allcheckbox=[

'#sunday',
'#thursday',
'#friday'


];

for(const checkbox of allcheckbox)
{
    await page.locator(checkbox).check()
}

})