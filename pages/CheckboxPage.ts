import {expect, Page} from "@playwright/test";

export default class CheckboxPage
{
    private readonly elementsBtn = "Elements";
    private readonly checkbox = "//a[@href='/checkbox']";
    private readonly treenode = 'treenode';
    private readonly checkbox1 = "Select Desktop";
    private readonly checkbox2 = "Select Documents";
    private readonly checkbox3 =  "Select Downloads";
    private readonly homeicon = "Select Home";
    private readonly status = "#result";

    constructor(private page: Page)
    {

    }
    
    async navigateToCheckboxURL()
    {
        await this.page.goto("https://demoqa.com/");
    }
    
    async clickElements()
    {
        await this.page.getByRole('heading', {name: this.elementsBtn}).click();
    }

    async clickCheckbox()
    {
        await this.page.locator(this.checkbox).click();
    }

    async clickTreeNode()
    {
        await this.page.getByRole('treeitem', {name: this.treenode, includeHidden: true}).click();
    }
    async clickCheckbox1()
    {
        await this.page.getByLabel(this.checkbox1).click();
    }

    async clickCheckbox2()
    {
        await this.page.getByLabel(this.checkbox2).click();
    }

    async clickCheckbox3()
    {
        await this.page.getByLabel(this.checkbox3).click();
    }

    async clickHomeIcon()
    {
        await this.page.getByRole('checkbox', {name: this.homeicon}).click();
    }

    async verifyStatus()
    {
        await expect(this.page.locator(this.status)).toBeVisible({timeout:4000});
    }
}