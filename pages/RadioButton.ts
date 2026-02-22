import {expect, Page} from "@playwright/test";
export default class RadioButton

{
    private readonly elementsBtn = "Elements";
    private readonly radioLink = "//a[@href='/radio-button']";
    private readonly radioBtn1 = '#yesRadio';
    private readonly yesSuccessMsg = "//span[text()='Yes']";
    private readonly radioBtn2 = '#impressiveRadio';
    private readonly impressiveSuccessMsg = "//span[text()='Impressive']";
    private readonly radioBtn3 = '#noRadio';

    constructor (private page: Page)
    {

    }
    
    async navigateToRadioURL()
    {
        await this.page.goto("https://demoqa.com/");
    }
    
    async clickElements()
    {
        await this.page.getByRole('heading', {name: this.elementsBtn}).click();
    }

    async radioButtonLink()
    {
        await this.page.locator(this.radioLink).click();
    }

    async clickYes()
    {
        await this.page.locator(this.radioBtn1).click();
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.yesSuccessMsg)).toBeVisible();
    }

    async clickImpressive()
    {
        await this.page.locator(this.radioBtn2).click();
        await this.page.waitForTimeout(2000);
        await expect(this.page.locator(this.impressiveSuccessMsg)).toBeVisible();
    }

    async verifyNo()
    {
        await expect(this.page.locator(this.radioBtn3)).toBeDisabled();
    }
}