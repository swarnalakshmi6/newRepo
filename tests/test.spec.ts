import {test, expect} from '@playwright/test';

test('Login validation', async({page})=>{

    //test code 

    await page.goto("https://automationexercise.com/login");
    await page.locator("//input[@data-qa='login-email']").fill("swarnalakshmi062000@gmail.com");
    await page.locator("//input[@data-qa='login-password']").fill("Swarna6@");
    await page.locator("//button[@data-qa='login-button']").click();

});