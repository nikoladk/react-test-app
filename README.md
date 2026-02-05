# React Test App - Locator Debugging Exercise

A simple React application with a mocked login flow designed for practicing test automation debugging.

## Application Features

### Login Page
- Username and password input fields
- Validation for required fields
- Hardcoded credentials: `admin` / `password123`
- Account locks after 3 failed attempts

### Dashboard (after successful login)
- Success message: "You made it!"
- Category buttons: Shoes, Clothes, Accessories
- Each category shows a welcome message
- Logout button

### Logout
- Shows "GoodBuy." message
- Returns to login screen
- Resets all state

## Getting Started

### Install dependencies
```bash
npm install
npx playwright install
```

### Run the application
```bash
npm start
```

### Run the tests
```bash
npm run test:e2e
```

## Exercise Instructions

**All 10 integration tests are designed to FAIL due to incorrect or fragile locators.**

The application logic is correct. Your task is to:

1. Run the tests and observe the failures
2. Identify the locator issues in each test
3. Fix the locators to make all tests pass

### Common locator issues to look for:
- Wrong `data-testid` values
- Typos in selector strings
- Incorrect CSS selectors
- Wrong text matchers
- Case sensitivity issues
- Missing or extra characters
- Overly generic selectors

## Correct Locators Reference (for verification)

| Element | Correct data-testid |
|---------|---------------------|
| Username input | `username-input` |
| Password input | `password-input` |
| Login button | `login-button` |
| Username error | `username-error` |
| Password error | `password-error` |
| Login error | `login-error` |
| Locked message | `locked-message` |
| Success message | `success-message` |
| Shoes button | `shoes-button` |
| Clothes button | `clothes-button` |
| Accessories button | `accessories-button` |
| Category message | `category-message` |
| Logout button | `logout-button` |
| Logout message | `logout-message` |
