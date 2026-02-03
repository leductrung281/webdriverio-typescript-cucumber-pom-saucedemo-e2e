# 🚀 GitHub Actions CI/CD Setup Guide

## 📋 Overview
Dự án này đã được cấu hình với GitHub Actions để tự động hóa quá trình testing và deployment. Dưới đây là hướng dẫn chi tiết về các workflow đã được setup.

## 🔧 Workflows Available

### 1. **CI/CD Pipeline** (`.github/workflows/ci-cd.yml`)
**Trigger**: Push to main/develop branches, Pull Requests, Daily schedule
**Jobs**:
- 🔍 TypeScript Type Check
- 🏗️ Build TypeScript
- 🧪 Smoke Tests (Critical functionality)
- 🧪 Full Test Suite
- 📊 Data-driven Tests
- ⚡ Parallel Tests (Performance)
- 📊 Deploy Allure Report to GitHub Pages
- 📢 Notification

### 2. **Scheduled Tests** (`.github/workflows/scheduled-tests.yml`)
**Trigger**: Daily at 6:00 AM UTC (1:00 PM Vietnam time), Manual dispatch
**Purpose**: Chạy smoke tests hàng ngày để đảm bảo ứng dụng hoạt động ổn định

### 3. **Pull Request Tests** (`.github/workflows/pr-tests.yml`)
**Trigger**: Pull Request events (opened, synchronize, reopened)
**Purpose**: Validate code changes trước khi merge
**Features**:
- TypeScript type checking
- Build validation
- Smoke tests
- Automatic PR comments with results

## 🚀 Setup Instructions

### Step 1: Enable GitHub Pages
1. Vào repository Settings
2. Scroll xuống section "Pages"
3. Under "Source", chọn "GitHub Actions"
4. Allure reports sẽ được deploy tự động

### Step 2: Configure Repository Secrets (Optional)
Nếu cần thiết, thêm các secrets sau trong repository Settings > Secrets and variables > Actions:

```bash
# Optional: Nếu cần custom Chrome version
CHROME_VERSION=latest

# Optional: Nếu cần custom Node version
NODE_VERSION=18

# Optional: Nếu cần deploy to external service
DEPLOY_TOKEN=your_deploy_token
```

### Step 3: Test the Setup
1. Push code lên branch `main` hoặc `develop`
2. Tạo Pull Request để test PR workflow
3. Kiểm tra Actions tab để xem workflows chạy

## 📊 Test Results & Reports

### Allure Reports
- **Location**: GitHub Pages (sau khi enable)
- **URL**: `https://yourusername.github.io/repository-name/allure-report`
- **Retention**: 30 days
- **Features**: Screenshots, step-by-step execution, test trends

### Artifacts
- **Allure Results**: Raw test data (30 days retention)
- **Screenshots**: Failed test screenshots (7 days retention)
- **Build Artifacts**: TypeScript build output (7 days retention)

## 🎯 Test Categories

### Smoke Tests (`@smoke`)
- Critical functionality tests
- Chạy đầu tiên trong pipeline
- Fail fast nếu có lỗi nghiêm trọng

### Negative Tests (`@negative`)
- Test các trường hợp lỗi
- Validate error handling

### Data-driven Tests (`@data-driven`)
- Test với nhiều bộ data khác nhau
- Validate với JSON/CSV data

### Parallel Tests
- Chạy tests song song để tăng tốc độ
- Max 3 instances

## 🔧 Customization

### Thay đổi Schedule
Sửa file `.github/workflows/scheduled-tests.yml`:
```yaml
schedule:
  - cron: '0 6 * * *'  # 6:00 AM UTC daily
```

### Thêm Browser Support
Sửa matrix trong workflows:
```yaml
strategy:
  matrix:
    browser: [chrome, firefox, safari]
```

### Custom Test Commands
Thêm script mới trong `package.json`:
```json
{
  "scripts": {
    "test:custom": "wdio run ./config/wdio.conf.ts --cucumberOpts.tagExpression='@custom'"
  }
}
```

## 📈 Monitoring & Alerts

### Success Metrics
- ✅ All tests passing
- ✅ TypeScript compilation successful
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

# Run tests locally
npm test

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

## 🔗 Useful Links

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [WebdriverIO Documentation](https://webdriver.io/)
- [Allure Framework](https://allurereport.org/)
- [Cucumber BDD](https://cucumber.io/)

---

**Note**: Workflows này được thiết kế để chạy trên Ubuntu runners. Nếu cần Windows/macOS, hãy thay đổi `runs-on` trong các jobs.
# CI Smoke Trigger 2025-10-17 09:22:33
