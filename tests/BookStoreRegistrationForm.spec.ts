import {test} from "@playwright/test";
import BookStoreRegPage from "../pages/BookStoreRegPage";

test("Book Store Registration Test", async ({page}) => {

        const regPage = new BookStoreRegPage(page);
        await regPage.navigateToURL();
        await regPage.clickElements();
        await regPage.bookStoreLink();
        await regPage.clickLoginButton();
        await regPage.newUserRegistration();
        await regPage.fillFirstName("Playwright");
        await regPage.fillLastName("Test");
        await regPage.fillUserName("playwright20");
        await regPage.fillPassword("February@2026");
        await regPage.clickRegister();

})



