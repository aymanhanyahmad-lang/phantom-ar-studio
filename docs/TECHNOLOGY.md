# Technology and languages

## Languages actually used

| Language / format | Use |
|---|---|
| JavaScript (ES modules) | Builder, Three.js scenes, state, imports, exports and browser interaction |
| JavaScript (Node.js) | Development server, runtime build and automated tests |
| HTML5 | Application shell, accessible forms and generated student websites |
| CSS3 | Responsive grids, viewport panels, themes, gradients and reduced-motion styling |
| JSON | Project configuration, backups and glTF data |
| SVG | Repository artwork and validated geometric marker input |
| Markdown | Documentation and portfolio case study |
| GLSL (dependency internals) | Three.js rendering shaders; not a custom application shader system |

GLB is a binary glTF asset container. PATT is an ARToolKit tracking pattern, not a programming language. There is no Python, PHP, Java, C# or TypeScript application layer in this release. No React, Vue, database server or authentication backend is required.

## Libraries and platform APIs

- **Three.js r170**, OrbitControls, GLTFLoader and GLTFExporter: 3D rendering and asset conversion.
- **A-Frame and AR.js**: marker-based camera scenes.
- **model-viewer**: supported furniture viewing and platform-dependent AR integration.
- **CodeMirror 5.65.18**: generated-file editing.
- **Prettier 3.4.2**: readable generated HTML/CSS and manual file formatting.
- **jsPDF 2.5.2**: printable marker documents.
- **fflate**: ZIP packaging.
- **Space Grotesk**: locally hosted interface font under SIL OFL.
- **esbuild 0.24.0**: development-time browser runtime bundling.
- **@napi-rs/canvas 0.1.100**: canvas/image adapters in Node integration tests.
- Browser APIs: WebGL, IndexedDB, Canvas, File/Blob, fullscreen, clipboard and camera-related APIs through the AR runtimes.

Vendored licenses and source headers are authoritative for redistributed dependencies.
