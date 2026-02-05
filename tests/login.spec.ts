import { test, expect } from '@playwright/test';

test.describe('Authentication and Dashboard functionality', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should show error when username is empty', async ({ page }) => {
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('username-error')).toHaveText('Username is required.');
  });

  test('should show error when password is empty', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('password-error')).toHaveText('Password is required.');
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await page.getByPlaceholder('Enter username').fill('admin');
    await page.getByPlaceholder('Enter password').fill('password123');
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('success-message')).toHaveText('You made it!');
  });

  test('should show dashboard elements after login', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('shoes-button')).toBeVisible();
    await expect(page.getByTestId('clothes-button')).toBeVisible();
    await expect(page.getByTestId('accessories-button')).toBeVisible();
    await expect(page.getByTestId('logout-button')).toBeVisible();
  });

  test('should show error on incorrect password', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('wrongpassword');
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('login-error')).toHaveText('Try again.');
  });

  test('should lock account after three failed attempts', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('wrong1');
    await page.getByTestId('login-button').click();

    await page.getByTestId('password-input').fill('wrong2');
    await page.getByTestId('login-button').click();

    await page.getByTestId('password-input').fill('wrong3');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('login-button')).toBeDisabled();
    await expect(page.getByTestId('locked-message')).toHaveText('Account locked.');
  });

  test('should show shoes section when clicking Shoes', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    await page.getByRole('button', { name: 'Shoes', exact: true }).click();
    await expect(page.getByTestId('category-message')).toHaveText('Welcome to Shoes section.');
  });

  test('should show clothes section when clicking Clothes', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    await page.getByRole('button', { name: 'Clothes', exact: true }).click();
    await expect(page.getByTestId('category-message')).toHaveText('Welcome to Clothes section.');
  });

  test('should show accessories section when clicking Accessories', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    await page.getByRole('button', { name: 'Accessories', exact: true }).click();
    await expect(page.getByTestId('category-message')).toHaveText('Welcome to Accessories section.');
  });

  test('should logout and show goodbye message', async ({ page }) => {
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    await page.getByTestId('logout-button').click();
    await expect(page.getByTestId('logout-message')).toHaveText('GoodBuy.');
    await expect(page.locator('.container h1')).toHaveText('Login');
  });

});