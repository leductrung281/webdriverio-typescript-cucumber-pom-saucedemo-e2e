import * as path from 'path';

export const config = {
    //
    // ====================
    // Runner Configuration
    // ====================
    runner: 'local',
    
    //
    // ==================
    // Specify Test Files
    // ==================
    specs: [
        '../tests/features/**/*.feature'
    ],
    
    exclude: [
        // 'path/to/excluded/files'
    ],
    
    //
    // ============
    // Capabilities
    // ============
    maxInstances: process.env.CI ? 2 : 3, // Giảm instances trong CI
    
    capabilities: ((): any[] => {
        const browserName = (process.env.BROWSER || 'chrome').toLowerCase();
        const headless = true; // luôn headless trong CI (trừ Safari)

        const baseCaps: any = {
            maxInstances: process.env.CI ? 2 : 5,
            acceptInsecureCerts: true
        };

        if (browserName === 'chrome') {
            return [{
                ...baseCaps,
                browserName: 'chrome',
                'goog:chromeOptions': {
                    args: [
                        '--headless=new',
                        '--no-sandbox',
                        '--disable-dev-shm-usage',
                        '--disable-gpu',
                        '--window-size=1920,1080'
                    ]
                }
            }];
        }

        if (browserName === 'firefox') {
            return [{
                ...baseCaps,
                browserName: 'firefox',
                'moz:firefoxOptions': {
                    args: headless ? ['-headless'] : []
                }
            }];
        }

        // Edge - commented out for now, can be enabled if needed
        // if (browserName === 'edge' || browserName === 'msedge') {
        //     return [{
        //         ...baseCaps,
        //         browserName: 'MicrosoftEdge',
        //         'ms:edgeOptions': {
        //             args: [
        //                 '--headless=new',
        //                 '--no-sandbox',
        //                 '--disable-dev-shm-usage',
        //                 '--disable-gpu',
        //                 '--window-size=1920,1080'
        //             ]
        //         }
        //     }];
        // }

        // Safari removed due to instability issues

        return [{
            ...baseCaps,
            browserName: 'chrome',
            'goog:chromeOptions': {
                args: [
                    '--headless=new',
                    '--no-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-gpu',
                    '--window-size=1920,1080'
                ]
            }
        }];
    })(),
    
    //
    // ===================
    // Test Configurations
    // ===================
    logLevel: process.env.CI ? 'warn' : 'info', // Giảm log trong CI
    
    // Set specific log levels per logger
    logLevels: {
        webdriver: 'warn',
        '@wdio/local-runner': 'warn',
        '@wdio/cucumber-framework': 'warn'
    },
    
    bail: process.env.CI ? 1 : 0, // Fail fast trong CI
    
    baseUrl: 'https://www.saucedemo.com',
    
    // Timeouts optimized for CI
    waitforTimeout: process.env.CI ? 15000 : 10000,
    connectionRetryTimeout: process.env.CI ? 180000 : 120000,
    connectionRetryCount: process.env.CI ? 5 : 3,
    
    // Test runner services
    services: [],
    
    // Framework
    framework: 'cucumber',
    
    // Test reporter for stdout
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
    
    // Cucumber options
    cucumberOpts: {
        require: [
            path.resolve(__dirname, '../tests/support/**/*.ts'),
            path.resolve(__dirname, '../tests/steps/**/*.ts')
        ],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: process.env.CI ? true : false, // Fail fast trong CI
        format: ['pretty'],
        snippets: true,
        source: true,
        profile: [],
        snippetSyntax: undefined,
        strict: false,
        tags: '',
        timeout: process.env.CI ? 90000 : 60000, // Tăng timeout trong CI
        ignoreUndefinedDefinitions: false
    },
    
    //
    // =====
    // Hooks
    // =====
    
    /**
     * Gets executed once before all workers get spawned.
     */
    onPrepare: function (config, capabilities) {
        console.log('🚀 Starting test execution...');
        if (process.env.CI) {
            console.log('🔧 Running in CI environment');
        }
    },
    
    /**
     * Gets executed before a worker process is spawned.
     */
    onWorkerStart: function (cid, caps, specs, args, execArgv) {
        console.log(`🔄 Worker ${cid} started`);
    },
    
    /**
     * Gets executed just after a worker process has exited.
     */
    onWorkerEnd: function (cid, exitCode, specs, retries) {
        console.log(`🏁 Worker ${cid} finished with exit code ${exitCode}`);
    },
    
    /**
     * Gets executed before test execution begins.
     */
    before: function (capabilities, specs) {
        // Set CI-specific browser options
        if (process.env.CI) {
            console.log('🔧 Applying CI optimizations...');
        }
    },
    
    /**
     * Gets executed after all tests are done.
     */
    after: function (result, capabilities, specs) {
        console.log(`📊 Test execution completed with result: ${result}`);
    },
    
    /**
     * Gets executed right after terminating the webdriver session.
     */
    afterSession: function (config, capabilities, specs) {
        console.log('🧹 Session cleanup completed');
    },
    
    /**
     * Gets executed after all workers got shut down and the process is about to exit.
     */
    onComplete: function(exitCode, config, capabilities, results) {
        console.log(`🏁 Test suite completed with exit code: ${exitCode}`);
        
        // Generate summary for CI
        if (process.env.CI) {
            console.log('\n📊 CI Test Summary:');
            console.log(`Total specs: ${results.specs?.length || 0}`);
            console.log(`Passed: ${results.passed || 0}`);
            console.log(`Failed: ${results.failed || 0}`);
            console.log(`Skipped: ${results.skipped || 0}`);
        }
    }
}
