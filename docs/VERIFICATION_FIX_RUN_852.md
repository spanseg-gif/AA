# Run 852 verification blocker repairs

**Target:** main branch of spanseg-gif/AA  
**Working branch:** `fix/verification-blockers-852`  
**Source run:** [GitHub Actions run 852](https://github.com/spanseg-gif/AA/actions/runs/50743211982)  
**Status:** fixes committed to branch; awaiting merge and fresh workflow verification.

## Confirmed failure cause

Run 852's only blocking failure was two assigned image URLs returning HTTP 403:
- L002 Tiger Pleco / Panaqolus sp.: PlanetCatfish image endpoint.
- Dactylastele burnupi: MNHN media endpoint.

The run also recorded 123 HTTP 429 rate-limited URLs as skipped/unverified, not broken. The live-render test counted assigned images on the initial homepage before navigating into Puffers, Loaches and Cichlids; the homepage is a water-type launcher, so zero images there did not establish that catalogue routes had no images.

## Changes made

1. L002: removed the blocked direct image URL from display assignments. Kept the original image source and photographer as research leads; changed status to `permission_required` because the licence version and reuse terms were not established. This is an intentional reduction of one unverified image assignment, not deletion of the organism record.
2. Dactylastele burnupi: replaced the blocked museum URL with an exact-taxon historic shell illustration from Wikimedia Commons. The Commons file identifies Dactylastele burnupi and records the Adolphe Millot illustration as public domain. Metadata clearly labels it as an illustration, not a live specimen photograph.
3. Image checker: reduced concurrency and added five-attempt exponential backoff, honouring Retry-After up to 30 seconds. Persistent 429/503 results remain skipped/unverified rather than being marked broken.
4. Live rendering: now collects assigned image URLs after opening the actual Puffers, Loaches and Cichlids group routes and organism detail views. The water-type launcher is no longer treated as a catalogue listing for image coverage.

## Inventory accounting

- Previous run 852 assignment count: 182.
- Expected source count after repair: 181 (one blocked L002 assignment removed; Dactylastele assignment replaced, not removed).
- Organism records are unchanged.
- The new count must be reconciled against the previous successful `catalogue-inventory` branch baseline after a fresh successful verification. Do not overwrite or reset historical baseline from the empty seed file.

## Verification still required

- GitHub Actions build and deploy on merged main.
- Full verifier execution, including all three category detail routes.
- Image URL results after backoff; any persistent rate limits remain unverified.
- Confirm Dactylastele replacement URL renders and L002 no longer appears as an assigned image.
- Confirm durable baseline updated only after all blocking checks pass.
- Open the live website and visually confirm the changed records and images.

**No deployment or verification pass is claimed until the new main-branch workflow completes and the live result is checked.**
