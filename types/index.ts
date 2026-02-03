/**
 * TypeScript type definitions for WebdriverIO + Cucumber project
 */

// Base types for Page Objects
export interface BasePage {
  open(path?: string): Promise<void>;
}

// Login page specific types
export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginPageElements {
  usernameInput: WebdriverIO.Element;
  passwordInput: WebdriverIO.Element;
  btnLogin: WebdriverIO.Element;
  errorMessage: WebdriverIO.Element;
  pageTitle: WebdriverIO.Element;
}

export interface LoginPageMethods {
  login(username: string, password: string): Promise<void>;
  isOnLoginPage(): Promise<boolean>;
  getErrorMessage(): Promise<string>;
  open(): Promise<void>;
}

// Home page specific types
export interface HomePageElements {
  pageTitle: WebdriverIO.Element;
  productsContainer: WebdriverIO.Element;
  productsList: WebdriverIO.ElementArray;
  headerContainer: WebdriverIO.Element;
  shoppingCartContainer: WebdriverIO.Element;
  shoppingCartIcon: WebdriverIO.Element;
  menuButton: WebdriverIO.Element;
  menuContainer: WebdriverIO.Element;
  logoutLink: WebdriverIO.Element;
  filterContainer: WebdriverIO.Element;
  userNameDisplay: WebdriverIO.Element;
}

export interface HomePageMethods {
  isOnHomePage(): Promise<boolean>;
  logout(): Promise<void>;
}

// Test data types
export interface TestData {
  username: string;
  password: string;
  expectedResult: 'success' | 'error';
  expectedErrorMessage?: string;
  description: string;
  category?: string;
}

export interface LoginTestData {
  validUsers: TestData[];
  invalidUsers: TestData[];
  lockedUsers: TestData[];
  emptyFields: TestData[];
}

// Utility types
export interface TestUtils {
  readJsonData(filePath: string): any;
  readCsvData(filePath: string): any[];
  generateRandomString(length?: number): string;
  waitForElement(element: WebdriverIO.Element, timeout?: number): Promise<void>;
  getAllLoginTestData(): TestData[];
  getLoginTestDataByCategory(category: string): TestData[];
  getCsvLoginTestData(): TestData[];
  takeScreenshot(name: string): Promise<void>;
}

// Constants
export interface Constants {
  BASE_URL: string;
}

// Hook types
export interface TestHooks {
  BeforeAll: () => Promise<void>;
  Before: (scenario: any) => Promise<void>;
  After: (scenario: any) => Promise<void>;
  AfterAll: () => Promise<void>;
}

// Step definition types
export interface StepDefinitions {
  Given: (pattern: string, fn: (...args: any[]) => Promise<void>) => void;
  When: (pattern: string, fn: (...args: any[]) => Promise<void>) => void;
  Then: (pattern: string, fn: (...args: any[]) => Promise<void>) => void;
}
