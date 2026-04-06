exports.Cartpage=class Cartpage{
constructor(page){
this.page=page;
this.noOfproduct='//tbody[@id="tbodyid"]//tr//td[2]'

}

async CheckproductIncart(productName){

    const productIncart=await this.page.$$(this.noOfproduct)
    for(const product of productIncart)
    {
        console.log(await product.textContent())
        if(productName===await product.textContent())
        {
            return true;
            break;
        }
    }

}

}