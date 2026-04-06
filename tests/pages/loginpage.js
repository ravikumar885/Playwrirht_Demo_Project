exports.loginpage=class loginpage{

    constructor(page)
    {
        this.page=page;
        this.LoginLink="#login2"
        this.userNameInput="#loginusername"
        this.passInput="#loginpassword"
        this.userClickonlogin="//button[@onclick='logIn()']"

    }
      async gotoLoginpage()
      {
        await this.page.goto('https://www.demoblaze.com/index.html')
      }

      async Login(username,password)
      {
        await this.page.locator(this.LoginLink).click()
        await this.page.locator(this.userNameInput).fill(username)
        await this.page.locator(this.passInput).fill(password)
        await this.page.locator(this.userClickonlogin).click()
      }


}