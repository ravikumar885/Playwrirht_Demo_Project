exports.addproduct =class addproduct{

    constructor(page)
    {
        this.page=page;
        this.Addproduct="//a[contains(text(),'Sony vaio i7')]";
        this.Addtocart="//a[contains(text(),'Add to cart')]";

    }

    async Addingproduct()
    {
        const add=await this.page.locator(this.Addproduct)
        await add.click()

    }

    async AddingtoCart()
    {
        
       await this.page.waitForSelector(this.Addtocart).click()
        
        console.log('Product added into cart succefully')
    }


}