const{test,expect}=require('@playwright/test')

test('selectdrop',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

  const titl=await page.title()

  console.log(titl)

  await expect(page).toHaveTitle('Automation Testing Practice')

  const country= await page.$$("//select[@id='country']");

  for(const select of country)
  {
    console.log(await select.textContent())
  }




})