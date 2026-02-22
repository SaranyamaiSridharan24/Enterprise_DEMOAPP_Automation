import {Page} from '@playwright/test'

export default class TextboxPage
{
    private readonly elementsBtn = "Elements";
    private readonly textboxBtn = "//a[@href='/text-box']";
    private readonly fullName = "#userName";
    private readonly email = "#userEmail";
    private readonly currentAddress = "#currentAddress";
    private readonly permanentAddress = "#permanentAddress";
    private readonly submitBtn = "Submit";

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

    async clickTextbox()
    {
        await this.page.locator(this.textboxBtn).click();
    }

    async fillingTextbox1(username: string)
    {
        await this.page.locator(this.fullName).fill(username);
    }

    async fillingTextbox2(emailid: string)
    {
        await this.page.locator(this.email).fill(emailid);
    }

    async fillingTextbox3(currentadd: string)
    {
         await this.page.locator(this.currentAddress).fill(currentadd);
    }
    async fillingTextbox4(padd: string)
    {
         await this.page.locator(this.permanentAddress).fill(padd);
    }
    async clickSubmit()
    {
        await this.page.getByRole('button', {name: this.submitBtn}).click()
        .catch((error) => {
        console.error(`Error clicking login button: ${error}`);
        throw error;
    });
    }

}
