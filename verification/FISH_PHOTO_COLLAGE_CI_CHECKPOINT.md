# Fish photo collage CI checkpoint — 29 December 2026

This checkpoint exists to trigger a fresh branch verification after the gallery fallback regression assertion was corrected.

The CI workflow must run:
- the complete `npm test` suite, including the additional-photo schema, sync and collage tests;
- the TypeScript project check;
- the Vite production build.

A cancelled or queued run is not a pass. A failed run must be inspected and fixed before this branch can be considered merge-ready.
