# PHANTOM AR STUDIO

A no-code educational WebAR builder by Ayman Hani Ahmad. Create tracking markers, explore cube geometry, import furniture, adjust materials, design a project website and export it as a self-contained static site.

## Run locally

Requires Node.js 20 or newer.

```sh
node server.mjs
```

Open http://localhost:4173. The committed dist directory is ready to run without a build. Camera AR requires a supported device and a secure context.

## Development

```sh
npm install
npm run check
npm test
npm run build
```

Build regenerates student and AR browser runtime bundles. Third-party libraries and their licenses are stored under dist/vendor.

## Source privacy

Keep this repository private. Builder source archives are not distributed by the public application. User website exports contain the user project and its runtime assets. Do not copy repository archives, credentials, backups or deployment metadata into dist.

GitHub Pages is not enabled by this repository. The existing hosted builder is maintained separately.
