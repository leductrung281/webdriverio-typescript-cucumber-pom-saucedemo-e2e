# 🔧 Custom Helper trong WebdriverIO

## 📋 **Tổng quan**

Custom Helper trong WebdriverIO là các hàm tiện ích được tạo ra để:
- **Tái sử dụng code** giữa các test cases
- **Đóng gói logic phức tạp** thành các hàm đơn giản
- **Cải thiện maintainability** của test code
- **Tăng tính nhất quán** trong cách viết tests

## 🚀 **Cách hoạt động**

WebdriverIO tự động load các helper files và inject chúng vào global scope, có thể sử dụng trực tiếp trong tests.

## 📁 **Cấu trúc file**

```
utils/
├── helpers.ts              # Custom Helper functions
├── custom-helpers.ts        # WebdriverIO registration
└── constants.ts            # Constants và selectors

tests/
├── step-definitions/
│   └── custom-helper-example.steps.ts  # Ví dụ sử dụng
└── features/
    └── custom-helper-demo.feature      # Demo scenarios
```

## 🛠️ **Các Custom Helper có sẵn**

### **1. Element Interaction Helpers**

#### `waitForElementVisible(selector, timeout)`
```typescript
// Chờ element hiển thị với timeout tùy chỉnh
await CustomHelper.waitForElementVisible('#username', 15000);
```

#### `waitForElementClickable(selector, timeout)`
```typescript
// Chờ element có thể click được
await CustomHelper.waitForElementClickable('#login-button');
```

#### `safeClick(selector, retries)`
```typescript
// Click an toàn với retry mechanism
await CustomHelper.safeClick('#submit-btn', 3);
```

#### `safeType(selector, text, retries)`
```typescript
// Nhập text an toàn với clear và retry
await CustomHelper.safeType('#password', 'secret123');
```

### **2. Verification Helpers**

#### `verifyElementText(selector, expectedText, options)`
```typescript
// Verify text với nhiều tùy chọn
await CustomHelper.verifyElementText('.title', 'Welcome');
await CustomHelper.verifyElementText('.error', 'Error', { caseSensitive: false });
```

#### `verifyPageTitle(expectedTitle, timeout)`
```typescript
// Verify page title
await CustomHelper.verifyPageTitle('Swag Labs');
```

#### `verifyUrlContains(expectedUrlPart, timeout)`
```typescript
// Verify URL chứa text cụ thể
await CustomHelper.verifyUrlContains('/inventory');
```

#### `verifyElementCount(selector, expectedCount)`
```typescript
// Verify số lượng elements
await CustomHelper.verifyElementCount('.product-item', 6);
```

### **3. Utility Helpers**

#### `takeScreenshot(name, fullPage)`
```typescript
// Chụp screenshot với tên tùy chỉnh
await CustomHelper.takeScreenshot('login-success');
await CustomHelper.takeScreenshot('full-page', true);
```

#### `generateRandomString(length, includeNumbers)`
```typescript
// Tạo random string
const randomId = CustomHelper.generateRandomString(8, true);
const randomName = CustomHelper.generateRandomString(10, false);
```

#### `generateRandomEmail(domain)`
```typescript
// Tạo random email
const email = CustomHelper.generateRandomEmail('test.com');
```

#### `scrollToElement(selector, alignToTop)`
```typescript
// Scroll đến element
await CustomHelper.scrollToElement('#footer');
await CustomHelper.scrollToElement('#header', false);
```

### **4. Browser Management Helpers**

#### `clearBrowserData()`
```typescript
// Clear cookies và storage
await CustomHelper.clearBrowserData();
```

#### `setViewportSize(width, height)`
```typescript
// Set viewport size
await CustomHelper.setViewportSize(1920, 1080);
```

#### `waitForNetworkIdle(timeout)`
```typescript
// Chờ network idle
await CustomHelper.waitForNetworkIdle(5000);
```

#### `waitForCondition(condition, timeout, message)`
```typescript
// Chờ điều kiện tùy chỉnh
await CustomHelper.waitForCondition(
    async () => (await $$('.loading')).length === 0,
    10000,
    'Loading did not complete'
);
```

## 💡 **Ví dụ sử dụng trong Step Definitions**

### **Cách 1: Import và sử dụng**
```typescript
import CustomHelper from '../../utils/helpers';

Given(/^I login with valid credentials$/, async () => {
    await CustomHelper.safeType('#username', 'standard_user');
    await CustomHelper.safeType('#password', 'secret_sauce');
    await CustomHelper.safeClick('#login-button');
    await CustomHelper.verifyPageTitle('Swag Labs');
});
```

