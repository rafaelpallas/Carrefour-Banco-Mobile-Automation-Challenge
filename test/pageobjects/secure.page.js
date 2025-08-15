

class SecurePage {
    // Elementos da página Secure (após o login bem-sucedido)
    get flashAlert() {
        // Este é um elemento comum para mensagens de sucesso/erro em alguns aplicativos
        // No native-demo-app, a tela após o login bem-sucedido não tem um 'flash alert'.
        // No entanto, é um elemento de Page Object que pode ser usado em outros cenários.
        return $('//android.widget.TextView[@content-desc="flash message"]'); 
    }

    get logoutButton() {
        // Seletor para o botão 'Logout' na barra de navegação inferior (que aparece após login)
        return $('~Logout');
    }

    // Método para verificar se a página segura está exibida
    async isPageDisplayed() {
        // A página segura é caracterizada pela presença do botão de logout.
        return await this.logoutButton.isDisplayed();
    }

    async getFlashAlertText() {
        await this.flashAlert.waitForDisplayed({ timeout: 5000 });
        return await this.flashAlert.getText();
    }
}

export default new SecurePage();