import {expect, Page} from "@playwright/test";

export default class LinksPage
{
    private readonly elementsBtn = "Elements";
    private readonly linksLocator = "//span[text()='Links']";
    private readonly homeLinkLocator = '#simpleLink';
    private readonly dynamicLinkLocator = '#dynamicLink'

    constructor (private page: Page)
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
    async linksSelect()
    {
        await this.page.locator(this.linksLocator).click();
    }
    
    async homeLink()
    {
        await this.page.locator(this.homeLinkLocator).click();
        await expect(this.page).toHaveTitle("demosite");
    }

    async dynamicLink()
    {
        await this.page.locator(this.dynamicLinkLocator).click();
        await expect(this.page).toHaveTitle("demosite");
    }
}
