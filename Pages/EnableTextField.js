import { Base } from "./Base.js";
import { By, until } from "selenium-webdriver";
import assert from "node:assert/strict";

const TIMEOUT = 9000;

class EnableTextField extends Base {
  constructor() {
    super();

    this.inputFieldLocator = By.css("#input-example input[type='text']");
    this.enableButtonLocator = By.css("#input-example button");
    this.messageLocator = By.css("#input-example #message");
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

  // Step 2: Locate input field

  async isInputFieldEnable() {
    const inputField = await this.driver.wait(
      until.elementLocated(this.inputFieldLocator),
      TIMEOUT,
    );

    // Verify input field is initially disabled
    assert.equal(
      await inputField.isEnabled(),
      false,
      "Input field should be disabled initially",
    );
  }

  // Step 3: Click Enable button
  async enableButton() {
    const enableButton = await this.waitForVisible(this.enableButtonLocator);
    await enableButton.click();
  }

  // Step 4: Wait until input field becomes enabled
  async waitForInputEnable() {
    const inputField = await this.driver.findElement(this.inputFieldLocator);
    await this.driver.wait(until.elementIsEnabled(inputField), TIMEOUT);
  }

    // Step 5: Type name and remember it
  async inputName(name) {
    const inputField = await this.waitForVisible(this.inputFieldLocator);
    await inputField.sendKeys(name);
    this.enteredName = name;
  }

  // Step 6: Extract value and compare
  async verifyEnterName() {
    const inputField = await this.waitForVisible(this.inputFieldLocator);
    const actualName = await inputField.getAttribute("value");

    assert.equal(actualName, this.enteredName, "Entered name should match typed name");
  }

  // Step 7: Verify success message

  async verifySuccessMessage() {
    const message = await this.waitForVisible(this.messageLocator);

    assert.equal(
      await message.getText(),
      "It's enabled!",
      "Success message should be It's enabled!",
    );
  }
}

export {EnableTextField};
