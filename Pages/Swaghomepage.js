export class Swaghomepage {     // export allows this class to be used in other test classes
  constructor(page) {  // Web elements are located and saved here
        this.swaglabtext = page.locator(".app_logo");
        this.cartbutton = page.locator("//button[@id='add-to-cart-sauce-labs-backpack']");
    }

     async getText() {
        return await this.swaglabtext.innerText();
    }
     
    async addtocart(){
        await this.cartbutton.click();
    }
}

