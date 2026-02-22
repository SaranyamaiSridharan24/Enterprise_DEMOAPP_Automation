import {test} from "@playwright/test";
import BookStoreLoginPage from "../pages/BookStoreLoginPage";
import { log } from "node:console";

test("Book Store Login Test", async ({page}) => {

        const loginPage = new BookStoreLoginPage(page);
        await loginPage.navigateToURL();
        await loginPage.clickElements();
        await loginPage.bookStoreLink();
        await loginPage.clickLoginButton();
        await loginPage.fillUserName("playwright20");
        await loginPage.fillPassword("February@2026");
        await loginPage.clickLogin();
        
})