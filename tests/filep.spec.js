const{test,chromium,expect}=require('@playwright/test')

test('file upload',async({page})=>{
await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
await page.waitForSelector('#filesToUpload')
await page.locator('#filesToUpload').click()
await page.locator('@filesToUpload').setInputFiles('Downloads\\RAVIKUMAR RATHOD.pdf')
await page.waitForTimeout(5000)
})