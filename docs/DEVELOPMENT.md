# Development

## Requirements

Use Node.js 20+ and npm. Install the pinned development dependencies with npm install. Vendored browser libraries are checked in so the app can be served without installing dependencies.

## Commands

- node server.mjs: serve dist at http://localhost:4173.
- node server.mjs --port=5000: use another local port.
- npm run check: syntax checks for core application modules.
- npm test: the maintained automated suite.
- npm run build: regenerate student-runtime.js and ar-runtime.js from their ES module sources.

Edit source modules first, rebuild runtime bundles when their sources change, then test. The local server binds to loopback; use a deliberate HTTPS deployment for mobile camera tests.

## Repository boundaries

Do not commit node_modules, exported student projects, browser backups, credentials, environment files or hosting-provider metadata. Historical one-off migration scripts and generated archives are not required to run this maintained application. The production-ready source tree and relevant tests are included.

The owner has authorized public source distribution on GitHub. Keep credentials, private backups and personal project exports out of the repository.
