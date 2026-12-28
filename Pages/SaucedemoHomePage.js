import { SaucedemoBasepage } from "./SaucedemoBasePage";
import { expect } from '@playwright/test';

export class SaucedemoHomePage extends SaucedemoBasepage {

    constructor(page) {
        super(page); // used to call BasePage constructor and methods
        this.swaglabtext = page.locator(".app_logo");
        this.cartbutton = page.locator("//button[@id='add-to-cart-sauce-labs-backpack']");
    }

    async textVisibility() {
        await expect(this.swaglabtext).toBeVisible();
       // await this.waitForElementVisible(this.swaglabtext);
       
    }

    async buttonVisibility() {
        await expect(this.cartbutton).toBeVisible();
        //await this.waitForElementVisible(this.cartbutton);
    }


    async addtocart(){
        await this.cartbutton.click();
    }
}
