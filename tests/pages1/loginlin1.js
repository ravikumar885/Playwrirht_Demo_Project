exports.lagnin1=class login1
{

constructor(page)
{
    this.page = page;
    this.Clickonlogin = '#login2';
    this.Enterusename = '#loginusername';
    this.Enterpassword = '#loginpassword';
    this.Clickonbutton = "//button[contains(text(),'Log in')]";

}

async gotologinpage()
{
    await this.page.goto('https://www.demoblaze.com/')
}

async Lginprocess(username,passwaord)
{
    await this.page.locator(this.Clickonlogin).click()
    await this.page.locator(this.Enterusename).fill(username)
    await this.page.locator(this.Enterpassword).fill(passwaord)
    await this.page.locator(this.Clickonbutton).click()
}

}