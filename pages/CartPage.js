import { test, expect } from '@playwright/test';
exports.CartPage = class CartPage {
constructor(page){
    this.page = page;
    this.noOfProducts = "//tbody[@id='tbodyid']/tr/td[2]";
}

async checkProductInCart(productName){
    let foundProduct = false; 
    const noOfProducts = await this.page.locator(this.noOfProducts)
    console.log("số product là"+ await noOfProducts.count());
    const allProductItem = await noOfProducts.all();
    for (const item of allProductItem)
        if (productName= await item.textContent()){
            foundProduct = true;
            break;
        }   
    expect(await foundProduct).toBe(true); 
}
}