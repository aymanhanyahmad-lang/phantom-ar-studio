# Architecture

The application is a static browser client. A small Node HTTP server is supplied for local development, not as a production backend.

~~~mermaid
flowchart LR
  UI[Builder controls] --> State[Project state]
  State --> Scene[Three.js preview]
  State --> Export[Website generator]
  State --> Store[Browser IndexedDB]
  Export --> Sandbox[Isolated code preview]
  Export --> ZIP[Student website ZIP]
  ZIP --> Host[User HTTPS hosting]
~~~

## Main modules

- studio-app.js coordinates state, stages, events and viewer lifecycle.
- studio-ui.js produces stage interfaces; workspace-layout.js stores layout preferences.
- engine.js owns the WebGL renderer, camera, orbit controls and model preview.
- models.js imports assets, applies transforms/materials and exports geometry.
- core.js handles project defaults, marker geometry and tracking pattern generation.
- cube-live-code.js explains the current cube scene; chair-size.js handles size policy.
- exporter.js and project-validation.js generate and validate independent website assets.
- isolated-preview.js runs edited website code in a restricted iframe.
- student.js and ar-driver.js are sources for standalone visitor runtime bundles.

## State and privacy

The current project and model are stored locally in IndexedDB. Workspace and appearance preferences use localStorage. A private GitHub repository does not make a hosted JavaScript bundle secret. No account sync or cloud database is implemented.

## Two products

The builder is the authoring tool. Its exported student website is a separate static deliverable with no builder navigation or authoring controls. Changing the builder appearance does not automatically change an exported site's design.
