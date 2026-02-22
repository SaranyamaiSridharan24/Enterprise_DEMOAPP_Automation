import {test} from "@playwright/test";
import BookStorePage from "../pages/BookStorePage";

test("Book Store Test", async ({page}) => {

        const bookPage = new BookStorePage(page);
        await bookPage.navigateToURL();
        await bookPage.clickElements();
        await bookPage.bookStoreLink();
        await bookPage.clickBookStore();
        await bookPage.clickBookOne();
        await bookPage.backButton();
})