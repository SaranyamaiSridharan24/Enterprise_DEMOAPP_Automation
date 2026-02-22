import {test} from "@playwright/test";
import AlertsPage from "../pages/AlertsPage";

test("Alerts Test", async ({page}) => {
        const alertsPage = new AlertsPage(page);
        await alertsPage.navigateToURL();
        await alertsPage.clickElements();
        await alertsPage.clickAlertWindow();
        await alertsPage.clickAlertsLink();
        // await alertsPage.clickAlertBoxOne();
        // await alertsPage.clickAlertBoxTwo();
        // await alertsPage.clickAlertBoxThree();
        await alertsPage.clickAlertBoxFour();

})