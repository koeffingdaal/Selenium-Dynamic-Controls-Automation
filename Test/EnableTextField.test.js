import { test } from "node:test";
import { EnableTextField } from "../Pages/EnableTextField.js";

const url = "https://the-internet.herokuapp.com/dynamic_controls";

test("Test 2: Enable Text Field", async () => {
    const result = new EnableTextField();
    const myName = "Wasi";

    try {
        await result.navigateTo(url);
        await result.isInputFieldEnable();
        await result.enableButton();
        await result.waitForInputEnable();
        await result.inputName("Wasi");
        await result.verifyEnterName();   
        await result.verifySuccessMessage();

        console.log("Test 2 Passed: Input field enabled successfully!");
    } finally {
        await result.quitBrowser();
    }
});