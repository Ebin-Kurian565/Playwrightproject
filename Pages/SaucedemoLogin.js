import { SaucedemoBasepage } from "./SaucedemoBasePage";

// Create a Login page class that uses BasePage methods
export class SaucedemoLogin extends SaucedemoBasepage{

  constructor(page) {   
  // The page object comes from the SwagLogin test class  (obj creation) and is passed to the Base class constructor using super

    super(page);    // used to call BasePage constructor 

    this.usernametextbox = page.locator('[data-test="username"]');
    this.passwordtextbox = page.locator('[data-test="password"]');
    this.loginbutton = page.locator('[data-test="login-button"]');
  }

  async login(username, pswd) {
    await this.usernametextbox.fill(username);
    await this.passwordtextbox.fill(pswd);
    await this.loginbutton.click();
  }

}
