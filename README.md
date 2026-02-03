# WebdriverIO + TypeScript + Cucumber + Page Object Model

## 🎯 Project Overview
This project demonstrates advanced WebdriverIO automation testing with:
- **Optimized CI/CD workflows** with GitHub Actions
- **TypeScript** for type safety and better development experience
- **Cucumber BDD** framework with modern tags syntax
- **Page Object Model (POM)** pattern
- **Data-driven testing** with JSON/CSV
- **Allure reporting** for detailed test results
- **Parallel execution** for faster test runs
- **Comprehensive test coverage** for SauceDemo application
- **Chrome-focused testing** for stable CI/CD execution

## 📁 Project Structure
```
WebdriverIO-typescript-cucumber/
├── pages/                    # Page Objects (TypeScript)
│   ├── base/
│   │   └── page.ts          # Base page class
│   └── saucedemo/
│       ├── login.page.ts    # Login page object
│       └── home.page.ts     # Home page object
├── tests/                    # Test files (Cucumber structure)
│   ├── features/             # Gherkin feature files
│   │   ├── saucedemo-login.feature
│   │   └── saucedemo-data-driven-login.feature
│   ├── steps/                # Step definitions
│   │   └── saucedemo-login.steps.ts
│   └── support/              # Hooks, shared context, custom parameters
│       └── test.hooks.ts     # Test lifecycle hooks
├── data/                     # Test data
│   ├── login-data.json      # JSON test data
│   └── users.csv           # CSV test data
├── utils/                    # Utilities (TypeScript)
│   ├── helpers.ts          # Helper functions
│   └── constants.ts        # Constants and selectors
├── types/                    # TypeScript type definitions
│   └── index.ts            # Custom interfaces and types
├── config/                   # Configuration
│   ├── wdio.conf.ts        # WebdriverIO config (TypeScript)
│   ├── wdio.ci.conf.ts     # CI-optimized config
│   └── wdio.parallel-browsers.conf.ts  # Parallel execution config
├── .github/workflows/       # GitHub Actions CI/CD
│   ├── ci-cd.yml           # Main CI/CD pipeline
│   ├── pr-tests.yml        # Pull Request validation
│   └── scheduled-tests.yml  # Scheduled regression tests
├── tsconfig.json            # TypeScript configuration
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- TypeScript (v4.5 or higher)
- Chrome browser
- Git
- Allure CLI (for report generation)

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd WebdriverIO-typescript-cucumber

# Install dependencies
npm install
```

### Running Tests

#### Run All Tests
```bash
npm test
```

#### Run Specific Test Types
```bash
# Smoke tests only (local)
npm run test:smoke

# Smoke tests (CI-optimized)
npm run test:ci:smoke

# Data-driven tests only (local)
npm run test:data-driven

# Data-driven tests (CI-optimized)
npm run test:ci:data-driven

# Full test suite (CI-optimized)
npm run test:ci

# Parallel execution (faster)
npm run test:parallel

# With Allure reporting
npm run test:allure
```

#### TypeScript Commands
```bash
# Type checking
npm run type-check

# Build TypeScript
npm run build

# Watch mode for development
npm run build:watch
```

#### Allure Reporting
```bash
# Generate Allure report
npm run allure:generate

# Open Allure report
npm run allure:open

# Serve Allure report
npm run allure:serve

# Clean up Allure reports (to save disk space)
npm run allure:clean
```

## 🚀 CI/CD Workflows

### GitHub Actions Workflows

#### 1. Main CI/CD Pipeline (`.github/workflows/ci-cd.yml`)
**Triggers:** Push to `main`, `develop`, `feat/*` branches + Weekly schedule (Monday 7 AM VN time)

**Jobs:**
- 🔍 **TypeScript Type Check** - Validates TypeScript compilation
- 🧪 **Smoke Tests** - Critical functionality tests (Chrome, headless)
- 🧪 **Full Test Suite** - Complete regression tests (Chrome, headless)
- 📊 **Data-driven Tests** - Comprehensive data validation (Chrome, headless)
- 📊 **Deploy Allure Report** - Generates and deploys test reports to GitHub Pages (main branch only)
- 📢 **Notification** - Sends test results summary

#### 2. Pull Request Validation (`.github/workflows/pr-tests.yml`)
**Triggers:** Pull requests

**Jobs:**
- 🔍 **TypeScript Type Check** - Validates code quality
- 🧪 **Smoke Tests** - Quick validation (Chrome, headless)
- 📊 **Upload Artifacts** - Allure results and screenshots
- 💬 **PR Comment** - Posts test results to PR

#### 3. Scheduled Regression Tests (`.github/workflows/scheduled-tests.yml`)
**Triggers:** Weekly schedule (Monday 7 AM VN time) + Manual dispatch

**Jobs:**
- 🕕 **Regression Test Run** - Full test suite (Chrome, headless)
- 📊 **Upload Artifacts** - Allure results and screenshots
- 📢 **Notify Results** - Test completion summary

### CI/CD Features
- ✅ **Optimized for Chrome** - Stable, fast execution
- ✅ **Headless mode** - No GUI dependencies
- ✅ **Parallel execution** - Faster test completion
- ✅ **Artifact management** - Test results and screenshots
- ✅ **Allure reporting** - Detailed test reports
- ✅ **Automatic deployment** - Reports published to GitHub Pages
- ✅ **PR integration** - Automated validation and comments

## 🧪 Test Scenarios

### 1. Valid Login Tests
- Standard user login
- Performance glitch user login
- Verify successful redirect to products page
- Verify page title and products display

### 2. Invalid Login Tests
- Invalid username/password combinations
- Wrong password with valid username
- Verify error messages display correctly