### **Cách 2: Sử dụng global scope**
```typescript
Given(/^I verify login success$/, async () => {
    await CustomHelper.waitForElementVisible('.inventory_container');
    await CustomHelper.verifyUrlContains('/inventory');
    await CustomHelper.takeScreenshot('login-success');
});
```

## 🎯 **Best Practices**

### **1. Naming Convention**
- Sử dụng `camelCase` cho function names
- Prefix với action: `waitFor`, `verify`, `safe`, `generate`
- Descriptive names: `waitForElementVisible` thay vì `waitVisible`

### **2. Error Handling**
- Luôn có timeout cho các operations
- Implement retry mechanism cho critical operations
- Provide meaningful error messages

### **3. Reusability**
- Tạo generic functions có thể dùng cho nhiều scenarios
- Accept parameters để customize behavior
- Return meaningful values

### **4. Documentation**
- Comment rõ ràng cho mỗi function
- Provide examples trong comments
- Document parameters và return values

## 🔧 **Cấu hình WebdriverIO**

### **1. Auto-compile TypeScript**
```typescript
// config/wdio.conf.ts
autoCompileOpts: {
    autoCompile: true,
    tsNodeOpts: {
        project: path.resolve(__dirname, '../tsconfig.json'),
        transpileOnly: true
    }
}
```

### **2. Load Custom Helpers**
```typescript
// utils/custom-helpers.ts
import CustomHelper from './helpers';

declare global {
    var CustomHelper: typeof CustomHelper;
}

global.CustomHelper = CustomHelper;
export default CustomHelper;
```

## 🧪 **Testing Custom Helpers**

### **1. Unit Tests**
```typescript
// tests/unit/helpers.test.ts
import CustomHelper from '../../utils/helpers';

describe('CustomHelper', () => {
    test('generateRandomString should return correct length', () => {
        const result = CustomHelper.generateRandomString(8);
        expect(result).toHaveLength(8);
    });
    
    test('generateRandomEmail should return valid email format', () => {
        const email = CustomHelper.generateRandomEmail('test.com');
        expect(email).toMatch(/^[a-zA-Z0-9]+@test\.com$/);
    });
});
```

### **2. Integration Tests**
```typescript
// tests/integration/helper-integration.test.ts
describe('CustomHelper Integration', () => {
    beforeEach(async () => {
        await browser.url('https://www.saucedemo.com/');
    });
    
    test('safeClick should work with retry mechanism', async () => {
        await CustomHelper.safeClick('#login-button');
        await expect(browser).toHaveUrlContaining('/inventory');
    });
});
```

## 📊 **Lợi ích của Custom Helper**

### **1. Code Reusability**
- Tái sử dụng logic phổ biến
- Giảm code duplication
- Consistent behavior across tests

### **2. Maintainability**
- Centralized logic dễ maintain
- Single point of change
- Easier debugging

### **3. Readability**
- Tests dễ đọc và hiểu
- Business logic rõ ràng
- Less technical details in tests

### **4. Reliability**
- Retry mechanisms
- Better error handling
- Consistent timeouts

## 🚀 **Advanced Usage**

### **1. Chaining Helpers**
```typescript
Given(/^I perform complete login flow$/, async () => {
    await CustomHelper
        .waitForElementVisible('#username')
        .then(() => CustomHelper.safeType('#username', 'standard_user'))
        .then(() => CustomHelper.safeType('#password', 'secret_sauce'))
        .then(() => CustomHelper.safeClick('#login-button'))
        .then(() => CustomHelper.verifyPageTitle('Swag Labs'));
});
```

### **2. Custom Helper với Parameters**
```typescript
// Tạo helper với nhiều options
static async smartWait(selector: string, options: {
    visible?: boolean;
    clickable?: boolean;
    timeout?: number;
    retries?: number;
} = {}): Promise<WebdriverIO.Element> {
    const { visible = true, clickable = false, timeout = 10000, retries = 3 } = options;
    
    for (let i = 0; i < retries; i++) {
        try {
            const element = await $(selector);
            if (visible) await element.waitForDisplayed({ timeout });
            if (clickable) await element.waitForClickable({ timeout });
            return element;
        } catch (error) {
            if (i === retries - 1) throw error;
            await browser.pause(1000);
        }
    }
}
```

## 📝 **Kết luận**

Custom Helper trong WebdriverIO là một công cụ mạnh mẽ để:
- **Tăng productivity** của QA team
- **Cải thiện code quality** và maintainability
- **Giảm thời gian** viết và debug tests
- **Tăng tính nhất quán** trong test automation

Sử dụng Custom Helper đúng cách sẽ giúp dự án test automation trở nên **professional** và **scalable** hơn.
