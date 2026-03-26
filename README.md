# FSD Practical-2: CI/CD with GitHub Actions

This project includes automated CI/CD pipeline using GitHub Actions for testing, linting, and code quality checks.

## Project Setup

### Prerequisites
- Node.js 18.x or 20.x
- npm

### Installation
```bash
npm install
```

### Available Scripts

- `npm start` - Start the application
- `npm run dev` - Start with nodemon (auto-restart)
- `npm test` - Run tests
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Check code with ESLint
- `npm run lint:fix` - Auto-fix linting issues
- `npm run format` - Format code with Prettier

## CI/CD Pipeline

The GitHub Actions workflow is configured in `.github/workflows/ci.yml` and runs on:
- **Triggers**: Push to `main` or `develop` branches, and all Pull Requests
- **Tests**: Runs on Node.js 18.x and 20.x
- **Steps**:
  1. Install dependencies
  2. Run ESLint for code quality
  3. Run Jest tests
  4. Generate coverage report
  5. Upload coverage to Codecov

### Workflow File Location
`.github/workflows/ci.yml`

## Configuration Files

- **`.eslintrc.json`** - ESLint configuration for code linting
- **`.prettierrc.json`** - Prettier configuration for code formatting
- **`jest.config.json`** - Jest configuration for testing
- **`package.json`** - Project dependencies and scripts

## How to Use

### Local Development
1. Clone the repository
2. Run `npm install`
3. Run `npm run dev` to start development server
4. Make changes and commit

### GitHub Actions Automation
Once you push to GitHub:
1. GitHub Actions automatically runs the CI pipeline
2. Tests run on multiple Node.js versions
3. Code is checked with ESLint
4. Coverage reports are uploaded to Codecov
5. PR reviews show test results

### Enabling Codecov Integration (Optional)
1. Go to [codecov.io](https://codecov.io) and sign in with GitHub
2. Enable the repository
3. Coverage reports will automatically appear on PRs

## Troubleshooting

### Tests Failing Locally?
```bash
npm test -- --verbose
```

### Linting Issues?
```bash
npm run lint:fix
```

### Need to Update Dependencies?
```bash
npm update
npm audit fix
```

## Next Steps

1. **Push to GitHub**: Initialize git and push your code
2. **Check Actions**: Visit your GitHub repo's "Actions" tab
3. **Monitor PR Checks**: Future PRs will automatically run the pipeline
4. **Add More Workflows**: Consider adding deployment workflows for production

---

**CI/CD Status Badge** (add to README after first successful run):
```markdown
![CI/CD](https://github.com/YOUR-USERNAME/YOUR-REPO/actions/workflows/ci.yml/badge.svg)
```
