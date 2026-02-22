import {test} from '@playwright/test';
import CheckboxPage from '../pages/CheckboxPage';

test("Checkbox Test", async({page}) => {

        const checkboxPage = new CheckboxPage(page);
        await checkboxPage.navigateToCheckboxURL();
        await checkboxPage.clickElements();
        await checkboxPage.clickCheckbox();
        //await checkboxPage.clickTreeNode();
        await checkboxPage.clickHomeIcon();
        await checkboxPage.verifyStatus();

})