# 🔧 Custom Helper trong WebdriverIO - Tóm tắt

## 📋 **Custom Helper là gì?**

Custom Helper trong WebdriverIO là các hàm tiện ích được tạo ra để:
- **Tái sử dụng code** giữa các test cases
- **Đóng gói logic phức tạp** thành các hàm đơn giản
- **Cải thiện maintainability** của test code
- **Tăng tính nhất quán** trong cách viết tests

## 🚀 **Cách hoạt động**

WebdriverIO tự động load các helper files và inject chúng vào global scope, có thể sử dụng trực tiếp trong tests.

## 🛠️ **Các Custom Helper đã tạo**

### **1. Element Interaction Helpers**
- `waitForElementVisible(selector, timeout)` - Chờ element hiển thị
- `waitForElementClickable(selector, timeout)` - Chờ element có thể click
- `safeClick(selector, retries)` - Click an toàn với retry
- `safeType(selector, text, retries)` - Nhập text an toàn

### **2. Verification Helpers**
- `verifyElementText(selector, expectedText, options)` - Verify text
- `verifyPageTitle(expectedTitle, timeout)` - Verify page title
- `verifyUrlContains(expectedUrlPart, timeout)` - Verify URL
- `verifyElementCount(selector, expectedCount)` - Verify số lượng elements

### **3. Utility Helpers**
- `takeScreenshot(name, fullPage)` - Chụp screenshot
- `generateRandomString(length, includeNumbers)` - Tạo random string
- `generateRandomEmail(domain)` - Tạo random email
- `scrollToElement(selector, alignToTop)` - Scroll đến element

### **4. Browser Management Helpers**
- `clearBrowserData()` - Clear cookies và storage
- `setViewportSize(width, height)` - Set viewport size
- `waitForNetworkIdle(timeout)` - Chờ network idle
- `waitForCondition(condition, timeout, message)` - Chờ điều kiện tùy chỉnh

## 💡 **Ví dụ sử dụng**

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

## 🎯 **Lợi ích**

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

## 📁 **Files đã tạo**

```
utils/
├── helpers.ts              # Custom Helper functions (276 lines)
├── custom-helpers.ts        # WebdriverIO registration
└── constants.ts            # Constants và selectors

tests/
├── steps/
│   └── custom-helper-example.steps.ts  # Ví dụ sử dụng (160 lines)
└── features/
    └── custom-helper-demo.feature      # Demo scenarios (30 lines)

docs/
└── CUSTOM_HELPER_GUIDE.md  # Documentation chi tiết (400+ lines)
```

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
});
```

### **2. Integration Tests**
```typescript
// tests/integration/helper-integration.test.ts
describe('CustomHelper Integration', () => {
    test('safeClick should work with retry mechanism', async () => {
        await CustomHelper.safeClick('#login-button');
        await expect(browser).toHaveUrlContaining('/inventory');
    });
});
```

## 📊 **Kết quả**

### **✅ Đã hoàn thành:**
1. **Tạo Custom Helper class** với 20+ utility functions
2. **Cấu hình WebdriverIO** để load helpers
3. **Tạo step definitions** với ví dụ sử dụng
4. **Tạo feature file** để demo
5. **Tạo documentation** chi tiết
6. **Cấu hình CI/CD** để test helpers

### **📈 Thống kê:**
- **Custom Helper functions**: 20+
- **Lines of code**: 500+
- **Documentation**: 400+ lines
- **Test scenarios**: 6 scenarios
- **Step definitions**: 10+ steps

## 🚀 **Cách sử dụng**

### **1. Trong Step Definitions**
```typescript
import CustomHelper from '../../utils/helpers';

Given(/^I am on login page$/, async () => {
    await CustomHelper.waitForElementVisible('#username');
    await CustomHelper.verifyPageTitle('Swag Labs');
});
```

### **2. Trong Page Objects**
```typescript
import CustomHelper from '../utils/helpers';

class LoginPage {
    async login(username: string, password: string) {
        await CustomHelper.safeType('#username', username);
        await CustomHelper.safeType('#password', password);
        await CustomHelper.safeClick('#login-button');
    }
}
```

### **3. Trong Test Hooks**
```typescript
import CustomHelper from '../utils/helpers';

Before(async () => {
    await CustomHelper.clearBrowserData();
    await CustomHelper.setViewportSize(1920, 1080);
});
```

## 📝 **Kết luận**

Custom Helper trong WebdriverIO là một công cụ mạnh mẽ để:
- **Tăng productivity** của QA team
- **Cải thiện code quality** và maintainability
- **Giảm thời gian** viết và debug tests
- **Tăng tính nhất quán** trong test automation

Sử dụng Custom Helper đúng cách sẽ giúp dự án test automation trở nên **professional** và **scalable** hơn.

## 🔗 **Tài liệu tham khảo**

- [WebdriverIO Custom Commands](https://webdriver.io/docs/customcommands)
- [WebdriverIO Services](https://webdriver.io/docs/services)
- [WebdriverIO Configuration](https://webdriver.io/docs/configuration)
- [TypeScript với WebdriverIO](https://webdriver.io/docs/typescript)


