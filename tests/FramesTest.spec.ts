import {test} from "@playwright/test";
import FramesPage from "../pages/FramesPage";

test("Frames Test", async ({page}) => {

        const fPage = new FramesPage(page);
        await fPage.navigateToURL();
        await fPage.clickElements();
        await fPage.clickAlertWindow();
        await fPage.clickFrames();
})
