import {test} from "@playwright/test";
import RadioButton from "../pages/RadioButton";

test("Radio Button Test", async({page}) => {

        const radioButton = new RadioButton(page);
        await radioButton.navigateToRadioURL();
        await radioButton.clickElements();
        await radioButton.radioButtonLink();
        await radioButton.clickYes();
        await radioButton.clickImpressive();
        await radioButton.verifyNo();
})