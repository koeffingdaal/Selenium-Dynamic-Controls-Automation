# Selenium Dynamic Controls Automation

## Project Overview

This project focuses on automating the Dynamic Controls functionality of [The Internet Herokuapp](https://the-internet.herokuapp.com/dynamic_controls) using JavaScript and Selenium WebDriver.

The purpose of this project is to practice web element interactions, explicit waits, and element state verification through automated testing.

## Technologies Used

- JavaScript
- Node.js
- Selenium WebDriver
- Mocha Test Framework

## Test Scenarios

### Test 1: Remove Checkbox

**Test File:** `RemoveCheckBox.test.js`

- Verify that the checkbox is initially present.
- Click the Remove button.
- Wait for the checkbox to be removed.
- Verify the success message "It's gone!".
- Confirm that the checkbox is no longer displayed.

**Result:** PASSED

### Test 2: Enable Text Field

**Test File:** `EnableTextField.test.js`

- Verify that the input field is initially disabled.
- Click the Enable button.
- Wait for the input field to become enabled.
- Verify that the input field is enabled successfully.

**Result:** PASSED

## Project Structure

```text
Selenium-Dynamic-Controls/
│
├── Pages/
├── Test/
│   ├── RemoveCheckBox.test.js
│   └── EnableTextField.test.js
│
├── screenshots/
│   ├── remove-checkbox-test.png
│   └── enable-textfield-test.png
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Test Execution Results

Both automated test cases were executed successfully with zero failures.

### Test 1: Remove Checkbox
![Remove Checkbox Test](screenshots/remove-checkbox-test.png)

### Test 2: Enable Text Field
![Enable Text Field Test](screenshots/enable-textfield-test.png)

## Conclusion

Successfully automated two Dynamic Controls test scenarios using Selenium WebDriver and JavaScript, demonstrating checkbox removal, input field enabling, explicit waits, and element state verification.
