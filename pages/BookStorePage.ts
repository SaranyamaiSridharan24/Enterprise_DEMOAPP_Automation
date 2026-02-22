import {expect, Page} from "@playwright/test";

export default class BookStorePage 
{
    private readonly elementsBtn = 'Elements';
    private readonly bookStoreApp = "Book Store Application";
    private readonly bookStore = "//span[text()='Book Store']";
    private readonly booklink1 = "//a[@href='/books?search=9781449331818']";
    private readonly backBtn = "Back To Book Store";
    private readonly searchbox = '#searchBox';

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
        await this.page.getByText(this.bookStoreApp).click();
    }

    async clickBookStore()
    {
        await this.page.locator(this.bookStore).click();
    }

    async clickBookOne()
    {
        await this.page.locator(this.booklink1).click();
    }

    async backButton()
    {
        await this.page.getByRole('button', {name: this.backBtn}).click();
        await expect(this.page.locator(this.searchbox)).toBeVisible();

    }

}