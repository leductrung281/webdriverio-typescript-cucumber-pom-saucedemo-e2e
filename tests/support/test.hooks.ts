import { Before, After, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { browser } from '@wdio/globals';
import * as fs from 'fs';
import * as path from 'path';
import AllureReporter from '@wdio/allure-reporter';

/**
 * Test Hooks for WebdriverIO + Cucumber
 * Manages test lifecycle: setup, cleanup, screenshots, etc.
 */

// Global test data
let testStartTime: number;
let screenshotCounter: number = 0;

/**
 * Before All Tests - Global Setup
 */
BeforeAll(async (): Promise<void> => {
    console.log('🚀 Starting test suite...');
    testStartTime = Date.now();
    
    // Create screenshots directory if it doesn't exist
    const screenshotsDir: string = path.join(process.cwd(), 'screenshots');
    if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
    }
    
    console.log('✅ Global setup completed');
});

/**
 * Before Each Test - Clean State
 */
Before(async (scenario: any): Promise<void> => {
    console.log(`🧹 Cleaning state before test: ${scenario.pickle.name}...`);
    
    // Add Allure step
    AllureReporter.addStep(`Starting test: ${scenario.pickle.name}`);
    
    try {
        // Clear all cookies
        await browser.deleteAllCookies();
        AllureReporter.addStep('Cleared browser cookies');
        
        // Clear local storage (with error handling)
        try {
            await browser.execute(() => {
                try {
                    localStorage.clear();
                    sessionStorage.clear();
                } catch (e) {
                    // Ignore security errors - some pages don't allow localStorage access
                }
            });
            AllureReporter.addStep('Cleared local and session storage');
        } catch (error) {
            console.warn('⚠️ Could not clear localStorage (security restriction)');
            AllureReporter.addStep('Could not clear localStorage (security restriction)');
        }
        
        // Set default window size
        await browser.setWindowSize(1920, 1080);
        AllureReporter.addStep('Set browser window size to 1920x1080');
        
        // Navigate to base URL to ensure clean state
        await browser.url('https://www.saucedemo.com/');
        AllureReporter.addStep('Navigated to SauceDemo login page');
        
        console.log('✅ State cleaned successfully');
    } catch (error: any) {
        console.error('❌ Error during state cleanup:', error);
        AllureReporter.addStep(`Error during setup: ${error.message}`);
    }
});

/**
 * After Each Test - Cleanup and Reporting
 */
After(async (scenario: any): Promise<void> => {
    console.log(`🏁 Test completed: ${scenario.pickle.name}`);
    
    try {
        // Take screenshot on failure
        if (scenario.result.status === 'FAILED') {
            screenshotCounter++;
            const screenshotName: string = `FAILED_${scenario.pickle.name.replace(/[^a-zA-Z0-9]/g, '_')}_${screenshotCounter}.png`;
            const screenshotPath: string = path.join(process.cwd(), 'screenshots', screenshotName);
            await browser.saveScreenshot(screenshotPath);
            
            // Attach screenshot to Allure report
            AllureReporter.addAttachment('Screenshot on Failure', screenshotPath, 'image/png');
            AllureReporter.addStep(`Test failed - Screenshot saved: ${screenshotPath}`);
            
            console.log(`📸 Screenshot saved for failed test: ${screenshotPath}`);
            console.log(`❌ Test result: FAILED (${scenario.result.duration}ms)`);
        } else {
            AllureReporter.addStep(`Test passed successfully in ${scenario.result.duration}ms`);
            console.log(`📊 Test result: PASSED (${scenario.result.duration}ms)`);
        }
        
        // Clear any remaining alerts (if any) - with proper error handling
        try {
            if (await browser.isAlertOpen()) {
                const alertText: string = await browser.getAlertText();
                await browser.dismissAlert();
                AllureReporter.addStep(`Dismissed browser alert: ${alertText}`);
            }
        } catch (e) {
            // No alert to dismiss - this is normal, don't log as error
        }
        
        // Clear cookies after each test
        await browser.deleteAllCookies();
        AllureReporter.addStep('Cleared cookies after test');
        
        // Reset to base URL
        await browser.url('https://www.saucedemo.com/');
        AllureReporter.addStep('Reset to base URL');
        
    } catch (error: any) {
        console.error('❌ Error during cleanup:', error);
        AllureReporter.addStep(`Error during cleanup: ${error.message}`);
        
        // Additional cleanup attempt
        try {
            await browser.url('https://www.saucedemo.com/');
        } catch (additionalError) {
            console.error('❌ Error during additional cleanup:', additionalError);
        }
    }
});

/**
 * After All Tests - Global Cleanup
 */
AfterAll(async (): Promise<void> => {
    console.log('🏁 Test suite completed');
    
    try {
        // Generate test summary
        const totalDuration: number = Date.now() - testStartTime;
        console.log(`⏱️ Total execution time: ${totalDuration}ms`);
        
        console.log('✅ Global cleanup completed');
    } catch (error) {
        console.error('❌ Error during global cleanup:', error);
    }
});


