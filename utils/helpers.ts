// utils/helpers.ts - Custom Helper Functions

import { expect } from '@wdio/globals';

/**
 * Custom Helper cho WebdriverIO
 * Các hàm tiện ích để tái sử dụng trong tests
 */

class CustomHelper {
    
    /**
     * Helper: Wait for element to be visible with custom timeout
     * @param selector - CSS selector của element
     * @param timeout - Timeout tùy chỉnh (default: 10000ms)
     */
    static async waitForElementVisible(selector: string, timeout: number = 10000): Promise<WebdriverIO.Element> {
        const element = await $(selector);
        await element.waitForDisplayed({ timeout });
        return element as unknown as WebdriverIO.Element;
    }

    /**
     * Helper: Wait for element to be clickable
     * @param selector - CSS selector của element
     * @param timeout - Timeout tùy chỉnh (default: 10000ms)
     */
    static async waitForElementClickable(selector: string, timeout: number = 10000): Promise<WebdriverIO.Element> {
        const element = await $(selector);
        await element.waitForClickable({ timeout });
        return element as unknown as WebdriverIO.Element;
    }

    /**
     * Helper: Safe click với retry mechanism
     * @param selector - CSS selector của element
     * @param retries - Số lần retry (default: 3)
     */
    static async safeClick(selector: string, retries: number = 3): Promise<void> {
        for (let i = 0; i < retries; i++) {
            try {
                const element = await this.waitForElementClickable(selector);
                await element.click();
                return;
            } catch (error) {
                if (i === retries - 1) throw error;
                await browser.pause(1000); // Wait 1 second before retry
            }
        }
    }

    /**
     * Helper: Safe type với clear và retry
     * @param selector - CSS selector của element
     * @param text - Text cần nhập
     * @param retries - Số lần retry (default: 3)
     */
    static async safeType(selector: string, text: string, retries: number = 3): Promise<void> {
        for (let i = 0; i < retries; i++) {
            try {
                const element = await this.waitForElementVisible(selector);
                await element.clearValue();
                await element.setValue(text);
                return;
            } catch (error) {
                if (i === retries - 1) throw error;
                await browser.pause(1000);
            }
        }
    }

    /**
     * Helper: Verify element text với multiple assertions
     * @param selector - CSS selector của element
     * @param expectedText - Text mong đợi
     * @param options - Tùy chọn verification
     */
    static async verifyElementText(
        selector: string, 
        expectedText: string, 
        options: { exact?: boolean, caseSensitive?: boolean } = {}
    ): Promise<void> {
        const element = await this.waitForElementVisible(selector);
        const actualText = await element.getText();
        
        if (options.exact) {
            expect(actualText).toBe(expectedText);
        } else if (options.caseSensitive) {
            expect(actualText).toContain(expectedText);
        } else {
            expect(actualText.toLowerCase()).toContain(expectedText.toLowerCase());
        }
    }

    /**
     * Helper: Verify page title
     * @param expectedTitle - Title mong đợi
     * @param timeout - Timeout cho page load
     */
    static async verifyPageTitle(expectedTitle: string, timeout: number = 10000): Promise<void> {
        await browser.waitUntil(
            async () => (await browser.getTitle()) === expectedTitle,
            { timeout, timeoutMsg: `Expected page title "${expectedTitle}" not found` }
        );
    }

    /**
     * Helper: Verify URL contains text
     * @param expectedUrlPart - Phần URL mong đợi
     * @param timeout - Timeout cho navigation
     */
    static async verifyUrlContains(expectedUrlPart: string, timeout: number = 10000): Promise<void> {
        await browser.waitUntil(
            async () => (await browser.getUrl()).includes(expectedUrlPart),
            { timeout, timeoutMsg: `Expected URL to contain "${expectedUrlPart}"` }
        );
    }

    /**
     * Helper: Take screenshot với custom naming
     * @param name - Tên file screenshot
     * @param fullPage - Chụp toàn bộ page (default: false)
     */
    static async takeScreenshot(name: string, fullPage: boolean = false): Promise<void> {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `${name}-${timestamp}.png`;
        
        await browser.saveScreenshot(`./screenshots/${filename}`, {
            fullPage
        });
        
        console.log(`📸 Screenshot saved: ${filename}`);
    }

