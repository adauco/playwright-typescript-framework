# Playwright TypeScript Test Automation Framework

## Project Overview

A scalable end-to-end UI test automation framework developed using TypeScript and Playwright, demonstrating modern software quality engineering practices.

The project's objective is to implement a maintainable, reusable and extensible automation framework that covers functional testing, cross-browser compatibility, network mocking and continuous integration.

**Application under test:** [SauceDemo](https://www.saucedemo.com/)

## Technologies and Tools

- **TypeScript** — Type-safe programming language.
- **Playwright** — UI automation and end-to-end testing.
- **Node.js and npm** — Runtime and dependency management.
- **IntelliJ IDEA** — Development environment.
- **Git and GitHub** — Source control and repository management.
- **GitHub Actions** — Continuous integration.
- **Playwright HTML Reporter** — Test execution reporting.

## Implemented Concepts

- Page Object Model (POM).
- Custom fixtures and dependency injection.
- Data-driven and parameterized testing.
- Positive and negative testing.
- Advanced locators and locator chaining.
- Automatic waiting and retrying assertions.
- Asynchronous programming with async/await.
- Test isolation and parallel execution.
- Cross-browser compatibility testing.
- Network interception and response mocking.
- End-to-end user journeys.
- Test reporting and debugging.
- Continuous integration.

## Framework Architecture

| Directory | Responsibility |
|---|---|
| `tests/` | Automated test scenarios and assertions. |
| `pages/` | Page objects, locators and UI interactions. |
| `fixtures/` | Reusable test setup and dependencies. |
| `test-data/` | Centralized test data. |
| `.github/workflows/` | Continuous integration configuration. |
| `playwright.config.ts` | Framework execution settings. |

## Test Coverage

| Functional Area | Test Cases |
|---|---:|
| Login and authentication | 5 |
| Product inventory | 4 |
| Product sorting | 2 |
| Shopping cart | 3 |
| Network failures and mocking | 2 |
| End-to-end checkout | 1 |
| **Total** | **17** |

The framework supports Chromium, Firefox and WebKit, providing 51 test executions across the three browser projects.

## Installation

- `npm ci`
- `npx playwright install`

## Test Execution

| Command | Description |
|---|---|
| `npx playwright test` | Run all tests. |
| `npx playwright test --ui` | Launch interactive UI mode. |
| `npx playwright test --headed` | Run tests with visible browsers. |
| `npx playwright test --debug` | Execute tests in debug mode. |
| `npx playwright test --project=chromium` | Run Chromium tests only. |
| `npx playwright test --workers=4` | Execute tests with up to four workers. |
| `npx playwright show-report` | Display the HTML test report. |

## Continuous Integration

The project includes a GitHub Actions workflow configured to install dependencies, execute automated tests and publish test report artifacts on supported pushes and pull requests.

## Author

Juan Quezada — Software Development Engineer in Test (SDET).