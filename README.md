# E-Commerce Fake Store App

This app is not linked to a live demo: it needs its own backend, and that backend (e-commerce-serverside.vercel.app) is no longer deployed, so the hosted build stops at the login screen. Run it locally against a backend to use it.

An e-commerce web application powered by the Fake Store API, built with Angular 19 and PrimeNG.

## Screenshots

The public screens, annotated. The images live in `docs/screenshots`.

| | |
|:--:|:--:|
| <img src="docs/screenshots/login-page.png" alt="Sign in with email and password." width="420"> | <img src="docs/screenshots/register-page.png" alt="Name, email and password above Submit." width="420"> |

## Technologies Used

- **Angular 19** (`@angular/core`, `@angular/router`, `@angular/forms`, `@angular/animations`)
- **TypeScript** (~5.7.2)
- **PrimeNG 19** (`primeng`, `@primeng/themes`, `primeicons`) & **PrimeFlex 4**
- **RxJS** (~7.8.0)
- **SweetAlert2** (`sweetalert2`)
- **ngx-spinner** (`ngx-spinner`)
- **Karma & Jasmine** (unit testing)

## Project Structure

- `src/` — Angular application source code (components, services, routes, styles)
- `public/` — Static public assets
- `angular.json` — Angular CLI workspace configuration
- `package.json` — Project dependencies and npm scripts

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   Navigate to `http://localhost:4200/` in your browser.

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Run unit tests:**
   ```bash
   npm test
   ```
