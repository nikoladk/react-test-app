import { test, expect } from '@playwright/test';

test.describe('Authentication and Dashboard functionality', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should show error when username is empty', async ({ page }) => {
    await page.getByTestId('submit-btn').click();
    await expect(page.getByTestId('user-error')).toHaveText('Username is required.');
  });

  test('should show error when password is empty', async ({ page }) => {
    await page.locator('#user-name').fill('admin');
    await page.getByTestId('loginBtn').click();
    await expect(page.getByTestId('pwd-error')).toHaveText('Password required');
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('admin');
    await page.getByPlaceholder('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByTestId('welcome-msg')).toHaveText('You made it!');
  });

  test('should show dashboard elements after login', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('shoe-btn')).toBeVisible();
    await expect(page.getByTestId('clothing-btn')).toBeVisible();
    await expect(page.getByTestId('accessory-btn')).toBeVisible();
    await expect(page.getByTestId('signout-btn')).toBeVisible();
  });

  test('should show error on incorrect password', async ({ page }) => {
    await page.locator('.username-field').fill('admin');
    await page.locator('.password-field').fill('wrongpassword');
    await page.locator('//button[text()="Submit"]').click();
    await expect(page.getByTestId('error-msg')).toHaveText('Try again.');
  });

  test('should lock account after three failed attempts', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('wrong1');
    await page.getByTestId('login-button').click();

    await page.getByTestId('password-input').fill('wrong2');
    await page.getByTestId('login-button').click();

    await page.getByTestId('password-input').fill('wrong3');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('login-btn')).toBeDisabled();
    await expect(page.getByTestId('account-locked')).toHaveText('Account locked.');
  });

  test('should show shoes section when clicking Shoes', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    await page.getByRole('button', { name: 'shoes', exact: true }).click();
    await expect(page.getByTestId('section-msg')).toHaveText('Welcome to Shoes section.');
  });

  test('should show clothes section when clicking Clothes', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    await page.locator('.category-buttons button:nth-child(1)').click();
    await expect(page.getByTestId('category-message')).toHaveText('Welcome to Clothes section');
  });

  test('should show accessories section when clicking Accessories', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    await page.getByText('Accessory').click();
    await expect(page.locator('div.section-content')).toHaveText('Welcome to Accessories section.');
  });

  test('should logout and show goodbye message', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    await page.getByRole('button', { name: 'Log Out' }).click();
    await expect(page.getByTestId('goodbye-msg')).toHaveText('GoodBuy.');
    await expect(page.locator('.login-container h1')).toHaveText('Login');
  });

});
