import { RemoveCheckBox } from "../Pages/RemoveCheckBox.js";
import { test } from "node:test";


const url = "https://the-internet.herokuapp.com/dynamic_controls";

test("1. Remove Check Box", async() => {
    
    let result;
    
    try {
        result = new RemoveCheckBox();

        await result.navigateTo(url);
        await result.isCheckBoxVisible();
        await result.clickRemoveButton();
        await result.isCheckBoxRemove();
        await result.successMessage();
        await result.verifyCheckBox();

        console.log("Test 1 Passed: Checkbox removed successfully!");

    }
    
    finally{
        await result.quitBrowser();
    }

})
