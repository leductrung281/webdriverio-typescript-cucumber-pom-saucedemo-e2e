import * as path from 'path';
const isCI = !!process.env.CI || process.env.HEADLESS === 'true';

export const config = {
    runner: 'local',
    
    specs: [
        '../tests/features/**/*.feature'
    ],
    
    exclude: [],
    
    maxInstances: 2, // Chạy 2 browser song song
    
    capabilities: [
        // Chrome capability
        {
            maxInstances: 1,
            browserName: 'chrome',
            acceptInsecureCerts: true,
            'goog:chromeOptions': {
                args: isCI ? [
                    '--headless=new',
                    '--no-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-gpu',
                    '--window-size=1920,1080'
                ] : []
            }
        },
        // Firefox capability
        {
            maxInstances: 1,
            browserName: 'firefox',
            acceptInsecureCerts: true,
            'moz:firefoxOptions': {
                args: isCI ? ['-headless'] : []
            }
        }
    ],
    
    logLevel: 'info',
    bail: 0,
    baseUrl: 'https://www.saucedemo.com',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    
    services: [],
    
    framework: 'cucumber',
    
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverScreenshots: false,
            disableWebdriverStepScreenshots: false,
            useCucumberStepReporter: true,
            addConsoleLogs: true,
            addRequestLogs: true,
            addResponseLogs: true
        }]
    ],
    
    cucumberOpts: {
        require: [
            path.resolve(__dirname, '../tests/support/**/*.ts'),
            path.resolve(__dirname, '../tests/steps/**/*.ts')
        ],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        format: ['pretty'],
        snippets: true,
        source: true,
        profile: [],
        snippetSyntax: undefined,
        strict: false,
        tagExpression: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false
    }
}
