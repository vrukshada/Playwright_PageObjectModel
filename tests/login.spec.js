import { test, expect } from '@playwright/test';
import {LoginPage } from '../../page/login'
test('test', async ({ page }) => {
    

    const Login = new LoginPage(page)
    
    await Login.gotoLoginPage()
    await Login.login('admin','admin')

    // await page.goto('https://teztecch.com/teztecch_lms/helper/login-form');
    // await page.getByRole('textbox', { name: 'Username' }).click();
    // await page.getByRole('textbox', { name: 'Username' }).fill('admin');
    // await page.getByRole('textbox', { name: 'Password' }).click();
    // await page.getByRole('textbox', { name: 'Password' }).fill('admin');
    // await page.getByRole('button', { name: 'Sign In' }).click();
});