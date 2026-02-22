import {Page} from "@playwright/test";
export default class BookStoreLoginPage
{
    private readonly elementsBtn = 'Elements';
    private readonly bookStore = "Book Store Application";
    private readonly loginBtn = "//span[text()='Login']";
    private readonly userName = '#userName';
    private readonly password = '#password';
    private readonly login = 'Login';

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
        await this.page.getByText(this.bookStore).click();
    }

    async clickLoginButton()
    {
        await this.page.locator(this.loginBtn).click();
    }

        async fillUserName(username: string)
    {
        await this.page.locator(this.userName).fill(username);
    }

    async fillPassword(pwd: string)
    {
        await this.page.locator(this.password).fill(pwd);
    }

    async clickLogin()
    {
        await this.page.getByRole('button', {name: this.login}).click();
    }
}