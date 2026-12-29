# Fish photo collage retry checkpoint — 29 December 2026

The previous verification run exposed two stale static-test expectations after the gallery component was wrapped and given an explicit primary-photo state. Both assertions have been updated to match the current JSX. The next CI run must re-run all regression tests and the production build against the latest branch head.
