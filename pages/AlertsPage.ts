import {expect, Page} from "@playwright/test"
import { privateDecrypt } from "node:crypto"

export default class AlertsPage
{   
        private readonly elementsBtn = 'Elements';
        private readonly alertsFramesWindow = "Alerts, Frame & Windows";
        private readonly alertsLink = "//span[text()='Alerts']";
        private readonly alertBoxOne = "#alertButton";
        private readonly alertBoxTwo = "#timerAlertButton";
        private readonly alertBoxThree = "#confirmButton";
        private readonly alertBoxFour = "#promtButton";
        private readonly confirmSuccessMsg = "You selected Ok";
        private readonly cancelMsg = "You selected Cancel";
        private readonly promptSuccessMsg = "#promptResult";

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

        async clickAlertsLink()
        {
            await this.page.locator(this.alertsLink).click();
        }

        async clickAlertBoxOne()
        {
            
            this.page.on('dialog', (dialog1) => {
                console.log("Dialogue Type is: ", dialog1.type());
                console.log("Dialogue Text: ", dialog1.message());
                dialog1.accept();
            });
            await this.page.locator(this.alertBoxOne).click();
            //await this.page.waitForTimeout(3000);
        }

         async clickAlertBoxTwo()
        {
            await this.page.locator(this.alertBoxTwo).click({delay: 5000});
            this.page.on('dialog', (dialog2) => {
                console.log("Dialogue Type is: ", dialog2.type());
                console.log("Dialogue Text: ", dialog2.message());
                dialog2.accept();
            });
            //await this.page.locator(this.alertBoxTwo).click({delay: 5000});
            //await this.page.waitForTimeout(6000);
        }

        async clickAlertBoxThree()
        {
            
            this.page.on('dialog', (dialog3) => {
                console.log("Dialogue Type is: ", dialog3.type());
                console.log("Dialogue Text: ", dialog3.message());
                //dialog3.accept();
                dialog3.dismiss();
            });
            await this.page.locator(this.alertBoxThree).click();
            // await expect(this.page.getByText(this.confirmSuccessMsg)).toHaveText("You selected Ok");
            await expect(this.page.getByText(this.cancelMsg)).toHaveText("You selected Cancel");
           
            //await this.page.waitForTimeout(3000);
        }

        async clickAlertBoxFour()
        {
            
            this.page.on('dialog', (dialog4) => {
                console.log("Dialogue Type is: ", dialog4.type());
                console.log("Dialogue Text: ", dialog4.message());
                dialog4.accept("Playwright");
            });
            await this.page.locator(this.alertBoxFour).click();
            //await this.page.waitForTimeout(3000);
            const text: string = await this.page.locator(this.promptSuccessMsg).innerText();
            console.log("The output is : ", text);
            await expect(this.page.locator(this.promptSuccessMsg)).toHaveText(text);
        }

}