/*

class NavigationPage {
    get homeNavButton() { return $('~Home'); }
    get webviewNavButton() { return $('~WebView'); }
    get loginNavButton() { return $('~Login'); }
    get formsNavButton() { return $('~Forms'); }
    get swipeNavButton() { return $('~Swipe'); }
    get dragNavButton() { return $('~Drag'); }

    // Elementos para verificar a presença das telas (seletores mais robustos com base na sua inspeção)
    get webviewScreenMenuToggle() { return $('android=new UiSelector().text("Toggle navigation bar")'); } // Seletor do elemento "Toggle navigation bar" na WebView
    get swipeScreenTitle() { return $('android=new UiSelector().text("Swipe horizontal")'); }
    get dragScreenTitle() { return $('android=new UiSelector().text("Drag and Drop")'); }

    // Métodos para navegar para as telas e verificar a presença de um elemento chave
    async navigateToHome() {
        await this.homeNavButton.waitForDisplayed({ timeout: 10000, timeoutMsg: 'Home navigation button not displayed!' });
        await this.homeNavButton.click();
        // A validação de que a tela Home carregou será feita no spec (navigation.e2e.js)
        // verificando o atributo 'selected' do botão 'Home' na barra inferior.
    }

    async navigateToWebview() {
        await this.webviewNavButton.waitForDisplayed({ timeout: 10000, timeoutMsg: 'Webview navigation button not displayed!' });
        await this.webviewNavButton.click();
        // A tela Webview pode demorar mais para carregar o conteúdo. Aumentando o timeout.
        // Espera pelo elemento "Toggle navigation bar" na tela WebView
        await this.webviewScreenMenuToggle.waitForDisplayed({ timeout: 30000, timeoutMsg: 'Webview screen not loaded or "Toggle navigation bar" element not visible!' });
    }

    async navigateToSwipe() {
        await this.swipeNavButton.waitForDisplayed({ timeout: 10000, timeoutMsg: 'Swipe navigation button not displayed!' });
        await this.swipeNavButton.click();
        await this.swipeScreenTitle.waitForDisplayed({ timeout: 15000, timeoutMsg: 'Swipe screen title not displayed!' });
    }

    async navigateToDrag() {
        await this.dragNavButton.waitForDisplayed({ timeout: 10000, timeoutMsg: 'Drag navigation button not displayed!' });
        await this.dragNavButton.click();
        await this.dragScreenTitle.waitForDisplayed({ timeout: 15000, timeoutMsg: 'Drag screen title not displayed!' });
    }
}

export default new NavigationPage();

*/