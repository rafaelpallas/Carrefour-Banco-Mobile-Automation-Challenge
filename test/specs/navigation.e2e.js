/*

import NavigationPage from '../pageobjects/navigation.page.js';
import LoginPage from '../pageobjects/login.page.js';
import FormsPage from '../pageobjects/forms.page.js'; 

describe('Navigation Functionality Tests', () => {

    before(async () => {
      
        await LoginPage.login('rafael.pallass@gmail.com', 'mypassword');
        const successPopupTitle = await $('id=android:id/alertTitle');
        const okButton = await $('id=android:id/button1');
        try {
            await successPopupTitle.waitForDisplayed({ timeout: 10000, message: 'Success popup title not displayed!' });
            await okButton.click();
            await successPopupTitle.waitForDisplayed({ reverse: true, timeout: 5000, message: 'Success popup did not disappear!' });
        } catch (error) {
            console.warn('Login success popup did not appear or could not be closed within timeout. Proceeding with navigation tests.', error.message);
        }
    });

    it('should navigate to Home screen correctly', async () => {
        await NavigationPage.navigateToHome();
        await expect($('~Home')).toHaveAttribute('selected', 'true', { timeout: 5000, message: 'Home button not selected' });
        console.log('Successfully navigated to Home screen.');
    });

    it('should navigate to Webview screen correctly', async () => {
        await NavigationPage.navigateToWebview();
        await expect($('~WebView')).toHaveAttribute('selected', 'true', { timeout: 5000, message: 'Webview button not selected' });
        console.log('Successfully navigated to Webview screen.');
    });

    it('should navigate to Forms screen correctly', async () => {
        // Reutilizando o método de FormsPage para ir para Forms
        // Assim, cada Page Object é responsável por sua navegação interna.
        await NavigationPage.formsNavButton.click(); // Clica no botão Forms na barra inferior
        await FormsPage.textInput.waitForDisplayed({ timeout: 10000, timeoutMsg: 'Form text input not displayed after navigation to Forms!' });
        await expect($('~Forms')).toHaveAttribute('selected', 'true', { timeout: 5000, message: 'Forms button not selected' });
        console.log('Successfully navigated to Forms screen.');
    });

    it('should navigate to Swipe screen correctly', async () => {
        await NavigationPage.navigateToSwipe();
        await expect($('~Swipe')).toHaveAttribute('selected', 'true', { timeout: 5000, message: 'Swipe button not selected' });
        console.log('Successfully navigated to Swipe screen.');
    });

    it('should navigate to Drag screen correctly', async () => {
        await NavigationPage.navigateToDrag();
        await expect($('~Drag')).toHaveAttribute('selected', 'true', { timeout: 5000, message: 'Drag button not selected' });
        console.log('Successfully navigated to Drag screen.');
    });

});

*/