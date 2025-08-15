export const config = {
         
    // Runner Configuration
    runner: 'local',
    port: 4723, // Porta padrão do Appium

   
    // Specify Test Files
   
    specs: [
    './test/specs/smoke.e2e.js',
    './test/specs/forms.e2e.js',
    //'./test/specs/navigation.e2e.js'
    ],
    exclude: [
        // 'path/to/excluded/files'
    ],


    // Capabilities

    maxInstances: 1,
    capabilities: [{
        // Configurações para testes de aplicativo nativo Android no emulador
        'appium:platformName': 'Android',
        'appium:deviceName': 'emulator-5554', 
                                              
        'appium:platformVersion': '14.0',     
        'appium:automationName': 'UiAutomator2', 
        'appium:app': 'H:\\PROJETO PARA VAGA QA\\mobile-automation-challenge\\app\\android\\android.wdio.native.app.v1.0.8.apk', // Caminho relativo para o APK
        'appium:appPackage': 'com.wdiodemoapp', // Package ID do aplicativo
        'appium:appActivity': '.MainActivity',   // Activity inicial do aplicativo
        'appium:newCommandTimeout': 240,         // Tempo limite para comandos Appium
        'appium:udid': 'emulator-5554'          
    }],


    // Test Configurations

    logLevel: 'info',
    bail: 0,
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: ['appium'],

    framework: 'mocha',
    
    reporters: [['allure', {outputDir: 'allure-results'}]],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

   
    // Hooks

    afterTest: async function(test, context, { error, result, duration, passed, retries }) {
        if (!passed) {
            await browser.takeScreenshot(); // Tira screenshot em caso de falha no teste
        }
    },
}