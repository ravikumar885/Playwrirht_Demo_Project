const { test, expect } = require('@playwright/test')

test('Alert Practice', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/')

  page.on('dialog', async (dialog) => {

    console.log(dialog.message()) // useful for debugging

    await expect(dialog.type()).toBe('alert')

    await dialog.accept()
  })

  await page.locator("//button[@onclick='myFunctionAlert()']").click()

})