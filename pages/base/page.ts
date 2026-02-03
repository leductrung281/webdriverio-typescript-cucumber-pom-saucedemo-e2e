import { browser } from '@wdio/globals';
import { BasePage } from '../../types/index';

/**
 * Base page object containing all methods, selectors and functionality
 * that is shared across all SauceDemo page objects
 */
export default class Page implements BasePage {
    
    /**
     * Opens a page
     * @param path path of the page (e.g. full URL or relative path)
     */
    async open(path?: string): Promise<void> {
        // If path is a full URL, use it directly
        if (path && path.startsWith('http')) {
            await browser.url(path);
            return;
        }
        // Otherwise, prepend SauceDemo base URL
        const url = path ? `https://www.saucedemo.com/${path}` : 'https://www.saucedemo.com/';
        await browser.url(url);
    }

    /**
     * Wait for page to load completely
     */
    async waitForPageLoad(): Promise<void> {
        await browser.waitUntil(
            () => browser.execute(() => document.readyState === 'complete'),
            {
                timeout: 10000,
                timeoutMsg: 'Page did not load completely'
            }
        );
    }

    /**
     * Get current page title
     * @returns {Promise<string>} Page title
     */
    async getTitle(): Promise<string> {
        return await browser.getTitle();
    }

    /**
     * Get current page URL
     * @returns {Promise<string>} Current URL
     */
    async getUrl(): Promise<string> {
        return await browser.getUrl();
    }

    /**
     * Take screenshot
     * @param filename - Screenshot filename
     */
    async takeScreenshot(filename: string): Promise<void> {
        await browser.saveScreenshot(`./screenshots/${filename}`);
    }

    /**
     * Wait for element to be displayed
     * @param element - Element to wait for
     * @param timeout - Timeout in milliseconds
     */
    async waitForElement(element: WebdriverIO.Element, timeout: number = 10000): Promise<void> {
        await element.waitForDisplayed({ timeout });
    }

    /**
     * Wait for element to be clickable
     * @param element - Element to wait for
     * @param timeout - Timeout in milliseconds
     */
    async waitForClickable(element: WebdriverIO.Element, timeout: number = 10000): Promise<void> {
        await element.waitForClickable({ timeout });
    }

    /**
     * Scroll element into view
     * @param element - Element to scroll to
     */
    async scrollIntoView(element: WebdriverIO.Element): Promise<void> {
        await element.scrollIntoView();
    }

    /**
     * Clear and set value for input field
     * @param element - Input element
     * @param value - Value to set
     */
    async clearAndSetValue(element: WebdriverIO.Element, value: string): Promise<void> {
        await element.clearValue();
        await element.setValue(value);
    }
}