### 3. Locked User Tests
- Locked out user login attempt
- Verify specific error message

### 4. Empty Field Tests
- Empty username
- Empty password
- Both fields empty
- Verify appropriate error messages

### 5. Logout Tests
- Successful logout flow
- Verify redirect to login page

## 📊 Data-driven Testing

### JSON Data Format
```json
{
  "validUsers": [
    {
      "username": "standard_user",
      "password": "secret_sauce",
      "expectedResult": "success",
      "description": "Standard user with valid credentials"
    }
  ],
  "invalidUsers": [
    {
      "username": "invalid_user",
      "password": "wrong_password",
      "expectedResult": "error",
      "expectedErrorMessage": "Epic sadface: Username and password do not match any user in this service"
    }
  ]
}
```

### CSV Data Format
```csv
username,password,expectedResult,expectedErrorMessage,description
standard_user,secret_sauce,success,,Standard user with valid credentials
invalid_user,wrong_password,error,Epic sadface: Username and password do not match any user in this service,Invalid credentials
```

## 🔧 Page Object Model (TypeScript)

### Base Page Class
```typescript
export default class Page {
    async open(path: string): Promise<void> {
        if (path.startsWith('http')) {
            return browser.url(path);
        }
        return browser.url(`https://www.saucedemo.com/${path}`);
    }
}
```

### Login Page Object
```typescript
import Page from '../base/page';
import CONSTANTS from '../../utils/constants';

export default class SauceDemoLoginPage extends Page {
    get usernameInput(): ChainablePromiseElement<WebdriverIO.Element> {
        return $(CONSTANTS.SELECTORS.LOGIN.USERNAME);
    }
    
    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.btnLogin.click();
    }
}
```

## 🎛️ Configuration

### WebdriverIO Config (TypeScript)
- **Framework**: Cucumber
- **Language**: TypeScript
- **Browser**: Chrome
- **Timeout**: 10 seconds
- **Reporters**: Spec + Allure
- **Parallel Execution**: 3 instances
- **Hooks**: Before/After each scenario

### TypeScript Configuration
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "types": ["node", "@wdio/globals/types"]
  }
}
```

### Constants (TypeScript)
All selectors and URLs are centralized in `utils/constants.ts`:
```typescript
const CONSTANTS = {
    URLS: {
        SAUCEDEMO_LOGIN: 'https://www.saucedemo.com/'
    },
    SELECTORS: {
        LOGIN: {
            USERNAME: '#user-name',
            PASSWORD: '#password'
        }
    }
};

export default CONSTANTS;
```

## 🧰 Utilities (TypeScript)

### Helper Functions
- `readJsonData(filePath: string)` - Read test data from JSON files
- `readCsvData(filePath: string)` - Read test data from CSV files
- `generateRandomString(length?: number)` - Generate random strings
- `waitForElement(element: Element, timeout?: number)` - Wait for element with timeout

### Type Definitions
Custom TypeScript interfaces in `types/index.ts`:
```typescript
export interface LoginCredentials {
    username: string;
    password: string;
}

export interface LoginTestData {
    username: string;
    password: string;
    expectedResult: string;
    expectedErrorMessage: string;
    description: string;
}
```

## 🏷️ Test Tags

- `@smoke` - Critical functionality tests (used in CI/CD)
- `@negative` - Negative test scenarios
- `@data-driven` - Data-driven tests (used in CI/CD)
- `@logout` - Logout functionality tests

### Modern Cucumber Tags Syntax
The project uses the modern `--cucumberOpts.tags` syntax instead of deprecated `tagExpression`:
```bash
# Modern syntax (current)
npm run test:ci:smoke --cucumberOpts.tags='@smoke'

# Deprecated syntax (avoid)
npm run test:smoke --cucumberOpts.tagExpression='@smoke'
```

## 📈 Best Practices

1. **TypeScript**: Use type safety for better code quality and IDE support
2. **Page Object Model**: Separate page logic from test logic
3. **Constants**: Centralize selectors and URLs
4. **Data-driven**: Use external data files for test data
5. **Hooks**: Use Before/After hooks for setup and cleanup
6. **Error Handling**: Proper error handling and reporting
7. **Screenshots**: Take screenshots on test failures
8. **Allure Reporting**: Generate detailed test reports with screenshots
9. **Parallel Execution**: Run tests in parallel for faster execution
10. **Type Definitions**: Define custom interfaces for better maintainability
11. **CI/CD Optimization**: Use relative paths and modern syntax for cross-platform compatibility
12. **Chrome-focused Testing**: Optimize for Chrome for stable CI/CD execution
13. **Modern Cucumber Syntax**: Use `tags` instead of deprecated `tagExpression`

## 🐛 Troubleshooting

### Common Issues
1. **Element not found**: Check selectors in constants.ts
2. **TypeScript errors**: Run `npm run type-check` to identify type issues
3. **Timeout errors**: Increase timeout values in config
4. **Data file errors**: Verify JSON/CSV format
5. **Browser issues**: Ensure Chrome is installed and updated
6. **Allure report issues**: Ensure allure-results directory exists
7. **CI/CD path errors**: Use relative paths in cucumberOpts.require
8. **Deprecated warnings**: Use `--cucumberOpts.tags` instead of `tagExpression`
9. **Missing Allure CLI**: Install with `npm install --save-dev allure-commandline`

### Debug Mode
```bash
# Run with debug logs
DEBUG=* npm test

# TypeScript compilation check
npm run type-check

# Build and check for errors
npm run build
```

### Disk Space Management
```bash
# Clean up Allure reports (saves ~10-15MB)
npm run allure:clean

# Clean up screenshots
rm -rf screenshots/*

# Check disk usage
du -sh allure-results allure-report screenshots/
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

