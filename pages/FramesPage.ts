import {Page} from "@playwright/test";

export default class FramesPage
{
    private readonly elementsBtn = "Elements";
    private readonly alertsFramesWindow = "Alerts, Frame & Windows";
    private readonly framesLink = "//a[@href='/frames']";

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

    async clickAlertWindow()
    {
        await this.page.getByText(this.alertsFramesWindow).click();
    }

    async clickFrames()
    {
        await this.page.locator(this.framesLink).click();
        const count = this.page.frames();
        console.log("Total number of frames : ", count.length);
        // const frame1 = this.page.frame({url: "https://demoqa.com/sample.html"});
        // const frame2 = this.page.frame({url: "https://demoqa.com/sample.html"});

    }

}