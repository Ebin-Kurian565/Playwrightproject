import{test as base,expect} from '@playwright/test';
import { SaucedemoLogin } from '../Pages/SaucedemoLogin.js';
import { Swaghomepage } from '../Pages/Swaghomepage.js';

export const test=base.extend({  //base test is extended by adding fixtures for login and home page objects, and sh

//fixture for login page object
  login:async({page},use)=>
  {
    const log=new SaucedemoLogin(page);;
    await use(log);
  },

  //fixture for home page object
  homePage: async ({ page }, use) => {
    const home=new Swaghomepage(page);;
    await use(home);

  },

})
export { expect };
