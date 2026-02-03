import { $ } from '@wdio/globals';
import Page from '../base/page';
import { LoginCredentials } from '../../types/index';

/**
 * SauceDemo Login Page Object
 * Contains selectors and methods for the login page
 */
class SauceDemoLoginPage extends Page {
    
    /**
     * Define selectors using getter methods
     */
    
    // Input fields
    get usernameInput() {
        return $('#user-name');
    }

    get passwordInput() {
        return $('#password');
    }

    // Buttons
    get btnLogin() {
        return $('#login-button');
    }

    // Error message
    get errorMessage() {
        return $('[data-test="error"]');
    }

    // Page title/logo for verification
    get pageTitle() {
        return $('.login_logo');
    }

    /**
     * Methods to interact with the page
     */

    /**
     * Login with username and password
     * @param username - Username to login
     * @param password - Password to login
     */
    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.btnLogin.click();
    }

    /**
     * Login with credentials object
     * @param credentials - Login credentials object
     */
    async loginWithCredentials(credentials: LoginCredentials): Promise<void> {
        await this.login(credentials.username, credentials.password);
    }

    /**
     * Clear login form
     */
    async clearLoginForm(): Promise<void> {
        await this.usernameInput.clearValue();
        await this.passwordInput.clearValue();
    }

    /**
     * Get error message text
     * @returns Error message text
     */
    async getErrorMessage(): Promise<string> {
        await this.errorMessage.waitForDisplayed();
        return await this.errorMessage.getText();
    }

    /**
     * Check if error message is displayed
     * @returns True if error message is visible
     */
    async isErrorMessageDisplayed(): Promise<boolean> {
        return await this.errorMessage.isDisplayed();
    }

    /**
     * Check if currently on the login page
     * @returns True if on login page
     */
    async isOnLoginPage(): Promise<boolean> {
        return await this.usernameInput.isDisplayed() &&
               await this.passwordInput.isDisplayed() &&
               await this.btnLogin.isDisplayed();
    }

    /**
     * Open the login page
     */
    override async open(): Promise<void> {
        await super.open('https://www.saucedemo.com/');
    }

    /**
     * Wait for login form to be ready
     */
    async waitForLoginForm(): Promise<void> {
        await this.usernameInput.waitForDisplayed();
        await this.passwordInput.waitForDisplayed();
        await this.btnLogin.waitForDisplayed();
    }
}

export default new SauceDemoLoginPage();
