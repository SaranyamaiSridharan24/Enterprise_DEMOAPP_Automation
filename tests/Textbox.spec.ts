import {expect, test} from '@playwright/test';
import TextboxPage from '../pages/TextboxPage';

test("Textbox Test", async ({page}) => {

    const textboxPage = new TextboxPage(page);
    await textboxPage.navigateToURL();
    await textboxPage.clickElements();
    await textboxPage.clickTextbox();
    await textboxPage.fillingTextbox1("Saranya");
    await textboxPage.fillingTextbox2("playwright10@gmail.com");
    await textboxPage.fillingTextbox3("Bangalore");
    await textboxPage.fillingTextbox4("Madurai");
    await textboxPage.clickSubmit();

    //await expect(page.locator("//p[text()='Saranya']")).toHaveValue();



})
