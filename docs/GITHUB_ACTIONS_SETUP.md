# 🚀 Hướng dẫn Setup GitHub Actions cho WebdriverIO Automation Test

## 📋 Tổng quan
Dự án này đã được cấu hình đầy đủ với GitHub Actions để tự động hóa quá trình testing và deployment. Dưới đây là hướng dẫn chi tiết để setup và sử dụng.

## 🔧 Các Workflow đã được tạo

### 1. **CI/CD Pipeline** (`.github/workflows/ci-cd.yml`)
- **Kích hoạt**: Push vào main/develop, Pull Request, Schedule hàng ngày
- **Chức năng**: 
  - TypeScript type checking
  - Build validation
  - Smoke tests (critical functionality)
  - Full test suite
  - Data-driven tests
  - Parallel tests
  - Deploy Allure reports lên GitHub Pages
  - Notification

### 2. **Scheduled Tests** (`.github/workflows/scheduled-tests.yml`)
- **Kích hoạt**: Hàng ngày lúc 6:00 AM UTC (1:00 PM Vietnam time)
- **Chức năng**: Chạy smoke tests để monitor stability

### 3. **Pull Request Tests** (`.github/workflows/pr-tests.yml`)
- **Kích hoạt**: Pull Request events
- **Chức năng**: Validate code changes và comment kết quả vào PR

## 🚀 Hướng dẫn Setup

### Bước 1: Enable GitHub Pages
1. Vào repository **Settings**
2. Scroll xuống section **"Pages"**
3. Under **"Source"**, chọn **"GitHub Actions"**
4. Allure reports sẽ được deploy tự động tại: `https://yourusername.github.io/repository-name/allure-report`

### Bước 2: Test Workflows
1. **Push code** lên branch `main` hoặc `develop`
2. **Tạo Pull Request** để test PR workflow
3. **Kiểm tra Actions tab** để xem workflows chạy

### Bước 3: Monitor Results
- **Allure Reports**: GitHub Pages
- **Test Artifacts**: Actions tab > Artifacts
- **Screenshots**: Upload khi test fail

## 📊 Cấu hình Test Categories

### Smoke Tests (`@smoke`)
```gherkin
@smoke @login
Scenario: Successful login with valid credentials
```

### Negative Tests (`@negative`)
```gherkin
@negative @login
Scenario: Failed login with invalid credentials
```

### Data-driven Tests (`@data-driven`)
```gherkin
@data-driven
Scenario: Login with various user credentials
```

## 🔧 Scripts mới trong package.json

### CI/CD Scripts
```bash
# CI-specific test commands
npm run test:ci              # Chạy tests với CI config
npm run test:ci:smoke        # Smoke tests cho CI
npm run test:ci:parallel     # Parallel tests cho CI
npm run test:ci:data-driven # Data-driven tests cho CI

# CI workflow commands
npm run ci:test              # Type-check + Build + Smoke tests
npm run ci:full              # Type-check + Build + Full tests
npm run ci:parallel          # Type-check + Build + Parallel tests
npm run ci:data-driven       # Type-check + Build + Data-driven tests
```

## 🎯 CI/CD Optimizations

### WebdriverIO CI Config (`config/wdio.ci.conf.ts`)
- **Headless mode**: Tự động enable trong CI
- **Reduced instances**: 2 thay vì 3 để tiết kiệm resources
- **Increased timeouts**: Phù hợp với CI environment
- **Fail fast**: Dừng ngay khi có lỗi
- **Optimized logging**: Giảm log verbosity

### Chrome Options cho CI
```typescript
'goog:chromeOptions': {
    args: [
        '--headless',
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--disable-extensions',
        '--window-size=1920,1080'
    ]
}
```

## 📈 Monitoring & Alerts

### Success Metrics
- ✅ TypeScript compilation successful
- ✅ All tests passing
- ✅ Allure reports generated
- ✅ No critical errors

### Failure Scenarios
- ❌ TypeScript compilation errors
- ❌ Test failures
- ❌ Browser setup issues
- ❌ Dependency installation problems

## 🛠️ Troubleshooting

### Common Issues

1. **Chrome Setup Failed**
   ```yaml
   - name: 🌐 Setup Chrome
     uses: browser-actions/setup-chrome@v1
     with:
       chrome-version: 'latest'
   ```

2. **Node.js Cache Issues**
   ```yaml
   - name: 📦 Setup Node.js
     uses: actions/setup-node@v4
     with:
       node-version: '18'
       cache: 'npm'
   ```

3. **Allure Report Generation Failed**
   ```bash
   npm run allure:generate
   ```

### Debug Commands
```bash
# Check TypeScript compilation
npm run type-check

# Run tests locally với CI config
npm run test:ci

# Generate Allure report locally
npm run allure:generate
npm run allure:open
```

## 📝 Best Practices

1. **Always run type-check trước khi chạy tests**
2. **Sử dụng smoke tests để fail fast**
3. **Upload artifacts cho debugging**
4. **Comment PR với test results**
5. **Schedule tests để monitor stability**
6. **Sử dụng CI-specific config cho CI environment**

## 🔗 Useful Commands

### Local Development
```bash
# Development
npm test                    # Run all tests
npm run test:smoke          # Run smoke tests
npm run test:parallel       # Run parallel tests
npm run allure:serve        # Serve Allure report

# CI Simulation
npm run ci:test             # Simulate CI pipeline
npm run test:ci:smoke       # Run smoke tests với CI config
```

### CI/CD Commands
```bash
# GitHub Actions sẽ tự động chạy:
npm run ci:install          # npm ci
npm run type-check          # TypeScript check
npm run build               # Build TypeScript
npm run test:ci:smoke       # Smoke tests
npm run allure:generate     # Generate reports
```

## 📊 Test Results & Reports

### Allure Reports
- **Location**: GitHub Pages
- **URL**: `https://yourusername.github.io/repository-name/allure-report`
- **Retention**: 30 days
- **Features**: Screenshots, step-by-step execution, test trends

### Artifacts
- **Allure Results**: Raw test data (30 days retention)
- **Screenshots**: Failed test screenshots (7 days retention)
- **Build Artifacts**: TypeScript build output (7 days retention)

## 🎯 Next Steps

1. **Push code** lên GitHub repository
2. **Enable GitHub Pages** trong Settings
3. **Test workflows** bằng cách tạo PR
4. **Monitor results** trong Actions tab
5. **Customize** workflows theo nhu cầu

---

**Lưu ý**: Workflows này được thiết kế để chạy trên Ubuntu runners. Nếu cần Windows/macOS, hãy thay đổi `runs-on` trong các jobs.

**Support**: Nếu có vấn đề, hãy kiểm tra logs trong Actions tab hoặc tạo issue trong repository.


