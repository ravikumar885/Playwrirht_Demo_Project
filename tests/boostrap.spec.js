const {test,expect}=require('@playwright/test')

test('boostrap',async({page})=>{

    await page.goto('https://www.jquery-az.com/boots/demo.php?ex=63.0_2')

const tit=await page.title()
await expect(page).toHaveTitle('10 Demos of Bootstrap Multiselect Dropdown by using jQuery')
console.log(tit)

})