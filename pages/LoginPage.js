exports.LoginPage =  class LoginPage{
    constructor (page){
        this.page = page;
        this.loginLink = 'Log in';
        this.usernameInput = '#loginusername';
        this.passwordInput = '#loginpassword';
        this.loginButton = 'Log in'
    }

    async gotoLoginPage(){
        await this.page.goto('https://demoblaze.com/index.html');
    }

    async login(username, password){
        await this.page.getByRole('link', { name: this.loginLink}).click();
        await this.page.locator(this.usernameInput).click();
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).click();
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.getByRole('button', { name: this.loginButton}).click();
    }
}