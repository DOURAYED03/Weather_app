# Weather App

An Angular application for exploring weather information. The repository also includes Leaflet and Chart.js dependencies, which can support map-based and chart-based weather experiences.

> Confirm the current screens and API integration in the running application before relying on specific feature claims.

## Tech stack

- Angular 21
- TypeScript
- RxJS
- Leaflet
- Chart.js and ng2-charts
- Vitest

## Requirements

- Node.js compatible with the installed Angular 21 toolchain
- npm

## Getting started

```bash
git clone https://github.com/DOURAYED03/Weather_app.git
cd Weather_app
npm ci
npm start
```

Open `http://localhost:4200/` in your browser.

## Available scripts

| Command | Purpose |
|---|---|
| `npm start` | Start the Angular development server |
| `npm run build` | Build the application |
| `npm test` | Run unit tests |
| `npm run watch` | Build continuously in development mode |

## Project structure

```text
.
├── public/          # Static assets
├── src/             # Angular application source
├── angular.json
├── package.json
├── package-lock.json
└── tsconfig*.json
```

## Configuration

If the application uses an external weather provider, keep API credentials outside source control. Document required variables in a sanitized `.env.example` or the appropriate Angular environment configuration. Never embed private server-side API secrets in a browser bundle.

## Roadmap

- [ ] Document supported weather provider and API setup
- [ ] Add screenshots of the main experience
- [ ] Document map and chart interactions
- [ ] Add error, loading, and empty-state coverage
- [x] Add GitHub Actions CI for unit tests and production builds

## Author

Maintained by [DOURAYED03](https://github.com/DOURAYED03).
