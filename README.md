# Carrefour Banco - Mobile Test Automation Framework

Este projeto apresenta um framework de automação de testes mobile desenvolvido em JavaScript, utilizando WebDriverIO e Appium, com relatórios gerados via Allure Report. O objetivo é validar funcionalidades-chave do aplicativo de demonstração `native-demo-app`, conforme o desafio técnico proposto pelo Carrefour Banco.

## 1. Visão Geral da Solução

O framework foi construído com foco em Clean Code, modularidade e escalabilidade, seguindo as melhores práticas de automação de testes. A arquitetura visa a reusabilidade de componentes e a facilidade de manutenção.

### 1.1. Arquitetura e Estrutura do Projeto

A estrutura do projeto é organizada em camadas para separar as responsabilidades, garantindo clareza e manutenibilidade:

-   `app/`: Contém o arquivo APK do aplicativo de teste (`android.wdio.native.app.v1.0.8.apk`).
-   `test/pageobjects/`: Classes que representam as telas do aplicativo e suas interações (elementos e métodos).
    -   `login.page.js`: Responsável pelos elementos e interações da tela de Login.
    -   `forms.page.js`: Responsável pelos elementos e interações da tela de Formulários.
    -   `navigation.page.js`: Contém seletores e métodos para os botões de navegação da barra inferior (elementos de navegação geral).
-   `test/specs/`: Arquivos de testes, contendo os cenários de ponta a ponta.
    -   `smoke.e2e.js`: Cenários de teste para a funcionalidade de Login.
    -   `forms.e2e.js`: Cenários de teste para as interações na tela de Formulários.
    -   `navigation.e2e.js`: Contém cenários de teste para a navegação entre telas. **(Atualmente comentado no `wdio.conf.js` para priorizar o MVP, conforme alinhamento de escopo)**
-   `wdio.conf.js`: Arquivo de configuração principal do WebDriverIO, definindo as capacidades do Appium, especificações dos testes a serem executados, e configuração de relatórios.
-   `allure-results/`: Diretório onde os resultados brutos dos relatórios Allure são gerados após a execução dos testes.
-   `allure-report/`: Diretório onde o relatório HTML interativo do Allure é gerado.

### 1.2. Principais Tecnologias Utilizadas

-   **Linguagem:** JavaScript (Node.js)
-   **Framework:** WebDriverIO
-   **Biblioteca Mobile:** Appium
-   **Gerenciador de Testes:** Mocha
-   **Asserts:** Chai (via WebDriverIO)
-   **Relatórios:** Allure Report
-   **Controle de Versão:** Git

### 1.3. Casos de Teste Cobertos (MVP)

O MVP do projeto mobile foca na automação de cenários críticos, demonstrando a interação com elementos essenciais do aplicativo. Os cenários atualmente cobertos e funcionais incluem:

-   **Login com Credenciais Válidas (`smoke.e2e.js`):**
    -   Verifica o login bem-sucedido com credenciais válidas e a interação com o popup de sucesso.
-   **Interação com Formulários (`forms.e2e.js`):**
    -   Testa o preenchimento de texto em um campo de input e a validação do resultado.
    -   Testa a alternância de um switch e a verificação do seu estado (`true`/`false`).
    -   Testa a seleção de uma opção em um dropdown, validando a interação e o fechamento do seletor de opções.

## 2. Configuração do Ambiente e Execução

Para configurar e rodar este projeto, siga os passos abaixo.

### 2.1. Pré-requisitos

Certifique-se de ter as seguintes ferramentas instaladas e configuradas em seu sistema. É recomendado um ambiente "limpo" para evitar conflitos de dependências:

-   **Node.js:** v22.15.0 ou superior (com npm)
    -   Verificação: Abra um terminal e execute `node -v` e `npm -v` (devem exibir as versões corretas).
-   **Java Development Kit (JDK):** JDK 11 ou superior (necessário para Appium e Android SDK)
    -   Verificação: `java -version` e `javac -version`.
    -   Configuração: A variável de ambiente `JAVA_HOME` deve apontar para a pasta raiz do seu JDK. No `Path` do sistema, `%JAVA_HOME%\bin` deve ser uma das primeiras entradas.
