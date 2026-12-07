# Testing and practical validation

The suite uses node:test. It covers marker dimensions and reproducibility, cube placement, chair sizing, material/GLB round trips, user identity escaping, generated website packaging, AR message policy and code preview handling.

A passing automated suite does not verify a physical camera/device session.

## Manual release checks

- Desktop: open Cube Lab and Furniture Studio at 1366×768 and inspect equal panel heights and visible navigation.
- Mobile: check 390px width for horizontal overflow and reachable controls.
- Change cube width, rotation, opacity and color; verify the geometry and code values agree.
- Upload a known-size chair, apply a measured height and restore original file size.
- Export, extract and serve a student website; verify assets, names and marker selection.
- Test camera permission, recognition, marker loss and recovery on real target devices over HTTPS.
- Verify no studio-source ZIP is available from the public builder.

Real Android/iOS tracking quality, native AR handoff and camera screenshots need device testing. Do not present desktop preview tests as proof of those capabilities.
