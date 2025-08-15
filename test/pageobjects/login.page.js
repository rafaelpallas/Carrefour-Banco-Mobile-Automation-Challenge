

class LoginPage {
    // Elementos da página de Login 
    get loginNavButton() {
        // Seletor para o botão de navegação 'Login' na barra inferior do app
        return $('~Login'); 
    }

    get emailInput() {
        // Seletor para o campo de entrada de email: 'accessibility id' é 'input-email'
        return $('~input-email'); 
    }

    get passwordInput() {
        // Seletor para o campo de entrada de password: 'accessibility id' é 'input-password'
        return $('~input-password'); 
    }

    get loginButton() {
        // Seletor para o botão 'LOGIN' dentro do formulário de login: É o mesmo 'accessibility id' do botão de navegação "~Login"
 
        return $('~Login'); 
    }

    // Método para realizar o login
    async login(email, password) {
        // Clica no botão de navegação 'Login' para garantir que a tela de login esteja visível
        await this.loginNavButton.click(); 

        // Espera que o campo de email esteja visível antes de preencher
        await this.emailInput.waitForDisplayed({ timeout: 15000, timeoutMsg: 'Email input field not displayed after navigation!' });
        
        // Preenche os campos de email e password
        await this.emailInput.setValue(email);
        await this.passwordInput.setValue(password);
        
        // Clica no botão 'LOGIN' do formulário
        // Adiciona um waitForDisplayed para o botão de login do formulário antes de clicar
        await this.loginButton.waitForDisplayed({ timeout: 15000, timeoutMsg: 'Login button on form not displayed!' });
        await this.loginButton.click();
    }

    // Métodos de validação específicos para esta página, se necessário, podem ser adicionados aqui
    async isEmailInputDisplayed() {
        return await this.emailInput.isDisplayed();
    }
    
    async isLoginButtonDisplayed() {
        return await this.loginButton.isDisplayed();
    }
}

// Exporta uma instância da classe para que possa ser importada e usada nos testes
export default new LoginPage();