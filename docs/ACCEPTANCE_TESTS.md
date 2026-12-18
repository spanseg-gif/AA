# Aquarium Adventures — Acceptance Test Register

A test is complete only when its actual result and evidence are recorded. A UI mock-up or a successful build alone is not a pass.

## A. Homepage and navigation

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| NAV-001 | Open homepage on mobile and desktop | Exactly five primary selections: Fish, Shrimp, Plants, Snails, Chemistry. | Implemented — needs browser test |
| NAV-002 | Inspect global navigation | My Aquarium and Fault Finding are accessible without becoming extra homepage category tiles. | Implemented — needs browser test |
| NAV-003 | Open Beginner Setups | It is nested under My Aquarium, not a sixth homepage selection. | Planned |
| NAV-004 | Navigate between pages | No dead links; browser back/forward and direct routes work. | Not tested |
| NAV-005 | Inspect inactive Marketplace | No public navigation, tile, route, search result or backend action is available. | Not tested |

## B. Directory and taxonomy

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| CAT-001 | Open Fish | First-level divisions are Freshwater, Saltwater/Marine and Brackish. | Implemented — needs browser test |
| CAT-002 | Open Shrimp | Wider Crustaceans directory includes Shrimp, Crayfish, Crabs and Other Crustaceans. | Implemented — needs browser test |
| CAT-003 | Open Plants | User can navigate to Freshwater, Brackish and Marine; only evidence-supported organisms are shown. | Navigation implemented — content pending |
| CAT-004 | Open Snails | User can navigate to Freshwater, Brackish and Marine; only evidence-supported organisms are shown. | Navigation implemented — content pending |
| CAT-005 | Open Marine organism groups | Includes marine fish, crustaceans, molluscs/snails, Soft/LPS/SPS/other validated corals, separate anemones, marine algae/plants and other invertebrates. | Navigation structure implemented — needs browser test |
| CAT-006 | Open one species through multiple directories | Same canonical species ID is used; no duplicate profile is created. | Not implemented |
| CAT-007 | Search by common, scientific, synonym and spelling variant | Correct canonical species resolves, common name is primary, scientific name is supporting. | Not implemented |
| CAT-008 | Review uncertain trade/supplier name | Identity remains unconfirmed until evidence and review support it. | Not implemented |

## C. Chemistry

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| CHEM-001 | Open Chemistry | Water environments and chemistry topics are discoverable. | Navigation implemented — needs browser test |
| CHEM-002 | Open a parameter topic | Explanation covers what it measures, units, context, interactions, high/low implications, safe actions and sources. | Not implemented |
| CHEM-003 | Compare freshwater, brackish and marine | No freshwater-only assumptions are applied to marine/brackish systems. | Not implemented |
| CHEM-004 | Read a test result | No universal target or unsafe sudden adjustment is recommended. | Not implemented |

## D. My Aquarium

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| AQUA-001 | Create multiple tanks | Each tank has its own workspace and independent records. | Not implemented |
| AQUA-002 | Add fish, crustaceans, snails and plants | All supported inhabitant types can be recorded. | Not implemented |
| AQUA-003 | Switch between tanks | No readings, inhabitants, notes or history leak between tanks. | Not implemented |
| AQUA-004 | Record water reading and additive | Test readings and chemical additions are separate record types with date/time and tank association. | Not implemented |
| AQUA-005 | Lose device and sign in elsewhere | Account-owned aquarium data can be recovered securely. | Not implemented |

## E. Compatibility and Fault Finding

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| COMP-001 | Run public species pairing without an account | Returns an explainable result and context-dependent risks. | Not implemented |
| COMP-002 | Run tank-specific pairing | Uses actual tank dimensions, inhabitants, group sizes, plants and water parameters. | Not implemented |
| COMP-003 | Conflicting compatibility sources | Disagreement and likely reasons are explained; no guaranteed-safe claim. | Not implemented |
| FAULT-001 | Submit plain-language symptom with no readings | User can proceed; no forced technical test fields. | Not implemented |
| FAULT-002 | Add timeline and several symptoms | Combined symptoms and recent events influence ranked possible causes. | Not implemented |
| FAULT-003 | Submit urgent water/oxygen risk | Safe immediate actions and urgent warning are surfaced. | Not implemented |
| FAULT-004 | Submit unclear symptoms | Uncertainty and useful follow-up questions are provided; no definitive unsupported diagnosis. | Not implemented |

## F. Privacy, security and release

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| SEC-001 | User requests another user's tank | Server denies access. | Not implemented |
| SEC-002 | Non-admin attempts catalogue publishing | Server denies action. | Not implemented |
| SEC-003 | Marketplace feature flag is OFF | Public routes and backend/API actions deny ordinary users. | Not tested |
| SEC-004 | Admin acts on behalf of user | Actual admin, affected user, timestamp and before/after changes are audited. | Not implemented |
| SEC-005 | Inspect repository | No secrets, private user exports or unlicensed images are committed. | Not tested |

## Test evidence format

For each execution record: date, commit SHA, environment/browser/device, steps, expected result, actual result, pass/fail/blocked, screenshot/log/reference, regression checks and tester.
