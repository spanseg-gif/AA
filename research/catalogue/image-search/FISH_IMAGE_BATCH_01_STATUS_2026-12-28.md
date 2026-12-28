# Fish image batch 01 — progress checkpoint

**Date:** 28 December 2026  
**Scope:** Photo and image collection only. This batch covers the first 50 fish IDs in `research/catalogue/image-search/FISH_IMAGE_BACKLOG_2026-12-27.md`. Species-care research is outside this batch.

## Reconciled GitHub image metadata

| Status | Count | Meaning |
|---|---:|---|
| Exact species image cleared | 3 | Exact identity and reuse licence recorded |
| Exact image candidate, needs review | 6 | Source metadata exists, but final visual/render verification remains |
| Close-lookalike candidate, pending authorisation | 37 | Different species or genus-level representative; must remain labelled and not be described as exact |
| Permission required | 1 | Exact Border barb photograph exists, but photographer/institute retains copyright |
| No usable image record / unresolved identity | 3 | Lyons cichlid and Myers' giant kuhli loach have no profile image entry; horseface loach identity remains unresolved |
| **Total fish accounted for** | **50** | Every fish has a work status |

**Records with an image URL:** 46 of 50.  
**Cleared exact images:** 3 of 50.  
**Image URLs repeated within these 50 records:** 0.  
**Records with an image URL missing source, creator or licence metadata:** 0.

A URL is not automatically an approved allocation. The 37 lookalike records remain `lookalike_pending_authorisation`; the 6 exact candidates remain `needs_review`. Do not count either group as cleared.

## Canva recovery check

The earlier Canva queue contained 30 image-generation jobs. The result check on 28 December found:

- **2 completed and recovered:** Chipiriri Bristlenose and Grunting Toadfish.
  - Chipiriri Bristlenose: media asset `MAHe9VfL1Fg`, 2,496 × 1,664 px.
  - Grunting Toadfish: media asset `MAHe9ZatcwE`, 2,496 × 1,664 px.
  - Canva confirms successful asset import. Visual inspection, export, attribution as AI-generated illustration, app assignment and live rendering are still outstanding.
- **28 expired:** Canva reports that the jobs expired and asks for new generation. These are not completed outputs and must be regenerated after quota reset.

The last recorded Canva quota was 97% used on 27 December, with reset reported for 29 December at 02:00 South Africa time. No new generation calls are being submitted before the reset.

## Outstanding identity and image work

- **Border barb (*Amatolacypris trevelyani*):** FishBase confirms the photograph by J.A. Cambray is copyrighted by the photographer/institute. Keep `permission_required`; do not publish without permission.
- **Lyons cichlid (*Amphilophus lyonsi*):** FishBase has exact photos under CC BY-NC 4.0. This is non-commercial-only; do not treat it as cleared for general AA reuse. No suitable openly reusable image confirmed.
- **Myers' giant kuhli loach (*Pangio myersi*):** FishBase lists a photo, but no reusable licence was established. No image assigned.
- **Horseface loach:** Commons has an exact *Acantopsis dialuzona* photograph by Drachenschwertträger36 under CC BY-SA 2.0 Germany. WoRMS records the name *Acantopsis choirorhynchos* as accepted under *A. dialuzona*. This is useful taxonomic evidence, but the AA trade record remains disabled until its canonical identity is reconciled in the project; no image assigned yet.

## Replacement workflow

The administrator-only **Replace Photo** panel is connected to catalogue rendering:
- choose a fish by common name or enter another canonical ID manually;
- preview current and replacement image;
- enter source, creator credit, licence/tool terms and exact/lookalike status;
- save the replacement, which displays through the image-override layer;
- restore the previous image with its previous attribution/licence metadata.

Each upload is staged in Supabase Storage with a unique path. The browser does not write to GitHub. GitHub remains canonical: after an upload, ChatGPT must sync the image asset and profile metadata into `spanseg-gif/AA`, deploy, verify the live image and mark the override as synced.

**End-to-end upload caveat:** The replacement code passed build and Chromium launch checks, but the override table had zero rows at the last check. A real photo upload and restore have not yet been exercised.

## Deployment checkpoint

- Verified commit for the replacement workflow: `b5aa8ffcbb315f2296b94ad8707bed33f2577fe5`
- GitHub Actions run: `52282282732`
- Regression/catalogue tests, type-check, production build, GitHub Pages publication, live-site/deployed-commit checks and Chromium launch: completed successfully.
