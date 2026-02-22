import {Page} from "@playwright/test";

export default class BookStoreRegPage 
{
    private readonly elementsBtn = 'Elements';
    private readonly bookStore = "//div[text()='Book Store Application']";
    private readonly loginBtn = "//span[text()='Login']";
    private readonly newUser = 'New User';
    private readonly firstName = '#firstname';
    private readonly lastName = '#lastname';
    private readonly userName = '#userName';
    private readonly password = '#password';
    private readonly regButton = 'Register';



    constructor(private page: Page)
    {

    }

    async navigateToURL()
    {
        await this.page.goto("/");
    }

    async clickElements()
    {
        await this.page.getByRole('heading', {name: this.elementsBtn}).click();
    }

    async bookStoreLink()
    {
        await this.page.locator(this.bookStore).click();
    }

    async clickLoginButton()
    {
        await this.page.locator(this.loginBtn).click();
    }
    
    async newUserRegistration()
    {
        await this.page.getByRole('button', {name: this.newUser}).click();
    }

    async fillFirstName(firstname: string)
    {
        await this.page.locator(this.firstName).fill(firstname);
    }

    async fillLastName(lastname: string)
    {
        await this.page.locator(this.lastName).fill(lastname);
    }
    
    async fillUserName(username: string)
    {
        await this.page.locator(this.userName).fill(username);
    }

    async fillPassword(pwd: string)
    {
        await this.page.locator(this.password).fill(pwd);
    }

    async clickRegister()
    {
        await this.page.getByRole('button', {name: this.regButton}).click();
    }
}