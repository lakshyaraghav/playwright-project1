import test from "@playwright/test";
import { LoginPage } from "../pages/loginPage";

test("Login",async ({page})=>{

    const loginPage= new LoginPage(page);
    await page.pause()
    await loginPage.gotoLoginPage()
    await loginPage.login('standard_user','secret_sauce')
    
});