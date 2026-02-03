/**
 * Constants for test automation
 */
export interface Constants {
    URLS: {
        SAUCEDEMO_LOGIN: string;
        SAUCEDEMO_INVENTORY: string;
    };
    TIMEOUTS: {
        DEFAULT: number;
        SHORT: number;
        LONG: number;
    };
    DATA_PATHS: {
        LOGIN_JSON: string;
        USERS_CSV: string;
    };
    SELECTORS: {
        LOGIN: {
            USERNAME: string;
            PASSWORD: string;
            LOGIN_BUTTON: string;
            ERROR_MESSAGE: string;
        };
        HOME: {
            APP_LOGO: string;
            INVENTORY_CONTAINER: string;
            PRODUCTS_LIST: string;
            MENU_BUTTON: string;
            LOGOUT_LINK: string;
        };
    };
    USERS: {
        STANDARD: string;
        LOCKED_OUT: string;
        PROBLEM: string;
        PERFORMANCE_GLITCH: string;
        ERROR_USER: string;
        VISUAL_USER: string;
    };
    PASSWORDS: {
        SECRET_SAUCE: string;
    };
    ERROR_MESSAGES: {
        USERNAME_REQUIRED: string;
        PASSWORD_REQUIRED: string;
        USER_LOCKED_OUT: string;
        INVALID_CREDENTIALS: string;
    };
}

const CONSTANTS: Constants = {
    // URLs
    URLS: {
        SAUCEDEMO_LOGIN: 'https://www.saucedemo.com/',
        SAUCEDEMO_INVENTORY: 'https://www.saucedemo.com/inventory.html'
    },

    // Timeouts
    TIMEOUTS: {
        DEFAULT: 10000,
        SHORT: 5000,
        LONG: 30000
    },

    // Test Data Paths
    DATA_PATHS: {
        LOGIN_JSON: '../data/login-data.json',
        USERS_CSV: '../data/users.csv'
    },

    // Selectors
    SELECTORS: {
        LOGIN: {
            USERNAME: '#user-name',
            PASSWORD: '#password',
            LOGIN_BUTTON: '#login-button',
            ERROR_MESSAGE: '[data-test="error"]'
        },
        HOME: {
            APP_LOGO: '.app_logo',
            INVENTORY_CONTAINER: '.inventory_container',
            PRODUCTS_LIST: '.inventory_item',
            MENU_BUTTON: '#react-burger-menu-btn',
            LOGOUT_LINK: '#logout_sidebar_link'
        }
    },

    // Test Users
    USERS: {
        STANDARD: 'standard_user',
        LOCKED_OUT: 'locked_out_user',
        PROBLEM: 'problem_user',
        PERFORMANCE_GLITCH: 'performance_glitch_user',
        ERROR_USER: 'error_user',
        VISUAL_USER: 'visual_user'
    },

    // Passwords
    PASSWORDS: {
        SECRET_SAUCE: 'secret_sauce'
    },

    // Error Messages
    ERROR_MESSAGES: {
        USERNAME_REQUIRED: 'Epic sadface: Username is required',
        PASSWORD_REQUIRED: 'Epic sadface: Password is required',
        USER_LOCKED_OUT: 'Epic sadface: Sorry, this user has been locked out.',
        INVALID_CREDENTIALS: 'Epic sadface: Username and password do not match any user in this service'
    }
};

export default CONSTANTS;
