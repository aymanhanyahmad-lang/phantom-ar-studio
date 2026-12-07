<p align="center"><img src="assets/phantom-banner.svg" alt="PHANTOM AR STUDIO — Design beyond the screen" width="100%"></p>

# PHANTOM AR STUDIO

**A visual WebAR workspace that takes a student from a tracking marker to an independent website.**

Designed and developed by **Ayman Hani Ahmad**. [Source repository](https://github.com/aymanhanyahmad777/phantom-ar-studio) · [Live builder on GitHub Pages](https://aymanhanyahmad777.github.io/phantom-ar-studio/) · [Architecture](docs/ARCHITECTURE.md) · [Technology](docs/TECHNOLOGY.md) · [User guide](docs/USER-GUIDE.md)

## Built with

![HTML5](assets/tech/html.svg) ![CSS3](assets/tech/css.svg) ![JavaScript](assets/tech/javascript.svg) ![Node.js](assets/tech/node.svg) ![Three.js](assets/tech/three.svg) ![WebGL](assets/tech/webgl.svg)

| Layer | Languages and tools |
|---|---|
| Interface | HTML5, CSS3, JavaScript ES modules |
| 3D and AR | Three.js, WebGL, A-Frame, AR.js, model-viewer |
| Local tooling | Node.js, esbuild, node:test |
| Editors and export | CodeMirror, Prettier, jsPDF, fflate |

[Full technology breakdown](docs/TECHNOLOGY.md). GitHub's language chart measures source bytes; these badges identify the technologies actually used.

## Why this project

Students should be able to explore augmented reality without first building a web application. PHANTOM combines marker creation, 3D model inspection, material editing, live code explanations and website export in one browser workspace.

## What you can do

- Generate or import a tracking marker and download a matching pattern, PNG or print-ready PDF.
- Change cube geometry, rotation, color and transparency while seeing a live, explained code excerpt.
- Import GLB or GLTF with dependencies, inspect geometry and preserve model proportions.
- Apply a measured chair height or restore original file dimensions.
- Edit supported material properties and texture maps.
- Explore marker-based AR and supported markerless furniture workflows.
- Design a student website, enter student names and codes, inspect generated files and export a ZIP.
- Work in a locally saved, responsive workspace with dark/light appearance and collapsible navigation.

## Start locally

Node.js 20+ is recommended. The checked-in browser files are ready to serve:

~~~sh
node server.mjs
~~~

Open **http://localhost:4173**. Imported models and projects are stored in the browser; back them up before changing devices.

## Develop and verify

~~~sh
npm install
npm run check
npm test
npm run build
~~~

Building regenerates the student and AR runtime bundles; it does not deploy the builder. See [Development](docs/DEVELOPMENT.md) and [Testing](docs/TESTING.md).

## Project map

| Directory | Purpose |
|---|---|
| dist/ | Runnable application source, styles, visitor runtimes and vendored dependencies |
| tests/ | Geometry, identity, export, AR policy and generated-code checks |
| docs/ | Product, architecture, technology and maintenance documentation |
| assets/ | Repository presentation assets |

## Honest boundaries

A rendered preview does not prove real-device tracking accuracy. Camera AR depends on device/browser support, HTTPS, permission and lighting. The 90 cm chair fallback is an estimate, not a measurement. Uploaded GLB units are interpreted as meters; enter measured dimensions to calibrate. OBJ/MTL import and articulated furniture editing are not implemented.

## Source availability

The owner has authorized this repository to be **public**. Browse the source, documentation and tests here. The live builder does not provide a separate source-archive download. The JavaScript sent to a browser remains inspectable. Third-party dependencies retain their own licenses; see [Third-party notices](docs/THIRD-PARTY.md).

## GitHub Pages deployment

Pushes to main deploy only dist/ through .github/workflows/pages.yml. Source documents and tests remain in the repository but are not copied into the hosted site. The application uses relative paths so its project subdirectory is preserved.
