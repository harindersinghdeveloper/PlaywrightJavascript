# Playwright UI Test Automation Framework

A robust, scalable UI test automation framework built with Playwright and TypeScript.

## Features

- **Page Object Model (POM)** - Maintainable, reusable page objects
- **Multi-Environment Support** - Dev, Staging, Production configs
- **Cross-Browser Testing** - Chrome, Firefox, Safari
- **Parallel Execution** - Fast test runs
- **Custom Fixtures** - Extended Playwright fixtures
- **API Integration** - Combined UI + API testing
- **Visual Regression** - Screenshot comparison
- **Comprehensive Reporting** - HTML, JSON, Allure reports
- **CI/CD Ready** - Azure DevOps pipeline included

## Quick Start

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install

# Run tests
npm test

# Open UI mode
npm run test:ui
```

## Documentation

See [SETUP.md](./SETUP.md) for detailed setup instructions.

## Project Structure

```
src/
├── config/      # Environment configs
├── pages/       # Page Objects
├── utils/       # Helpers
└── fixtures/    # Test fixtures

tests/
├── login/       # Login tests
├── dashboard/   # Dashboard tests
└── example/     # Example tests
```

## Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:headed` | Run with browser visible |
| `npm run test:ui` | Interactive UI mode |
| `npm run test:smoke` | Run smoke tests |
| `npm run report` | View HTML report |

## Contributing

1. Create feature branch
2. Write tests with appropriate tags (@smoke, @regression)
3. Follow Page Object Model pattern
4. Run lint: `npm run lint`
5. Submit PR

---

*AI assisted development*
