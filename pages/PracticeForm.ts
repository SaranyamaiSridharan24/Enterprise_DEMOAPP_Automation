import {expect, Page} from "@playwright/test"
import { privateDecrypt } from "node:crypto"

export default class AlertsPage
{   
        private readonly elementsBtn = 'Elements';
        private readonly formLink = "//div[text()='Forms']";
        private readonly practiceFormLink = "//span[text()='Practice Form']";
        private readonly firstName = "#firstName";
        private readonly lastName = "#lastName";
        private readonly gender = "Female";
        private readonly mobileNo = "Mobile Number";
        private readonly submitBtn = "Submit";
        private readonly successMsg = "//div[text()='Thanks for submitting the form']";
        private readonly closeBtn = "Close";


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

        async clickFormsLink()
        {
            await this.page.locator(this.formLink).click();
        }

        async clickPracticeFormsLink()
        {
            await this.page.locator(this.practiceFormLink).click();
        }

        async fillFirstName(fName: string) 
        {
            await this.page.locator(this.firstName).fill(fName);
        }

        async fillLastName(lName: string) 
        {
            await this.page.locator(this.lastName).fill(lName);
        }

        async fillGender(gen: string) 
        {
            await this.page.getByLabel(this.gender).click();
        }

        async fillMNumber(mNumber: string) 
        {
            await this.page.getByPlaceholder(this.mobileNo).fill(mNumber);
        }

        async clickSubmit()
        {
            await this.page.getByRole('button', {name: "this.submitBtn"}).click();
            await expect(this.page.locator(this.successMsg)).toBeVisible();
            await this.page.getByRole('button', {name: this.closeBtn}).click();
        }

}