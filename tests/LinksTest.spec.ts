import {chromium, test, Browser, BrowserContext, Page} from "@playwright/test";
import LinksPage from "../pages/LinksPage";
import { link } from "node:fs";

test("Links Test", async ({browser}) => {

       // const browser: Browser = chromium.launch({headless: false, channel: 'chrome'});
        const context = await browser.newContext();
        const page1 = await context.newPage();
        const page2 = await context.newPage();
        
        const linkPage = new LinksPage(page1);
        const linkPage2 = new LinksPage(page2);
        await linkPage.navigateToURL();
        await linkPage.clickElements();
        await linkPage.linksSelect();
        await linkPage.homeLink();
    
        
        await linkPage2.navigateToURL();
        await linkPage2.clickElements();
        await linkPage2.linksSelect();
        await linkPage2.dynamicLink();
     
   

})