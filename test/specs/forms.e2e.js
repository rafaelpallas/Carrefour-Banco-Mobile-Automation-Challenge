

import FormsPage from '../pageobjects/forms.page.js';
import LoginPage from '../pageobjects/login.page.js'; 

describe('Forms Functionality Tests', () => {

    // Antes de todos os testes deste bloco, fazz o login e navegue para Forms.
    before(async () => {
        await LoginPage.login('rafael.pallass@gmail.com', 'mypassword');
        const successPopupTitle = await $('id=android:id/alertTitle');
        const okButton = await $('id=android:id/button1');
        
        // Espera pelo popup de sucesso do login e o fecha para continuar a navegação.
        // Adiciona um try-catch para lidar com o popup, caso ele não apareça inesperadamente
        try {
            await successPopupTitle.waitForDisplayed({ timeout: 10000, message: 'Success popup title not displayed!' });
            console.log('Login success popup detected. Closing it.');
            await okButton.click();
            await successPopupTitle.waitForDisplayed({ reverse: true, timeout: 5000, message: 'Success popup did not disappear!' });
            console.log('Login success popup closed.');
        } catch (error) {
            console.warn('Login success popup did not appear or could not be closed within timeout. Proceeding anyway.', error.message);
            // Continua mesmo se o popup não for encontrado, pois o login pode ter sido feito.
        }

        await FormsPage.navigateToForms();
    });

    it('should allow text input and display it correctly', async () => {
        const testText = 'Hello WebDriverIO Mobile';
        await FormsPage.fillTextInput(testText);
        const resultText = await FormsPage.getTextInputResult();
        await expect(resultText).toEqual(testText);
        console.log(`Forms Text Input Test: Entered "${testText}", displayed as "${resultText}"`);
    });

    it('should toggle the switch and update its status', async () => {
        // Obtém o status inicial do switch ('true' ou 'false' como string)
        let initialSwitchStatus = await FormsPage.getSwitchStatus();
        console.log(`Switch Test: Initial status is ${initialSwitchStatus}`);

        // Garante que o switch comece em 'false' (OFF) para padronizar o teste
        if (initialSwitchStatus === 'true') {
            await FormsPage.toggleSwitch(); // Desliga se estiver ON
            await expect(await FormsPage.getSwitchStatus()).toEqual('false'); // Verifica se está OFF
            console.log(`Switch Test: Toggled to OFF for test standardization.`);
        }
        
        // Agora o switch está em 'false' (OFF). Alterna para 'true' (ON).
        await FormsPage.toggleSwitch();
        let currentSwitchStatus = await FormsPage.getSwitchStatus();
        await expect(currentSwitchStatus).toEqual('true'); // Deve estar ON
        console.log(`Switch Test: Toggled to ON. Current status: ${currentSwitchStatus}`);

        // Alterna de volta para 'false' (OFF).
        await FormsPage.toggleSwitch();
        currentSwitchStatus = await FormsPage.getSwitchStatus();
        await expect(currentSwitchStatus).toEqual('false'); // Deve estar OFF
        console.log(`Switch Test: Toggled back to OFF. Current status: ${currentSwitchStatus}`);
    });

    it('should select an option from the dropdown', async () => {
        const optionToSelect = 'Appium is awesome';
        await FormsPage.selectDropdownOption(optionToSelect);
        // Validação agora é feita dentro do selectDropdownOption
        console.log(`Forms Dropdown Test: Selected option "${optionToSelect}"`);
    });

    it('should trigger an action when clicking the Active button', async () => {
        await FormsPage.clickActiveButton();
        // A native-demo-app exibe uma mensagem Toast após o clique no Active.
        // Appium não tem um método nativo para asserir Toast Messages facilmente no UiAutomator2.
         // Em cenários reais, usaríamos outras abordagens (logcat, screenshots e OCR, ou verificar mudança na UI).
        console.log('Forms Active Button Test: Active button clicked. Verify manually for Toast message.');
        await browser.pause(2000); // Pausa para ver o Toast se rodando com emulador
    });
});