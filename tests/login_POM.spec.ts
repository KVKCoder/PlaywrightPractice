import {test} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test ('loginPOM test', async({page}) => {

    const loginPOM = new LoginPage(page);
await loginPOM.gotoLoginPage();
await loginPOM.login('standard_user', 'secret_sauce');
await loginPOM.verifyLogin();

})