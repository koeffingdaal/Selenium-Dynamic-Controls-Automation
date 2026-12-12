# Selenium Dynamic Controls Automation

## Project Overview

This project focuses on automating the Dynamic Controls functionality of [The Internet Herokuapp](https://the-internet.herokuapp.com/dynamic_controls) using JavaScript and Selenium WebDriver.

The purpose of this project is to practice web element interactions, explicit waits, and element state verification through automated testing.

## Technologies Used

- JavaScript
- Node.js
- Selenium WebDriver

## Test Scenarios

### Test 1: Remove the checkbox

**Test File:** `RemoveCheckBox.test.js`

- Test 1: Verify whether the checkbox is initially present
- Test 1: Click the Remove button
- Test 1: Use Explicit Wait
- Test 1: Verify the "It's gone!" message
- Test 1: Verify that the checkbox is no longer there

**Result:** PASSED

### Test 2: Enable the text field

**Test File:** `EnableTextField.test.js`

- Test 2: Open a fresh page
- Test 2: Verify that the input field is disabled
- Test 2: Click the Enable button
- Test 2: Use Explicit Wait
- Test 2: Type your own name
- Test 2: Verify the value of the input field
- Test 2: Verify the "It's enabled!" message

**Result:** PASSED

## Project Structure

```text
Selenium-Dynamic-Controls-Automation/
├── node_modules
├── Pages/
    ├── Base.js
    ├── EnableTextField.js
    ├── RemoveCheckBox.js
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

### Test 1: Remove the checkbox
![Remove Checkbox Test](screenshots/remove-checkbox-test.png)

### Test 2: Enable the text field
![Enable Text Field Test](screenshots/enable-textfield-test.png)

## Conclusion

Successfully automated two Dynamic Controls test scenarios using Selenium WebDriver and JavaScript, demonstrating checkbox removal, input field enabling, explicit waits, and element state verification.
