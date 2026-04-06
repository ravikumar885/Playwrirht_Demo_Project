const{test,expect}=require('@playwright/test')

test('fileupload',async({page})=>{
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
    await page.waitForSelector("//input[@name='filesToUpload']")
    await page.locator("//input[@name='filesToUpload']").click()
    await page.locator("//input[@name='filesToUpload']").setInputFiles('C:/Work place/playwrightautomation/tests/fileupload/file1.pdf')

    await page.waitForTimeout(3000)
})