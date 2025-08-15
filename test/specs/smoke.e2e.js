

import LoginPage from '../pageobjects/login.page.js'; // Importa o Page Object da página de Login

describe('Login Functionality - POM Test', () => {
    it('should successfully login with valid credentials and handle success popup', async () => {
        // Este teste verifica o fluxo de login com credenciais válidas,
        // incluindo a interação com o popup de sucesso e a confirmação de retorno à tela de login.

        // 1. Clicar no botão 'Login' da barra de navegação inferior
        const loginNavButton = await $('~Login'); // Seletor do botão de navegação inferior
        await loginNavButton.click(); // Clica no botão para ir para a tela de Login

        // Pausa para dar tempo à transição da tela (se necessário, o waitForDisplayed é mais robusto)
        await browser.pause(3000); // Pausa por 3 segundos

        // 2. Selecionar os elementos da tela de Login com os seletores CORRETOS
        const emailInput = await $('~input-email');     // Seletor para o campo Email (accessibility ID)
        const passwordInput = await $('~input-password'); // Seletor para o campo Password (accessibility ID)
        const loginButton = await $('//android.widget.TextView[@text="LOGIN"]'); // Seletor para o botão LOGIN do formulário

        // Esperar que o campo de email esteja visível antes de interagir
        await emailInput.waitForDisplayed({ timeout: 20000, timeoutMsg: 'Email input field not displayed within 20s!' });
        
        // Preencher credenciais de login válidas
        await emailInput.setValue('rafael.pallass@gmail.com');
        await passwordInput.setValue('mypassword');
        
        // Esperar que o botão de login esteja visível.
        await loginButton.waitForDisplayed({ timeout: 15000, timeoutMsg: 'Login button not displayed after input!' });

        // Clicar no botão de login do formulário
        await loginButton.click();

        // 3. Validar o popup de sucesso após o login (ESTA É A VALIDAÇÃO CRÍTICA DO SUCESSO)
        // Usei selettores de ID de recurso padrão do Android para os elementos do popup.
        const successPopupTitle = await $('id=android:id/alertTitle'); 
        const successPopupMessage = await $('id=android:id/message'); 
        const okButton = await $('id=android:id/button1');         

        // Espera que o título do popup esteja visível e verifica seu texto
        await expect(successPopupTitle).toBeDisplayed({ timeout: 10000, message: 'Success popup title not displayed!' });
        await expect(successPopupTitle).toHaveText('Success');

        // Espera que a mensagem do popup esteja visível e verifica seu texto
        await expect(successPopupMessage).toBeDisplayed({ timeout: 10000, message: 'Success popup message not displayed!' });
        await expect(successPopupMessage).toHaveText('You are logged in!');

        console.log('Success popup displayed with expected message. Login is truly successful!');

        // 4. Clicar no botão OK do popup para fechá-lo
        await okButton.click();

        // 5. Validar que o popup desapareceu e que o campo de email da tela de login está novamente visível
        // O aplicativo retorna para a tela de login, então o campo de email deve estar visível novamente.
        await expect(successPopupTitle).not.toBeDisplayed({ timeout: 10000, message: 'Success popup did not disappear!' });
        await expect(emailInput).toBeDisplayed({ timeout: 10000, message: 'Login page email input not displayed after closing popup!' });

        console.log('Popup closed and returned to login screen successfully.');
    });
});