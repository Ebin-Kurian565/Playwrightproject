export class KPLoginPage {     // export allows this class to be used in other test classes
  
  constructor(page) {  // Web elements are located and saved here
    this.usernameField = page.locator("#ulogin");   
    this.passwordField = page.locator("#upass");   
    this.loginButton = page.locator("#sub_logbtn");  
 }

  async setValues(username, password) { //parametername and 
    await this.usernameField.fill(username); 
    await this.passwordField.fill(password); 
  }

  
async loginClick() {
  await this.loginButton.click();
}

}
