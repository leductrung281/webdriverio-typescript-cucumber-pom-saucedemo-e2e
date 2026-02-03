import { $, $$ } from '@wdio/globals';
import Page from '../base/page';

/**
 * SauceDemo Home Page Object
 * Contains selectors and methods for the home/dashboard page
 */
class SauceDemoHomePage extends Page {
    
    /**
     * Define selectors using getter methods
     */
    
    // Page elements
    get pageTitle() {
        return $('.app_logo');
    }

    get productsContainer() {
        return $('.inventory_container');
    }

    get productsList() {
        return $$('.inventory_item');
    }

    // Header elements
    get headerContainer() {
        return $('.header_container');
    }

    // Navigation elements
    get shoppingCartContainer() {
        return $('.shopping_cart_container');
    }

    get shoppingCartIcon() {
        return $('.shopping_cart_link');
    }

    get menuButton() {
        return $('#react-burger-menu-btn');
    }

    get menuContainer() {
        return $('.menu_button_container');
    }

    get logoutLink() {
        return $('#logout_sidebar_link');
    }

    // Filter elements
    get filterContainer() {
        return $('.inventory_filter_container');
    }

    // User info
    get userNameDisplay() {
        return $('.header_secondary_container .title');
    }

    /**
     * Methods to interact with the page
     */

    /**
     * Get the page title text
     * @returns Page title
     */
    async getPageTitle(): Promise<string> {
        await this.pageTitle.waitForDisplayed();
        return await this.pageTitle.getText();
    }

    /**
     * Check if user is on home page
     * @returns True if on home page
     */
    async isOnHomePage(): Promise<boolean> {
        return await this.pageTitle.isDisplayed() && 
               await this.productsContainer.isDisplayed() &&
               await this.headerContainer.isDisplayed();
    }

    /**
     * Get number of products displayed
     * @returns Number of products
     */
    async getProductsCount(): Promise<number> {
        await this.productsContainer.waitForDisplayed();
        const count = await this.productsList.length;
        return count as unknown as number;
    }

    /**
     * Logout from the application
     */
    async logout(): Promise<void> {
        await this.menuButton.click();
        await this.logoutLink.waitForDisplayed();
        await this.logoutLink.click();
    }

    /**
     * Open shopping cart
     */
    async openShoppingCart(): Promise<void> {
        await this.shoppingCartIcon.click();
    }

    /**
     * Wait for home page to load
     */
    async waitForHomePage(): Promise<void> {
        await this.pageTitle.waitForDisplayed();
        await this.productsContainer.waitForDisplayed();
        await this.headerContainer.waitForDisplayed();
    }

    /**
     * Get product by index
     * @param index - Product index
     * @returns Product element
     */
    async getProductByIndex(index: number) {
        await this.productsContainer.waitForDisplayed();
        const products = await this.productsList;
        const len = await products.length;
        if (index >= 0 && index < (len as number)) {
            return products[index];
        }
        throw new Error(`Product index ${index} is out of range. Available products: ${len}`);
    }

    /**
     * Get all product names
     * @returns Array of product names
     */
    async getAllProductNames(): Promise<string[]> {
        await this.productsContainer.waitForDisplayed();
        const products = await this.productsList;
        const productNames: string[] = [];
        
        const len = await products.length;
        for (let i = 0; i < (len as number); i++) {
            const productName = await products[i].$('.inventory_item_name').getText();
            productNames.push(productName);
        }
        
        return productNames;
    }

    /**
     * Verify logout was successful
     * @returns True if back to login page
     */
    async isLoggedOut(): Promise<boolean> {
        // Check if we're back to login page
        const loginPage = await import('./login.page');
        return await loginPage.default.pageTitle.isDisplayed();
    }
}

export default new SauceDemoHomePage();
