import { Base } from "./Base.js";
import { By, until } from "selenium-webdriver";
import assert from "node:assert/strict";

const TIMEOUT = 9000;

class RemoveCheckBox extends Base {
  constructor() {
    super();

    this.checkBoxLocator = By.css("#checkbox input");
    this.removeButtonLocator = By.css("#checkbox-example button");
    this.finalMessage = By.id("message");
    
  }

  // Step 1: Reusable Explicit Wait

  async waitForVisible(locator) {
    const element = await this.driver.wait(
      until.elementLocated(locator),
      TIMEOUT,
    );

    await this.driver.wait(until.elementIsVisible(element), TIMEOUT);

    return element;
  }

  // Step 2: Locate checkbox and verify it is present

  async isCheckBoxVisible() {
    this.checkBox = await this.waitForVisible(this.checkBoxLocator);

    assert.equal(
      await this.checkBox.isDisplayed(),
      true,
      "Checkbox should be visible initially",
    );
  }

  // Step 3: Locate and click Remove button

  async clickRemoveButton() {
    const removeButton = await this.waitForVisible(this.removeButtonLocator);

    await removeButton.click();
  }

  // Step 4: Wait until checkbox is removed

  async isCheckBoxRemove () {

    await this.driver.wait(
        until.stalenessOf(this.checkBox), TIMEOUT
    );
  }

  // Step 5: Verify success message

  async successMessage () {

    const message = await this.waitForVisible(this.finalMessage);

    assert.equal(await message.getText(), "It's gone!", "Success message should be It's gone!");
  }

  // Step 6: Verify checkbox no longer exists

  async verifyCheckBox () {

    const remainingCheckBox = await this.driver.findElements(this.checkBoxLocator);

    assert.equal(
        remainingCheckBox.length,
        0,
        "Checkbox should no longer exist on the page"
    );
  }
}

export { RemoveCheckBox };
