exports.homepage=
class homepage
{

   constructor(page){
this.page=page;
this.productlist="//div[@id='tbodyid']//div//div//div//h4//a"
this.Addtocart="//a[normalize-space()='Add to cart']"
this.Incart="#cartur"


   }

   async AddProductTocart(productName)
   {
    await this.page.waitForSelector(this.productlist)
    const Prodctlist=await this.page.$$(this.productlist)
    
    for(const product of Prodctlist)
    {
        
        if(productName === await product.textContent())
        {
            await product.click()
            break;
        }
    }

    await this.page.on('dialog',async dialog=>{
if(dialog.message().includes('added'))
{
    await dialog.accept()
}

    })

    await this.page.locator(this.Addtocart).click()
   }

   async gotoCart()
   {
    await this.page.locator(this.Incart).click()
   }

}