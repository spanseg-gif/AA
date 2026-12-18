# Preview review — 18 December 2026

Source: six Library images uploaded by the user on 18 December 2026, plus the user's written review. This is a defect and design-requirement record for the GitHub implementation. It does not authorise Base44 access or changes.

## User review and required corrections

### 1. Brand / logo
- The current logo presentation in the preview is not acceptable to the user.
- The current header scales a full wordmark SVG into a 39px square icon, which makes the emblem and lettering visually cramped.
- Separate the compact emblem/icon from the full logo lockup. Review the supplied logo assets as design references. Do not assume the current treatment is approved.
- Keep the full lockup for suitable larger placements; use a legible emblem in the small header slot. Revisit overall identity/colour balance with the user before treating it as final.

### 2. My Aquarium — multi-tank workspaces
The current implementation only creates a tank with a name, water type and optional volume, then exposes a limited demo-fish control. This is not the required My Aquarium experience.

Required information architecture:
- My Aquarium landing page: scalable list/grid of the user's tanks; support at least 20 separately managed tanks without turning the page into one long expanded form.
- Each tank opens its own dedicated workspace/detail view (tabbed navigation or equivalent compact mobile navigation).
- Each tank must keep its own independent data and history. Selecting one tank must never show or edit another tank's inhabitants, readings, plants or treatments.
- Tank overview: tank name, water type (freshwater / marine / brackish), setup/status and summary.
- Dimensions: length × width × height, units, footprint and calculated volume where possible. Retain an optional manual volume field and clearly distinguish entered volume from calculated estimate.
- Inhabitants: fish, shrimp, crayfish/other crustaceans, snails/molluscs and other appropriate aquatic animals; common name first, scientific name as supporting identity; quantity, life stage/size and notes. Allow multiple entries and editing/removal.
- Plants: species/name, quantity/coverage, placement and notes.
- Equipment and environment: filter, heater/chiller, lighting, substrate, aeration/flow and relevant equipment details.
- Water readings: temperature, pH, ammonia, nitrite, nitrate, GH, KH, salinity/specific gravity and other relevant parameters; timestamped history, units and test method.
- Chemicals/additives/treatments: separate records from water readings; product/substance, purpose, amount/dose, date/time, label/source note and warnings. Never treat a chemical addition as a measured water result.
- Maintenance and observations: water changes, filter maintenance, cleaning, livestock observations, health events and notes.
- Tank-specific compatibility checker must use the actual inhabitants and quantities in that tank, together with dimensions/footprint and water conditions. It must explain uncertainty and context; no fabricated verdicts when evidence/data are missing.
- A tank with no inhabitants must clearly offer Add inhabitants and explain that compatibility cannot yet be assessed. Adding inhabitants must make them available to that tank's compatibility workflow.
- Support many tanks; do not use a single global fish selector/state shared by all tanks.

Preview storage limitation must remain explicit: until accounts/backend are implemented, browser-local demo storage is device/browser-specific and is not cloud sync or a secure account system.

### 3. Fault Finding
- The current screen is only a text input and does not perform a workflow.
- Replace the placeholder with a guided observation form: what is happening, affected inhabitants/plants, when it began, progression, recent changes, equipment/maintenance context and optional water readings.
- Do not require water readings before the user can start. Allow unknown/not tested.
- Show likely causes as possibilities, supporting clues, conflicting clues, urgency/safety guidance and the next most useful checks.
- Do not present an unverified diagnosis. If a real evidence-backed diagnostic engine is not yet connected, label the result as a structured preview/intake and do not pretend a diagnosis has been made.
- Where launched from a tank, preselect that tank and use its recorded inhabitants, parameters and history as context, with user confirmation.

### 4. Chemistry and Beginner Tank placement
- Nitrogen cycling / fishless cycling guidance belongs under **My Tank → Beginner Tank**, not inside the Chemistry directory.
- Chemistry must focus on water chemistry: parameters, testing, interpretation, relationships, water-type context and treatment/additive safety.
- Chemistry layout must reserve adequate space for chemistry content. The user's screenshot shows the chemistry topic area being visually crowded/secondary to unrelated content.
- Fix numeric cards so explanatory labels remain visible below/alongside values. Do not allow enlarged number typography to overlap, clip or hide the label.
- Use readable mobile typography, responsive card layouts and test on a narrow phone viewport. Values and their labels must remain associated and visible.
- Beginner Tank may link to Chemistry for parameter education, but cycling instructions and setup progression live in Beginner Tank.

### 5. Fish → Livebearers navigation
- When a user opens **Livebearers**, show a visible list of the fish in that group rather than hiding species under another fish's page/card.
- Molly must appear as its own clearly labelled entry, not nested under Guppy.
- Other livebearers should likewise be separate list entries when their records exist.
- Keep common names prominent; scientific names and aliases are supporting/searchable information.
- Do not invent species entries to fill gaps. Show a clear empty/research-pending state where a profile is not yet available.

## Priority order
1. Correct the My Aquarium information architecture and multi-tank data model.
2. Move cycling/setup education to My Tank → Beginner Tank and correct Chemistry's scope/layout.
3. Make Livebearers a visible species list with Molly independently discoverable.
4. Replace the non-working Fault Finding placeholder with a usable observation workflow, without overstating diagnostic capability.
5. Correct the header logo presentation and review the wider brand treatment.

## Acceptance checks
- Create 20 tanks and open/edit each independently; no cross-tank data leakage.
- Record length, width and height; show calculated footprint/volume without silently overwriting manual volume.
- Add multiple types of inhabitants and plants to a selected tank; edit and remove entries.
- Record water tests and chemical additions separately, each with its own timestamp/history.
- Open tank compatibility from that tank and confirm it uses only that tank's actual inhabitants and data. Empty tanks show an explicit no-inhabitants state.
- Fault Finding can be started without water readings and captures symptom/timeline; it distinguishes unknown readings from zero readings.
- Cycling guide is reachable under My Tank → Beginner Tank and is not displayed as a Chemistry topic/section.
- Chemistry labels remain visible at phone width and do not sit underneath/behind numeric values.
- Opening Fish → Livebearers displays Molly as its own list item, separate from Guppy.
- Header logo remains crisp and recognisable at small sizes; full wordmark is not squeezed into the icon slot.

## Implementation status
These are requirements/defects identified during user review. They are not yet claimed as fixed. Track implementation and browser/device test evidence separately.