exports.HomePage = class HomePage{
 constructor (page){
    this.page=page;
    this.productList = "//div[@id='tbodyid']//h4[@class='card-title']";
    this.addToCart = "//a[normalize-space()='Add to cart']";
    this.cart = "//a[normalize-space()='Cart']";
 }

 async addProductToCart (productName){
    console.log("so product la 9");
    const productList = await this.page.locator(this.productList)
    console.log("số product là"+ await productList.count());
    const allProductItem = await productList.all();
    for (const item of allProductItem)
        if (productName= await item.textContent()){
            await item.click();
            break;
        }

    await this.page.locator(this.addToCart).click();    
    await this.page.on('dialog', async dialog=>{
        if (dialog.message().includes('added')){
            await dialog.accept();
        }
    })
 }
async gotoCart(){
    await this.page.locator(this.cart).click();
}

}