    /**
     * Helper: Generate random string
     * @param length - Độ dài string (default: 8)
     * @param includeNumbers - Bao gồm số (default: true)
     */
    static generateRandomString(length: number = 8, includeNumbers: boolean = true): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
        const numbers = includeNumbers ? '0123456789' : '';
        const allChars = chars + numbers;
        
        let result = '';
        for (let i = 0; i < length; i++) {
            result += allChars.charAt(Math.floor(Math.random() * allChars.length));
        }
        return result;
    }

    /**
     * Helper: Generate random email
     * @param domain - Domain email (default: 'test.com')
     */
    static generateRandomEmail(domain: string = 'test.com'): string {
        const username = this.generateRandomString(8, true);
        return `${username}@${domain}`;
    }

    /**
     * Helper: Wait for network idle
     * @param timeout - Timeout cho network idle
     */
    static async waitForNetworkIdle(timeout: number = 5000): Promise<void> {
        await browser.waitUntil(
            async () => {
                const logs = await browser.getLogs('performance');
                return logs.length === 0;
            },
            { timeout, timeoutMsg: 'Network did not become idle' }
        );
    }

    /**
     * Helper: Scroll to element
     * @param selector - CSS selector của element
     * @param alignToTop - Align element to top (default: true)
     */
    static async scrollToElement(selector: string, alignToTop: boolean = true): Promise<void> {
        const element = await $(selector);
        await element.scrollIntoView({ block: alignToTop ? 'start' : 'end' });
        await browser.pause(500); // Wait for scroll animation
    }

    /**
     * Helper: Verify element is not visible
     * @param selector - CSS selector của element
     * @param timeout - Timeout cho verification
     */
    static async verifyElementNotVisible(selector: string, timeout: number = 5000): Promise<void> {
        const element = await $(selector);
        await browser.waitUntil(
            async () => !(await element.isDisplayed()),
            { timeout, timeoutMsg: `Element ${selector} is still visible` }
        );
    }

    /**
     * Helper: Get element count
     * @param selector - CSS selector của elements
     */
    static async getElementCount(selector: string): Promise<number> {
        const elements = await $$(selector);
        return elements.length;
    }

    /**
     * Helper: Verify element count
     * @param selector - CSS selector của elements
     * @param expectedCount - Số lượng mong đợi
     */
    static async verifyElementCount(selector: string, expectedCount: number): Promise<void> {
        const actualCount = await this.getElementCount(selector);
        expect(actualCount).toBe(expectedCount);
    }

    /**
     * Helper: Clear all cookies và local storage
     */
    static async clearBrowserData(): Promise<void> {
        await browser.deleteAllCookies();
        await browser.execute(() => {
            localStorage.clear();
            sessionStorage.clear();
        });
    }

    /**
     * Helper: Set viewport size
     * @param width - Chiều rộng
     * @param height - Chiều cao
     */
    static async setViewportSize(width: number, height: number): Promise<void> {
        await browser.setWindowSize(width, height);
    }

    /**
     * Helper: Wait for specific condition với custom message
     * @param condition - Function trả về boolean
     * @param timeout - Timeout
     * @param message - Error message
     */
    static async waitForCondition(
        condition: () => Promise<boolean>, 
        timeout: number = 10000, 
        message: string = 'Condition not met'
    ): Promise<void> {
        await browser.waitUntil(condition, { timeout, timeoutMsg: message });
    }
}

// Export default class
export default CustomHelper;

// Export individual functions for easier usage
export const {
    waitForElementVisible,
    waitForElementClickable,
    safeClick,
    safeType,
    verifyElementText,
    verifyPageTitle,
    verifyUrlContains,
    takeScreenshot,
    generateRandomString,
    generateRandomEmail,
    waitForNetworkIdle,
    scrollToElement,
    verifyElementNotVisible,
    getElementCount,
    verifyElementCount,
    clearBrowserData,
    setViewportSize,
    waitForCondition
} = CustomHelper;