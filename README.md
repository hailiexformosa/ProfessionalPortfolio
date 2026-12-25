# Hailie Formosa — Professional Developer Portfolio

## Project Overview

A professional developer portfolio designed to showcase my technical skills, creative abilities and software development projects.

The portfolio is being developed as part of the Advanced Front-End Development unit at MCAST.

**Student:** Hailie Formosa  
**Unit:** Advanced Front-End Development  
**Unit Code:** ITMSD-606-2311  
**Academic Year:** 2026/2027  
**Project Status:** In Development

## Project Objectives

- Develop a responsive and accessible professional portfolio.
- Implement reusable React components using TypeScript.
- Implement client-side routing and dynamic project pages.
- Manage application state using Redux Toolkit.
- Provide light and dark themes.
- Implement an interactive project gallery and contact form.
- Document reusable components using Storybook.
- Implement automated component testing.
- Measure and evaluate application performance.
- Deploy a production-ready web application.

## Technology Stack

| Technology            | Version |
| --------------------- | ------- |
| React                 | 19.3.1  |
| TypeScript            | 6.0.3   |
| Vite                  | 8.4.6   |
| Vite React Plugin     | 6.4.0   |
| Redux Toolkit         | 2.17.0  |
| React Redux           | 9.3.3   |
| React Router DOM      | 7.18.8  |
| Material UI           | 9.6.0   |
| Storybook             | 11.1.0  |
| Vitest                | 5.1.2   |
| React Testing Library | 16.3.3  |
| ESLint                | 10.17.0 |
| Prettier              | 3.10.3  |
| Node.js               | 24.11.1 |
| npm                   | 11.6.2  |

## Installation

Install the project dependencies:

```bash
npm ci
```

Install the Chromium browser required for Storybook browser testing:

```bash
npx playwright install chromium
```

Start the development server:

```bash
npm run dev
```

## Available Commands

| Command                 | Description                         |
| ----------------------- | ----------------------------------- |
| npm run dev             | Start the development server        |
| npm run build           | Generate the production build       |
| npm run preview         | Preview the production build        |
| npm run lint            | Check code quality                  |
| npm run format          | Format project files                |
| npm run format:check    | Verify formatting                   |
| npm test                | Run unit and component tests        |
| npm run test:watch      | Run unit tests in watch mode        |
| npm run storybook       | Start Storybook                     |
| npm run test:storybook  | Run Storybook browser tests         |
| npm run build-storybook | Generate the static Storybook build |

## React Compiler Configuration

React Compiler is not enabled in the current project configuration.

The project was initialised using the React and TypeScript template provided by Vite. The installed template uses `@vitejs/plugin-react` rather than the SWC plugin.

The Vite configuration uses:

```typescript
plugins: [react()]
```

No React Compiler integration has been configured.

React Compiler will remain disabled during both baseline and optimised performance measurements to ensure a consistent comparison when evaluating manual React optimisation techniques.

## Testing Configuration

Vitest is configured with two independent testing projects:

- **Unit:** Uses jsdom and React Testing Library for unit and component testing.
- **Storybook:** Uses Playwright and Chromium for browser-based component testing.

Initial configuration validation:

| Validation              | Result                                        |
| ----------------------- | --------------------------------------------- |
| Unit smoke test         | 1/1 passed                                    |
| Storybook starter tests | 8/8 passed                                    |
| ESLint                  | Passed                                        |
| Prettier                | Passed                                        |
| Production build        | Passed                                        |
| Storybook build         | Passed with a non-blocking chunk-size warning |

These results verify the initial development environment. Application-specific tests will be added during development.

## Code Quality

ESLint is used to identify programming errors and maintain code quality. Prettier provides consistent code formatting.

Generated files, dependencies, testing reports and local environment files are excluded from version control through `.gitignore`.

## Development Status

- [x] Project initialisation
- [x] Dependency installation
- [x] ESLint and Prettier configuration
- [x] Storybook configuration
- [x] Vitest and React Testing Library configuration
- [x] Initial testing and build verification
- [x] Gitignore configuration
- [ ] Portfolio design
- [ ] Routing and navigation
- [ ] Redux state management
- [ ] Project gallery
- [ ] Contact form
- [ ] React showcase projects
- [ ] Reusable component documentation
- [ ] Application-specific testing
- [ ] Performance evaluation
- [ ] Accessibility and security review
- [ ] Production deployment

## AI-Assisted Development

AI-assisted tools are used to support learning, planning, configuration, debugging and implementation guidance. Suggested changes are reviewed and tested to ensure that the implementation is understood and can be justified during the assignment presentation.

## Author

Hailie Formosa - Creative Computing Student
