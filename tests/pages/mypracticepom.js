exports.mypracticepom=

class mypracticepom
{
constructor(page)
{
    this.page=page;
   // this.login="#login2"
    this.username="//input[@name='username']"
    this.password="//input[@name='password']"
    this.button="//button[@type='submit']"
    this.loguser="//p[contains(text(),'manda user')]"
    this.logoubutton="//a[contains(text(),'Logout')]"
}

async gotologinurl()
{
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
}

async loginprocess(user,pwd)
{
    //await this.page.locator(this.login).click()
    await this.page.locator(this.username).fill(user)
    await this.page.locator(this.password).fill(pwd)
    await this.page.locator(this.button).click()
    
}

async logoutprocess()
{
   await this.page.locator(this.loguser).click()
   await this.page.locator(this.logoubutton).click()
}
}