-   **Android SDK:**
    -   Instalado e configurado com as ferramentas de plataforma e uma imagem de sistema Android (ex: Android 14.0).
    -   A variável de ambiente `ANDROID_HOME` deve estar configurada e `%ANDROID_HOME%\platform-tools` no `Path`.
-   **Emulador Android (AVD):** Um emulador configurado e em execução (ex: `emulator-5554`).
-   **Appium Server:** v2.19.0 ou superior, e o driver `uiautomator2@4.2.8` instalado.
    -   Instalar Appium: `npm install -g appium@next`
    -   Instalar driver uiautomator2: `appium driver install uiautomator2`
-   **Aplicativo (APK):** O APK do `native-demo-app` (versão `v1.0.8`) deve estar localizado no caminho `app/android/android.wdio.native.app.v1.0.8.apk` dentro do diretório raiz do projeto.

### 2.2. Configuração do Projeto

1.  **Obter o Projeto:**
   
    git clone https://github.com/rafaelpallas/Carrefour-Banco-Mobile-Automation-Challenge.git
    cd mobile-automation-challenge
   
2.  **Instale as dependências do projeto:**
   
    npm install
    

### 2.3. Execução dos Testes

1.  **Inicie o Appium Server:**
    
    appium
 
    Certifique-se de que o Appium Server esteja rodando no `http://127.0.0.1:4723`.
2.  **Inicie o emulador Android (AVD):**
    Abra o Android Studio 

3.  **Execute os testes:**
   
    npm run wdio
    
    Este comando executará os cenários definidos na seção `specs` do `wdio.conf.js` (atualmente Login e Formulários para o MVP).

### 2.4. Geração e Visualização do Allure Report

Após a execução dos testes, você pode gerar e visualizar o relatório Allure para uma análise detalhada dos resultados:

1.  **Gere o relatório HTML:**
    
    allure generate allure-results --clean -o allure-report
  
2.  **Abra o relatório no navegador:**
  
    allure open allure-report
   

## 3. Considerações para Integração Contínua (CI/CD)

O projeto está estruturado para facilitar a integração com pipelines de CI/CD. Um fluxo típico de pipeline incluiria as seguintes etapas:

1.  **Setup do Ambiente:** Instalação de Node.js, Appium, e configuração do Android SDK.
2.  **Instalação de Dependências:** `npm install`.
3.  **Início do Appium Server e Emulador:** Iniciar o Appium Server e um emulador Android (ou conectar a um serviço de cloud de dispositivos).
4.  **Execução dos Testes:** `npm run wdio`.
5.  **Geração do Relatório Allure:** `allure generate allure-results --clean -o allure-report`.
6.  **Publicação de Artefatos:** Publicar o diretório `allure-report` como um artefato do pipeline para acesso fácil aos resultados.

## 4. Extensibilidade e Melhorias Futuras

Este framework pode ser expandido e aprimorado para alcançar a cobertura total do escopo original, incluindo:

-   **Expansão da Cobertura de Testes:** Adição de mais cenários para cobrir todas as funcionalidades do aplicativo, como outras telas de navegação (Swipe, Drag and Drop, Webview), validação de mensagens de erro para diferentes campos e interações mais complexas.
-   **Testes Data-Driven:** Implementação de arquivos CSV/JSON para parametrizar testes com múltiplos conjuntos de dados (opcional no escopo inicial).
-   **Compatibilidade Multiplataforma:** Extensão dos testes para ambientes iOS, garantindo a cobertura em diferentes sistemas operacionais mobile.
-   **Execução em Cloud:** Integração com plataformas como BrowserStack para execução de testes em dispositivos reais e em grande escala.
-   **Relatórios Aprimorados:** Inclusão de vídeos da execução ou logs mais detalhados nos relatórios Allure para depuração aprofundada.

---

Desenvolvido por: Rafael Pala Nunes
rafael.pallass@gmail.com
https://www.linkedin.com/in/rafael-palla/