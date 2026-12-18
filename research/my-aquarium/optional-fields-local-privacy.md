# My Aquarium — Optional Setup, Learning and On-Device Privacy Requirements

**Requirement ID:** AA-MYA-002  
**Version:** 1.0  
**Date:** 18 December 2026  
**Status:** Controlling requirement; initial UI/storage implementation committed 18 December 2026. Runtime, mobile and privacy acceptance tests remain unverified.

## 1. Core promise

My Aquarium is an optional, private tank journal and learning space. A beginner must be able to start with almost no technical knowledge. Experienced aquarists must be able to record detailed tank specifications and history.

**No tank measurement, water parameter, equipment detail, livestock entry or note is mandatory.** The user may create a tank with just a name and add information gradually as they learn or take measurements.

## 2. Optional tank setup fields

Offer, but never require: tank name and optional photo; water type; dimensions (length, width, height and units); gross-volume estimate; user-entered actual/usable volume; temperature; pH; GH; KH/alkalinity; TDS/conductivity; salinity; ammonia; nitrite; nitrate; other tests; substrate; hardscape; plants; lighting; filtration; heating; aeration; CO2; livestock; quantities; setup date; cycling notes; maintenance schedule and history.

All fields allow blank/unknown values. No validation should block saving because a technical value is missing. Use Not entered or Not measured rather than zero or a fabricated default. Units and measurement context must be explicit.

## 3. Teach while users enter information

For every optional field, provide a plain-language explanation, why it can matter, when it is useful, how to measure/find it, and expandable advanced detail with context and sources. Do not pressure users to fill it in or label an incomplete tank as a failure. Progress prompts must be dismissible and never block saving or use.

## 4. Personal notes and journal

Provide free-text notes for each tank and optional notes on water readings, tests, livestock, plants, equipment, additives, conditioners, medications, feeding, behaviour, maintenance, water changes and incidents. Notes support timestamps where appropriate, editing and deletion. No structured fields are required before a note can be saved.

## 5. Local-only storage and privacy

All My Aquarium personal data—including tank records, dimensions, water parameters, inhabitants, photos, notes, treatments, maintenance and history—must remain stored locally on the user's own phone/device.

- Do not transmit this data to a cloud database, app server, analytics, telemetry, AI service, other user or administrator.
- Do not expose it in public profiles, search results, shared pages or admin tools.
- Do not add automatic account sync or cloud backup.
- Any future export/import or backup must be explicit, user-initiated and controlled by the user. Explain the file and where it is saved.
- Clearly disclose that clearing app/browser data, resetting/uninstalling the browser/app or losing the phone may permanently remove locally stored information. Do not imply recovery or cross-device sync.
- Do not silently upload notes or tank data when using AI features. Any future AI feature that needs tank context must require explicit per-use consent and clearly state what is shared; until then, keep personal tank data local and do not send it.

Implementation note: the current preview uses browser local storage. This is local to that browser/device, not a secure backup and not necessarily shared between browsers. Verify any future native wrapper's storage location and permissions before claiming phone-only persistence.

## 6. Beginner-to-enthusiast experience

Default view is simple and jargon-light. Advanced users can expand technical details and record more parameters. Use one authoritative knowledge system. Empty/unknown values are valid. Optional guidance may suggest useful next fields based on tank type or livestock, but must not require them.

## 7. Acceptance tests

- [ ] Create a tank with only a name; it saves successfully.
- [ ] Save a tank with no dimensions, pH, temperature or readings; no validation error or forced prompts.
- [ ] Add any subset of optional fields and save with the rest blank.
- [ ] Dimensions calculate gross volume only when complete; estimate is labelled and does not overwrite manually entered volume.
- [ ] Unknown values remain blank/unknown, never converted to zero or assumed defaults.
- [ ] Each field explains its meaning and usefulness in beginner-friendly language.
- [ ] Advanced explanations are expandable and do not overwhelm the default view.
- [ ] Personal notes can be added, edited and deleted without filling in structured fields.
- [ ] Notes and data remain separated by tank.
- [ ] Tank data and notes persist locally on the same phone/browser after closing and reopening.
- [ ] Inspect network traffic: no My Aquarium personal content is transmitted to servers, analytics, AI or other services.
- [ ] No other user or administrator can view local tank notes or records.
- [ ] UI warns that clearing browser/app data or losing the device can lose locally stored records.
- [ ] No cloud sync or cloud recovery is claimed or implemented.
- [ ] Any future export/backup is user-triggered and local, with a clear explanation.
- [ ] Mobile layout supports adding and reviewing notes and readings comfortably.

## Implementation checkpoint — 18 December 2026

The GitHub preview source now contains the initial implementation described in the implementation status register: name-only tank creation, optional technical fields, field learning panels, no fixed tank-count cap, gross-versus-usable volume separation, and a per-tank editable/deletable timestamped journal. Existing browser-local tank storage is reused.

This does not waive any acceptance test above. All test checkboxes remain unchecked until they are actually executed and evidence is retained. In particular, strict network privacy, persistence after close/reopen on the user's phone, browser storage-loss behaviour, mobile usability, and the full field-by-field learning experience still require testing. Photo attachment and user-controlled local export/import are not yet implemented. LocalStorage is browser-local but is not encrypted or a backup.


## Tank contents, removal and emergency relocation requirement — 18 December 2026

Each tank must have its own separately managed inhabitants and plants, not merely text space. Users can add multiple inhabitants and plants, record quantities, and remove an individual entry when it is no longer present. Users can delete an entire tank, with clear confirmation that its records and journal will be removed.

If a tank fails (for example, cracks or leaks), the user must be able to carry its recorded inhabitants into the Compatibility Checker, select a possible destination tank, and assess them against the destination's existing inhabitants and conditions. The checker must explain what may fit, what may not, and why, with uncertainty and context. Temporary emergency holding must be distinguished from long-term stocking.

Initial UI handoff and structured removable plant records were committed on 18 December 2026. The evidence-backed compatibility engine is not implemented; therefore the current preview only displays source and destination context and must not claim that it can determine safe compatibility. This requirement remains open until the actual species/tank evidence engine and acceptance tests are complete.
