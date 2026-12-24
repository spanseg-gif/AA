# AQUARIUM ADVENTURES
# MASTER CHANGE REGISTER – COMPLETE PROJECT SPECIFICATION

**Version:** 1.20  
**Date:** 17 December 2026  
**Status:** Active working register  
**Purpose:** Central record of all agreed requirements, proposed features, research, development, implementation feedback and outstanding decisions.

---

# HOW THIS REGISTER MUST BE MAINTAINED

## 1. Register rules

This register covers the entire Aquarium Adventures project, not only Marketplace.

Every discussion that results in a new idea, instruction, correction, requirement or decision must be reflected here.

Rules:

1. Record new requirements when they are discussed.
2. Preserve earlier decisions unless the user changes them.
3. Do not replace detailed requirements with vague summaries.
4. Do not treat assistant suggestions as user-approved decisions.
5. Keep unresolved questions open.
6. Never interpret silence as approval.
7. Distinguish requirements from actual Base44 implementation.
8. Distinguish implementation from testing.
9. Maintain an inventory of research and catalogue records.
10. Do not duplicate existing species records.
11. Research and publication must continue in parallel where possible.
12. Preserve existing working functionality when changing the app.
13. Record Base44 feedback and use it in the next review cycle.
14. Do not claim something has been implemented, tested or published without evidence.

### Status terminology

- **Confirmed requirement:** The user has explicitly requested or approved it.
- **Proposed – Awaiting confirmation:** Suggested but not finally approved.
- **Implemented – Not tested:** Reported as built, but not verified.
- **Tested and confirmed:** Tested successfully.
- **Outstanding:** Still needs implementation or research.
- **Blocked:** Cannot currently proceed because of access, credits or technical limitations.
- **Unverified:** Historical information or implementation needs a fresh check.

---

# PART A – APP PURPOSE, HOMEPAGE AND NAVIGATION

## 2. Purpose of Aquarium Adventures

Aquarium Adventures is intended to be a comprehensive aquarium information and management application.

It must serve:
- Beginners who need guidance before buying an aquarium or fish.
- Existing aquarium keepers.
- Experienced hobbyists.
- People researching fish, invertebrates and plants.
- People trying to identify problems in an aquarium.
- People managing one or more aquariums.

The app must not be just a fish catalogue.

It must bring together:
- Aquatic species information.
- Water-type information.
- Aquarium types and setup guidance.
- Species identification.
- Care and compatibility.
- Breeding and reproduction.
- Plants and invertebrates.
- Aquarium management.
- Water testing and tracking.
- Fault Finding and problem diagnosis.
- Beginner guidance.
- Research and external information.

Marketplace is a separate development area and must remain hidden until deliberately activated.

## 3. Homepage – mobile-first design

The homepage must be designed primarily for mobile phones.

The aim is to show the important functions without requiring excessive scrolling.

### Required layout principles

- Logo and Aquarium Adventures identity.
- Compact name and slogan.
- Search function prominently visible.
- Main category navigation.
- My Aquarium shortcut.
- Fixed bottom navigation.
- Clear, readable text.
- Compact layout without overcrowding.
- Expandable sections where useful.
- No unnecessarily large text blocks.
- No tiny text that is difficult to read.

### Category-button design

The agreed design direction for category navigation is:

- One horizontal clickable button per main category.
- Category label clearly positioned on the left.
- Dark, solid background behind the label.
- Image positioned towards the right.
- Image fades smoothly from soft on the left to clear and colourful on the right.
- No abrupt division between text and image.
- Compact, attractive and consistent buttons.

The Fish-tab dashboard should use the same image-led design language.

### Marketplace visibility

Marketplace must not occupy homepage space or appear in public navigation while inactive.

Do not add Marketplace placeholders, coming-soon messages or empty sections.

### Homepage layout status

The mobile-first principles and category-button design are confirmed.

The exact final four main homepage buttons and their final order must be checked against the approved design before changing the layout. Do not invent or assume their names.

---

# PART B – DIRECTORY, WATER TYPES AND CATEGORY STRUCTURE

## 4. Consistent navigation hierarchy

The app must use one consistent category structure across:

- Homepage navigation.
- Directory.
- Category pages.
- Subcategory pages.
- Search.
- Filters.
- Species profiles.
- Related species.
- My Aquarium species identification.

The structure must follow:

**Main category → water type or subcategory → species group → individual species profile.**

Where a category does not need a water-type division, it must use its own appropriate hierarchy.

A species must not appear under inconsistent categories in different parts of the app.

## 5. Fish directory – confirmed hierarchy

The user explicitly decided that Fish must be divided by water type first.

The Fish hierarchy is:

**Fish**
1. Freshwater
2. Saltwater
3. Brackish

These are the primary Fish subdivisions.

Fish groups and species must appear underneath the appropriate water type.

Do not use Catfish, Cichlids or other fish groups as replacements for these three primary water-type divisions.

### Fish groups

Examples of fish groups discussed include:
- Catfish.
- Plecos.
- Cichlids.
- Livebearers.
- Tetras.
- Barbs.
- Gouramis.
- Bettas.
- Rasboras.
- Loaches.
- Puffers.
- Goldfish.
- Other fish groups.

These are secondary groups, not the primary Fish tabs.

### Catfish subcategories

The following Catfish distinctions were specifically discussed:

- Corydoras.
- Aspidoras.
- Plecos.
- Bristlenose.
- Whiptail Catfish.
- Other Catfish.

Use correct spelling and scientific identification.

For example, the correct common name is **Bristlenose Pleco**, not "Brittle Nose".

Spelling variants must resolve to the correct species without creating duplicate records.

### Cichlid subcategories

The agreed distinctions include:

- African Cichlids.
- South American Cichlids.
- Central American Cichlids.
- Dwarf Cichlids.
- Hybrid & Ornamental Cichlids.
- Other Cichlids.

These distinctions must be reflected consistently in directory navigation and search.

## 6. Crustaceans directory – confirmed hierarchy

The main category is **Crustaceans**, not Shrimp alone.

Subcategories:

1. Shrimp.
2. Crayfish.
3. Crabs.
4. Other Crustaceans.

The user explicitly requested this broader category.

Do not leave Crayfish and Crabs hidden under Shrimp.

### Shrimp research and identification

Research must distinguish:
- Confirmed species.
- Probable identifications.
- Trade names only.
- Unresolved supplier names.

Ghost/Glass shrimp and Whisker/Long-arm shrimp identification issues must not be silently resolved without evidence.

Supplier trade names must be matched carefully.

Macrobrachium species identified as not legal for the South African aquarium trade must be excluded from South African aquarium-trade candidates.

This does not justify making unsupported claims about other species' legality. Verify the exact species and applicable South African rules.

## 7. Snails directory

Snails must have a proper category and functioning navigation.

They must not be an empty tab or merely an unstructured list.

The exact complete snail subcategory hierarchy has not been recovered and remains outstanding.

Research should distinguish:
- Freshwater snails.
- Marine snails.
- Brackish-water snails.
- Species and relevant groups.
- Identification and care requirements.

Do not invent an approved final subcategory structure.

## 8. Plants directory

Plants must have a functioning category with actual content.

It must not remain an empty tab.

Plant information should be organised into useful groups and individual profiles.

Research should cover:
- Identification.
- Common and scientific names.
- Growth requirements.
- Light requirements.
- CO₂ requirements where relevant.
- Nutrient requirements.
- Water parameters.
- Growth rate.
- Placement and planting.
- Propagation.
- Compatibility with fish and invertebrates.
- Potential toxicity or risks.
- Suitable aquarium conditions.

The exact final plant subcategory hierarchy remains to be confirmed.

## 9. Water types across the app

Water types are a fundamental organising principle.

The app must consistently recognise:

- Freshwater.
- Saltwater / Marine.
- Brackish.

The Fish directory must use exactly these three primary divisions.

Water-type distinctions must also be reflected in:
- Species identification.
- Care profiles.
- Compatibility.
- Beginner setups.
- Water parameters.
- Aquarium setup recommendations.
- Search and filters.
- My Aquarium.

Do not assume that freshwater care information applies to marine or brackish species.

Brackish water must not be ignored merely because it is less common.

---

# PART C – AQUARIUM TYPES, TANKS AND SETUPS

## 10. Aquarium and tank information

Aquarium Adventures must explain aquarium types and how to choose an appropriate tank.

The exact previously approved tank-type subcategory list has not been recovered. Therefore, no proposed list should be treated as a confirmed user decision.

The system must nevertheless support research and guidance for different aquarium environments and purposes.

The distinction between the following concepts must be maintained:

- Water type: freshwater, marine or brackish.
- Tank purpose or style.
- Tank dimensions and volume.
- Equipment and filtration.
- Livestock selection.
- Setup readiness.

These are related but not interchangeable.

## 11. Tank size and suitability

Tank recommendations must not be based on litres alone.

Consider:
- Length.
- Width.
- Height.
- Footprint.
- Swimming requirements.
- Adult species size.
- Group requirements.
- Territorial behaviour.
- Filtration.
- Oxygenation.
- Water stability.
- Compatibility.
- Maintenance requirements.

A tall tank is not automatically suitable for a species that needs a large swimming footprint.

Tank recommendations must use adult size and adult behaviour, not only the size of juveniles in shops.

## 12. Beginner Aquarium Startup Guide

A complete Beginner Aquarium Startup Guide has been accepted.

### Required sequence

1. Decide whether the aquarium will be freshwater, marine or brackish.
2. Understand the requirements of the chosen water type.
3. Choose the intended fish or aquatic inhabitants.
4. Check adult size and suitability.
5. Check compatibility.
6. Determine the appropriate aquarium size and footprint.
7. Choose equipment.
8. Set up the aquarium.
9. Cycle the aquarium.
10. Test the water.
11. Confirm readiness.
12. Acclimate livestock appropriately.
13. Maintain the aquarium.
14. Recognise and respond to problems.

### Fish-first suitability check

The guide must not recommend buying fish before checking whether the aquarium is ready.

It must consider:
- The fish the user wants.
- Adult size.
- Water type.
- Group size.
- Compatibility.
- Tank dimensions.
- Equipment.
- Water conditions.

The user should be guided to make the tank suitable for the intended livestock, rather than choosing fish based only on what fits into a preselected small tank.

### Starter tank packs

The user expressed a preference for pre-packed starter tanks.

Examples discussed include:
- Gravel.
- Heater in some packages.
- Corner filter.
- Anti-chlorine / water conditioner.

The guide should help the buyer understand what is included and what is still required.

Do not assume a starter pack contains everything needed.

### Common misconception: cleaners

The guide must not imply that fish or invertebrates automatically clean an aquarium or remove the need for maintenance.

Examples discussed as "cleaners" include:
- Corydoras.
- Shrimp.
- Plecos / algae eaters.

Explain their actual feeding and care needs. They are living animals, not cleaning equipment.

---

# PART D – SPECIES PROFILES AND CATALOGUE CONTENT

## 13. Species naming and identification

Common names are the primary display names.

Scientific names must be:
- Stored.
- Recognised in searches.
- Displayed as supporting information.
- Used to help resolve ambiguous names.

AI search must recognise:
- Scientific names.
- Common names.
- Synonyms.
- Trade names.
- Alternative spellings.
- Misspellings.

Do not create a new species record for every spelling or trade-name variation.

Where identification is uncertain, explain the uncertainty.

Never silently turn an uncertain supplier name into a confirmed species.

## 14. Species profile content

Profiles must contain relevant, species-specific information.

Where applicable, include:

### Identification
- Common name.
- Scientific name.
- Synonyms.
- Family and classification.
- Identification characteristics.
- Similar-looking species.
- Sex differences where known.
- Adult appearance.

### Natural history
- Natural distribution.
- Natural habitat.
- Wild environment.
- Conservation status where relevant.

### Aquarium care
- Adult size.
- Lifespan.
- Minimum suitable tank size.
- Tank footprint.
- Water type.
- Temperature.
- pH.
- GH.
- KH.
- Other relevant water requirements.
- Filtration and oxygenation.
- Lighting where relevant.
- Substrate.
- Plants and hiding places.
- Swimming level or zone.
- Social and group requirements.

### Behaviour
- Temperament.
- Activity.
- Territorial behaviour.
- Predatory behaviour.
- Schooling or shoaling.
- Social requirements.

### Feeding
- Natural diet.
- Aquarium diet.
- Suitable foods.
- Feeding frequency.
- Nutritional requirements.
- Feeding difficulties.

### Reproduction
- Breeding type.
- Sex identification.
- Breeding conditions.
- Eggs or live young.
- Fry or juvenile care.
- Parental behaviour.
- Breeding difficulties.

### Health
- Common health problems.
- Stress indicators.
- Disease risks.
- Injury risks.
- Prevention and care.

### Compatibility
- Suitable tankmates.
- Unsuitable tankmates.
- Context-dependent combinations.
- Reasons for compatibility warnings.

### Other
- Image references.
- South African legality and sourcing where relevant.
- Important conservation or environmental risks.

Do not populate every field with generic information merely to make a profile look complete.

Mark information that is unknown, not applicable or not sufficiently researched.

## 15. Images

- Use images that correctly represent the species.
- Avoid mismatched species photographs.
- Avoid duplicate images.
- Track missing images.
- Check source and licensing rights.
- Do not assume a publicly available image can automatically be used commercially.

Seven missing profile photos were identified in a previous audit. Recheck the current position.

The official logo file was identified as `Aquarium Adventure logo brighter betta.png`, but upload to Base44 was not confirmed.

---

# PART E – SEARCH AND AI RESEARCH

## 16. AI-assisted search across Aquarium Adventures

AI-assisted search must apply across the app, not only the homepage.

Relevant search contexts include:
- Homepage search.
- Species directory.
- Species identification.
- My Aquarium inhabitant identification.
- General compatibility.
- Tank-specific compatibility.
- Other relevant aquarium searches.

### Search workflow

1. Search the existing AA catalogue first.
2. Match common and scientific names.
3. Recognise synonyms, trade names and spelling variations.
4. If the catalogue does not contain the answer, conduct external research.
5. Present external sources separately with clickable links.
6. Explain whether the result is an existing AA match or an external research result.
7. Show uncertainty where identification is not confirmed.
8. Never automatically confirm a questionable match.
9. Avoid creating duplicate profiles.

AI must assist the user, not silently change the catalogue.

### Implementation status

A previous Base44 development update reported that the AI-assisted search build and lint passed.

However:
- Live responses were not yet verified.
- The preview had not been published.
- Successful build/lint must not be confused with verified live functionality.

Re-test before claiming completion.

---

# PART F – RESEARCH AND POPULATION OF THE APP

## 17. Research scope

Research covers the entire Aquarium Adventures project.

It is not limited to shrimp or fish.

Research must include:
- Freshwater species.
- Marine species.
- Brackish species.
- Shrimp.
- Crayfish.
- Crabs.
- Snails.
- Plants.
- Other aquatic organisms.
- Taxonomy and identification.
- Care requirements.
- Compatibility.
- Breeding.
- Health.
- Habitat.
- Conservation.
- South African legality and sourcing.
- Water conditions.
- Aquarium setup.
- Equipment.
- Food.
- Fault Finding.
- General aquarium knowledge.
- Image and data licensing.

Keep extensive background research.

However, routine progress updates should remain compact. Surface:
- Uncertain identifications.
- Conflicting evidence.
- Important risks.
- Significant research discoveries.
- Decisions requiring the user's input.

## 18. Research standards

Research must distinguish:
- Widely accepted information.
- Species-specific evidence.
- Conflicting sources.
- Inference.
- Estimates.
- Unknown information.

Do not present assumptions as facts.

When sources disagree:
- Identify the disagreement.
- Explain possible reasons.
- Consider species, environment and context.
- Avoid forcing a single conclusion where evidence does not support one.

Use reliable sources and retain source references for important claims.

## 19. Research-to-publication workflow

Research must not unnecessarily delay publishing sufficiently verified profiles.

The workflow is:

1. Identify the species or information gap.
2. Search existing catalogue records.
3. Check for duplicate records.
4. Research the correct identity.
5. Collect relevant information.
6. Check conflicting evidence.
7. Verify important care and safety information.
8. Populate the profile.
9. Review completeness and accuracy.
10. Publish when sufficiently verified.
11. Continue research and improve the profile later.

A profile must not remain unpublished merely because every possible detail has not been researched.

However, important identity, legality or safety uncertainties must be resolved or clearly flagged before publication.

## 20. Catalogue population and inventory

Maintain a separate inventory alongside Base44 FishProfile records.

The inventory must distinguish:

- Existing FishProfile records.
- CatalogueEntry research candidates.
- Completed profiles.
- Published profiles.
- Records awaiting verification.
- Records with missing information or images.

Never count a CatalogueEntry research candidate as an existing FishProfile.

Never count drafts as published profiles.

Never report a candidate as completed without verification.

### Historical audit information

Previous audit observations:
- On 16 December 2026, 114 FishProfile records were verified, all drafts at that audit.
- None were published at that particular audit.
- An admin-only CatalogueEntry entity was created.
- Twelve shrimp research records were seeded.
- A later project update recorded 17 published freshwater profiles and 3 Chemistry entries.
- Seven photos were missing.

These observations came from different audit points and must not be merged into one assumed current total.

Reconcile current Base44 records before reporting the latest counts.

Recovered later audits and their status are recorded in Part S (Section 71).

## 21. Research batching and progress

The user previously uploaded five batches of catalogue material.

The system must maintain a clear record of:
- What was uploaded.
- What was processed.
- What was successfully imported.
- What was not processed.
- What remains outstanding.
- What exists only as research.
- What exists in Base44.

Never assume that every uploaded batch was fully processed simply because it was uploaded.

If a batch is missing or unverified, identify it.

## 22. Supplier catalogue and source materials

Aqua Marindo supplier catalogue material was previously discussed.

Historical status:
- Parts 1, 2, 4 and 5 were available in earlier working context.
- Part 3 was unverified.
- A previous audit found these materials were not stored in the current app.

Do not assume they have been imported.

Verify:
- All parts.
- Species identification.
- Common and scientific names.
- Duplicates.
- Supplier wording.
- Stock and price information.
- Licensing and permitted use.

Supplier availability information must not be treated as permanent species catalogue information.

---

# PART G – COMPATIBILITY

## 23. General compatibility checker

Available to anyone researching species, including users without My Aquarium.

It must provide an actionable assessment, not just a yes/no result.

Possible outcomes:
- Suitable.
- Suitable with precautions.
- Not recommended.
- Insufficient evidence.

Explain the reasons.

Consider:
- Predation.
- Aggression.
- Fin-nipping.
- Territorial behaviour.
- Size differences.
- Age and sex.
- Group size.
- Breeding behaviour.
- Habitat complexity.
- Hiding spaces.
- Water conditions.
- Feeding and diet.
- Swimming zones.
- Competition.
- Individual temperament.

Explain why apparently compatible species may still injure or kill each other.

## 24. My Aquarium compatibility checker

Use the user's actual aquarium information.

Consider:
- Tank dimensions.
- Tank volume.
- Footprint.
- Existing inhabitants.
- Quantity and group sizes.
- Water parameters.
- Plants.
- Hiding spaces.
- Equipment.
- Existing territorial behaviour.
- Actual stocking conditions.

Do not give an assessment based only on a generic species pairing when the user's tank information changes the result.

## 25. Conflicting compatibility evidence

Investigate conflicting, mismatched or context-dependent compatibility information.

Explain why sources may disagree.

A compatibility result must distinguish:
- Species-level tendencies.
- Individual behaviour.
- Tank-specific suitability.
- Environmental conditions.
- Risk mechanisms.

Do not imply that a pairing is guaranteed safe.

---

# PART H – MY AQUARIUM

## 26. My Aquarium purpose and existing functionality

My Aquarium is a core function of AA.

The user previously confirmed that it was working perfectly. Preserve existing functionality.

My Aquarium must allow users to manage their actual aquariums.

Requirements include:
- Multiple tanks.
- Tank details.
- Tank dimensions.
- Tank volume.
- Water parameters.
- Inhabitants.
- Plants.
- Quantities.
- Maintenance and history.
- Tank-specific compatibility.
- Stocking guidance.

## 27. My Aquarium inhabitants

The confirmed inhabitant scope includes:
- Fish.
- Crustaceans.
- Snails.
- Live aquatic plants.

Plants must not be excluded simply because they are not animals.

### Plant records
Include relevant details such as:
- Plant name.
- Variety.
- Quantity.
- Planting details.
- Tank association.

### Inhabitant management
Users must be able to:
- Add inhabitants.
- Edit existing inhabitants.
- Delete inhabitants.
- Update quantities.
- Correct species identification.

Use compact layouts without losing important information.

## 28. Tank calculator

Provide a tank-volume calculator.

Consider:
- Length.
- Width.
- Height.
- Measurement units.
- Actual water volume where appropriate.

The calculator should not assume that external tank dimensions equal usable water volume.

Support the relevant units. Inches support was previously raised and remains an outstanding confirmation.

## 29. Water parameter tracking

Track relevant water readings and history.

Include:
- Temperature.
- pH.
- Ammonia.
- Nitrite.
- Nitrate.
- GH.
- KH.
- Other relevant measurements where appropriate.

Support chemical and additive tracking:
- Product or substance.
- Quantity added.
- Date and time.
- Reason for use.
- Relevant tank.
- Notes.

Avoid treating every chemical addition as an ordinary water test.

---

# PART I – FAULT FINDING

## 30. Fault Finding purpose

Fault Finding must be a proper diagnostic tool.

It must help beginners who do not know which water test or disease name to search for.

It must also support experienced aquarium keepers who have water readings and detailed observations.

It must not be reduced to a static list of common problems.

## 31. Observation-led reporting

A beginner should be able to describe the problem in ordinary language.

Examples:
- My fish are dying.
- The water is cloudy.
- The water has turned green.
- The fish are swimming strangely.
- Something is growing on the glass.
- My fish are rubbing against objects.
- My fish have white spots.
- The plants are dying.
- The aquarium smells bad.

Allow free-text descriptions.

Do not require the user to know the correct technical term.

## 32. Timeline and additional observations

The system must ask when the problem started and how it has developed.

Examples:
- Started today.
- Started yesterday.
- Fish have been dying over 1–3 days.
- Problem has been present for weeks.
- Symptoms appeared after a water change.
- Symptoms appeared after adding new fish.
- Symptoms appeared after adding medication or chemicals.

Allow additional observations.

Examples:
- White spots.
- Rapid breathing.
- Rubbing against objects.
- Loss of appetite.
- Clamped fins.
- Unusual swimming.
- Visible injuries.
- Changes in colour.
- Fish hiding.
- Sudden deaths.

Do not ignore extra information because it was not part of the original question.

## 33. Optional advanced readings

Experienced users must be able to enter:
- Ammonia.
- Nitrite.
- Nitrate.
- Temperature.
- pH.
- GH.
- KH.

These fields must remain optional.

A beginner must not be prevented from using Fault Finding simply because they have not tested the water.

## 34. Diagnostic logic

Fault Finding must:
1. Understand the user's description.
2. Consider the timeline.
3. Consider all reported symptoms.
4. Consider the aquarium's water type.
5. Use My Aquarium data where available and authorised.
6. Consider relevant water readings.
7. Consider recent changes and events.
8. Identify possible causes.
9. Rank possible causes by evidence and urgency.
10. Explain why each cause is being considered.
11. Recommend useful checks.
12. Suggest safe immediate actions.
13. Ask relevant follow-up questions.
14. Identify urgent warning signs.

It must consider combinations of symptoms.

For example, white spots alone may suggest one issue, but white spots combined with rapid breathing, rubbing and recent fish deaths require a broader assessment.

Do not assume every symptom has one single cause.

## 35. Fault Finding coverage

Research and diagnostic support should include:

### Water appearance
- Green water.
- Cloudy water.
- Brown water.
- Yellow water.
- White or milky water.
- Foam.
- Surface film.
- Unusual particles.
- Unusual smell.

### Water chemistry
- Ammonia problems.
- Nitrite problems.
- Nitrate problems.
- pH instability.
- GH and KH issues.
- Temperature problems.
- Cycling problems.
- Oxygenation problems.

### Fish symptoms
- White spots.
- Rubbing or flashing.
- Rapid breathing.
- Lethargy.
- Loss of appetite.
- Abnormal swimming.
- Injuries.
- Fin damage.
- Unusual growths.
- Deaths.

### Plants
- Melting.
- Yellowing.
- Browning.
- Algae.
- Poor growth.
- Nutrient deficiencies.
- Root or planting problems.

### Invertebrates
- Shrimp losses.
- Moulting problems.
- Snail inactivity.
- Crayfish problems.
- Other species-specific signs.

### Equipment
- Filter failure.
- Heater failure.
- Lighting problems.
- Air pump failure.
- Water circulation.
- Leaks.

## 36. Safety and uncertainty

Fault Finding must not present a suspected diagnosis as confirmed.

It must:
- Identify uncertainty.
- Avoid unsafe medication recommendations.
- Warn against unnecessary chemical additions.
- Avoid recommending drastic water changes without considering the situation.
- Identify urgent ammonia/nitrite and oxygenation risks.
- Explain when expert assistance is needed.
- Avoid recommending treatment that may harm other inhabitants.

---

# PART J – FOOD AND NUTRITION

## 37. Food section

Food remains an outstanding development area.

Include:
- Commercial foods.
- Live foods.
- Frozen foods.
- Fresh foods.
- Plant-based foods.
- Species-specific diets.
- Feeding frequency.
- Portion sizes.
- Nutritional requirements.
- Food storage.
- Overfeeding.
- Deficiencies.
- Feeding behaviour.

Different species have different nutritional needs.

Do not give one universal feeding recommendation.

Food information should link to relevant species profiles.

---

# PART K – MARKETPLACE

## 38. Marketplace development and visibility

Marketplace may be developed privately.

However, the first public release remains an aquarium information/encyclopaedia experience.

If Marketplace is inactive, it must leave no public trace.

No:
- Marketplace navigation.
- Homepage section.
- Placeholder.
- Coming-soon message.
- Seller links.
- Search results.
- Public pages.
- Seller registration.
- Public listings.
- Direct URL access.
- Ordinary-user backend/API access.

Admin-only development may continue.

A controlled activation switch is required.

Earlier audit:
- Screen-level invisibility was checked.
- Backend/API protection was not fully verified.
- Twelve legacy product records existed.

These need a fresh security check before launch.

## 39. Marketplace seller categories

### Registered aquarium shops
- Shop registration.
- Shop profile/page.
- Product and livestock listings.
- Prices and availability.
- Business name.
- General business location.
- Collection and delivery options.
- WhatsApp and/or AA Inbox.

### Hobbyists and small suppliers
- No forced full online shop workflow.
- In-stock lists.
- Prices.
- Availability.
- General location.
- WhatsApp and/or AA Inbox.
- Direct buyer/seller transactions.

### Private once-off sellers
- Initial proposal: free second-hand tank listings.
- No shop registration.
- No commission.
- WhatsApp contact.
- No public residential address.

Whether private sellers may list other second-hand aquarium equipment remains open.

## 40. Buyer Marketplace search

Marketplace should open on a search page before individual seller pages.

Search and filters:
- Species.
- Product.
- Freshwater.
- Marine.
- Brackish.
- Province.
- Town or area.
- Optional distance.
- Availability.
- Collection.
- Delivery.

Show:
- Item.
- Price.
- Availability.
- Seller/shop name.
- General location.
- Collection/delivery options.
- Listing type.

Local collection should be prioritised where practical.

Do not hide shop names.

Do not display private home addresses.

The proposed distance filters of 25, 50 and 100 km are not yet confirmed.

## 41. WhatsApp contact

WhatsApp is a core Marketplace communication requirement.

Registered shops, hobbyists and private sellers must be able to offer WhatsApp contact.

Each seller must be able to select:
- AA Inbox.
- WhatsApp.
- Both.

The buyer sees the contact methods enabled by the seller.

### WhatsApp button

When a buyer selects WhatsApp:
- Open WhatsApp.
- Use the seller's authorised WhatsApp contact.
- Prepare a message.
- Include the listing reference.
- Include the item or species being queried.
- Allow the buyer to edit the message before sending.

Example:

"Hi, I found your listing on Aquarium Adventures. I'm enquiring about [item/species]. Listing reference: [reference]. Is it still available?"

### Private seller protection
- Do not publicly display private seller phone numbers.
- Use the approved WhatsApp link.
- Do not publish residential addresses.
- Share exact collection details privately after an enquiry and agreement.

### WhatsApp tracking limitation

AA cannot automatically read or record ordinary WhatsApp conversations.

AA can associate an enquiry with a listing where technically supported.

It cannot assume:
- The buyer completed a purchase.
- The buyer bought the original quantity.
- The final price.
- Additional products agreed privately.
- The payment was completed.

The final transaction may differ from the original listing enquiry.

The current no-commission model means AA does not need to calculate sales commission from WhatsApp conversations.

## 42. AA Inbox

AA Inbox is an alternative contact method.

The user has not yet confirmed whether AA Inbox must be fully implemented in the first Marketplace release.

Do not silently remove it from the requirements.

Seller contact preferences must be respected.

## 43. Listing types

Keep these separate.

### In-stock lists
- Regularly updated.
- Show price and availability.
- Show last-updated date.
- Unavailable items must be marked unavailable or removed from active results.
- Old lists must not imply guaranteed stock.

### Pre-order lists
- Mandatory cut-off date.
- Cannot publish without a deadline.
- Deadline visible to buyers.
- Automatically close at the cut-off date.
- Disappear from active public search when expired.
- No new enquiries or orders against expired lists.
- Archive rather than delete.
- Retain records for reporting and disputes.
- Admin can extend, close early or restore with an audit trail.
- New uploads create separate pre-order batches.

Expiring a supplier list must never delete a species from the AA directory.

### Regular shop products
- Remain active until sold out, removed or expired.

### Private second-hand listings
- Individual availability.
- Private address protections.

## 44. Supplier document uploads

Sellers must be able to upload original documents without manually converting them.

Desired formats:
- XLS/XLSX.
- PDF.
- CSV.
- DOC/DOCX.
- JPG/PNG.
- Multi-page and scanned documents.

These are desired capabilities, not yet verified Base44 capabilities.

### Processing workflow
1. Upload original document.
2. Extract information.
3. Identify species and products.
4. Extract quantities.
5. Extract prices.
6. Extract availability.
7. Match common and scientific names.
8. Recognise synonyms and spelling variants.
9. Flag uncertain identifications.
10. Flag missing information.
11. Detect duplicates.
12. Show a preview.
13. Allow corrections.
14. Seller confirms.
15. Publish under selected listing type.

### Safeguards
- Preserve original document.
- Never silently change prices.
- Never guess uncertain species.
- Preserve supplier wording.
- Keep corrected identification alongside original wording.
- Do not publish unconfirmed extracted information.
- Allow replacement of old lists without manually deleting every entry.
- Recognise recurring supplier document layouts where possible.

## 45. Seller upload charges

- Seller uploading their own documents through their own seller account: FREE.
- Admin uploading documents under a seller's account: PAID.
- Proposed fee: R30 for 1–10 uploads.
- R30 covers the 1–10 upload bracket, not R30 per document.
- Further upload brackets remain undecided.
- Charge must be associated with the correct seller account.
- Record the Admin who performed the upload.
- Record the service charge.

---

# PART L – SUBSCRIPTIONS AND PAYMENTS

## 46. Current business model

The current operating direction is monthly subscriptions.

This applies to:
- Ordinary users.
- Registered aquarium shops.
- Hobbyist and small suppliers.

The seller rate should be flat, avoiding separate complicated pricing structures for shops and hobbyists.

### Seller fee
- Proposed: R85 per month.
- Not yet finally confirmed.
- Same flat rate for shops and hobbyists.

### Ordinary user fee
- Monthly subscription for now.
- Amount undecided.
- Admin-controlled.

### No commission
The current model has no sales commission.

AA does not charge a percentage of seller transactions.

This includes sales completed through:
- WhatsApp.
- AA Inbox.
- Direct buyer/seller arrangements.

## 47. Direct payments and refunds

Buyer pays seller directly.

AA does not:
- Collect buyer funds.
- Hold buyer money.
- Pay sellers.
- Process buyer refunds.
- Arrange delivery.
- Act as transaction intermediary.

Seller handles:
- Payments.
- Cancellations.
- Returns.
- Refunds.
- Collection.
- Delivery.
- Direct transaction disputes.

AA may provide complaint reporting and seller-accountability processes.

Legal review is still required for applicable South African consumer, privacy and electronic-commerce obligations.

## 48. Admin pricing controls

Admin must be able to:
- Change ordinary-user monthly subscription.
- Change flat seller monthly subscription.
- Change Admin-upload charges.
- Add further upload brackets.
- Apply individual exemptions.
- Grant promotional free access.
- Set effective dates.
- Review pricing before activation.
- Notify affected users.
- View payment and renewal status.
- Retain fee history.

Historical payments must never be recalculated using new rates.

## 49. Once-off / monthly selection switch

The once-off purchase and monthly subscription selection switch has been built by the user.

Both options must remain available in the system.

**Current selection: Monthly subscription for everyone for now.**

The user has not made a permanent decision to abandon once-off payment.

Admin must be able to:
- Change the active payment model.
- Change the amount.
- Apply effective dates.
- Preserve existing payment records.
- Preserve existing access entitlements.

If once-off purchase is selected in future, it unlocks the applicable permanent access entitlement.

If monthly subscription is selected, access depends on subscription status.

Expired payment must not delete My Aquarium data.

## 50. Individual promotional free access

Admin must have an individual free-access selection for users.

Use cases:
- Promotions.
- Influencers.
- Aquarium experts.
- Selected hobbyists.
- Rewards.
- Special arrangements.

Support:
- Permanent free access.
- Free access until a selected date.
- Activation and cancellation.
- Reason.
- Admin identity.
- Start and expiry dates.

Promotional free access must not automatically grant Admin privileges.

## 51. Historical pricing proposals

Keep these as historical proposals, not active charges:
- 3% sales commission.
- R500 accumulated-sales rule.
- R30 illustrative monthly shop fee.
- R39 ordinary-user subscription after a 60-day trial.
- Separate yearly seller fees.

The current direction is monthly subscriptions and no commission.

---

# PART M – USER ACCOUNTS AND ADMINISTRATION

## 52. User registration and recovery

Every user needs:
- Unique username.
- Password.
- Secure sign-in.
- Verified email and/or mobile number for recovery.
- Forgot-password process.
- Secure new-device sign-in.
- Ability to revoke access from a lost or stolen phone.

Account data must belong to the account, not the physical phone.

Users must be able to sign in on a replacement phone and recover their aquarium information.

Username alone is not sufficient for secure account recovery.

## 53. Admin promotion and roles

Admin must have a selection switch for making another user an Admin.

Authorised Admins must be able to:
- Promote users.
- Revoke Admin privileges.
- Assign permissions.
- View role status.
- See role-change history.

Admin accounts receive complimentary access to paid user features.

Admin access must be separate from promotional free access.

Only authorised Admins may promote or demote users.

Permissions must be enforced server-side.

Prevent accidental removal of the last active Admin.

## 54. Admin operates on behalf of any user

Admin must be able to operate on behalf of any registered user.

This includes:
- Uploading documents.
- Creating listings.
- Editing listings.
- Deleting listings.
- Updating stock.
- Changing prices.
- Updating seller details.
- Correcting information.
- Managing user content.
- Assisting with account management.

### Accountability
Record:
- Actual Admin identity.
- Affected user.
- Action.
- Date and time.
- Relevant before-and-after information.

Never expose passwords.

Do not allow invisible impersonation.

The user should be able to see relevant changes made on their behalf.

## 55. Account suspension and deletion

Admin must be able to:
- Suspend accounts.
- Temporarily deactivate accounts.
- Restrict access.
- Restore accounts.
- Delete accounts.

### Exceptional deletion

Permanent account deletion is intended for serious situations, when things go south, serious misconduct occurs or there is another justified reason.

It is not intended as a routine management function.

Requirements:
- Additional confirmation.
- Reason for deletion.
- Admin identity.
- Date and time.
- Suspension option before deletion where appropriate.
- Appropriate data removal or anonymisation.
- Retention of legally required records.
- Prevent access after deletion.
- Do not delete shared catalogue information.
- Do not delete other users' information.

Recoverable deletion should be used where possible.

---

# PART N – BRANDING, LICENSING AND DATA PROTECTION

## 56. Branding

Official logo file previously identified:

`Aquarium Adventure logo brighter betta.png`

Upload to Base44 was not confirmed.

Do not claim the logo is installed until verified.

## 57. Images and data licensing

- Verify image rights.
- Verify data usage permissions.
- Avoid unauthorised copying.
- Maintain source references.
- Avoid duplicate or incorrect photographs.
- Do not assume public availability means commercial-use permission.

## 58. User and seller privacy

- Protect user account details.
- Protect private seller phone numbers.
- Protect residential addresses.
- Restrict Admin data access to authorised functions.
- Keep audit records.
- Avoid exposing private information in public listings.
- Apply appropriate South African privacy requirements.

---

# PART O – BASE44 STATUS AND DEVELOPMENT CONTROL

## 59. Base44 known status

Last known app version:

`0f2daed410a35ebd989fc32aecd8d36030b6ff33`

This may no longer be current.

Historical observations:
- Marketplace screen-level visibility was checked.
- Backend/API security remained unverified.
- Twelve legacy product records existed.
- Admin functions remained incomplete.
- Food and Fault Finding were outstanding.
- Seven profile photos were missing.
- Supplier materials were not confirmed imported.
- AI search build/lint passed, but live responses were not verified.
- My Aquarium had previously been confirmed working by the user.

These are historical observations and must be rechecked.

## 60. Base44 credits

- Integration credits were exhausted on 17 December 2026.
- User prefers waiting until January rather than upgrading solely for AA.
- Do not retry Base44 sandbox tools until the user confirms credits have renewed or been added.
- User may continue using remaining builder messages directly.
- When Base44 tool use resumes, read the previous Base44 readme once before other Base44 tools.

## 61. Base44 change and testing procedure

For each change:
1. Check the current app state.
2. Compare against this register.
3. Identify affected existing functionality.
4. Implement the requested change.
5. Test it.
6. Check permissions.
7. Check mobile layout.
8. Check related navigation.
9. Check data integrity.
10. Record feedback.
11. Update the register.

Do not treat a successful build or lint as proof that the live feature works.

---

# PART P – OUTSTANDING DECISIONS

## 62. Homepage and navigation
1. Confirm the exact four main homepage category buttons and order against the approved design.
2. Confirm the complete category navigation beyond the recovered Fish and Crustaceans structures.

## 63. Directory
3. Complete Snails subcategories.
4. Complete Plants subcategories.
5. Confirm other aquatic organism categories.
6. Confirm whether additional fish groups need their own subcategories.

## 64. Aquarium types and tanks
7. Recover and confirm the exact tank-type and setup subcategory hierarchy previously discussed.
8. Confirm how aquarium purpose/type categories should appear alongside water types.
9. Confirm any additional tank styles that need dedicated guides.

Do not treat unapproved examples as confirmed categories.

## 65. My Aquarium
10. Confirm inches support in tank calculator.
11. Confirm final chemical/additive tracking layout.
12. Confirm any additional aquarium history or maintenance fields.

## 66. Catalogue and research
13. Confirm current profile and publication totals.
14. Reconcile the five previously uploaded research batches.
15. Verify Aqua Marindo Part 3.
16. Confirm missing photos.
17. Confirm crab profile status.
18. Confirm visibility rules for incomplete profiles.

## 67. Marketplace
19. Confirm R85 monthly flat seller fee.
20. Set ordinary-user monthly subscription amount.
21. Decide whether ordinary users receive any trial period.
22. Confirm free browsing features.
23. Confirm what happens to My Aquarium access after subscription expiry.
24. Confirm payment provider and payment methods.
25. Confirm further Admin-upload pricing brackets.
26. Confirm how Admin-upload charges are collected.
27. Confirm private seller listing scope.
28. Confirm collection and delivery options.
29. Confirm distance filters.
30. Confirm first-release AA Inbox scope.
31. Confirm seller contact preferences.
32. Confirm Marketplace activation conditions.
33. Confirm supplier-list outdated warnings.

## 68. Admin and security
34. Confirm whether multiple Admin permission levels are needed.
35. Confirm whether permanent deletion requires a second Admin approval.
36. Confirm data retention periods.
37. Confirm the exact audit history available to users and Admins.

---

# PART Q – PRIORITIES

## 69. Development priorities

### Priority 1 – App structure
- Correct homepage.
- Consistent navigation.
- Water-type hierarchy.
- Fish subcategories.
- Crustacean subcategories.
- Snail and plant categories.
- Aquarium and tank structure.

### Priority 2 – Core catalogue
- Research.
- Species identification.
- Species profiles.
- Image population.
- Catalogue inventory.
- Progressive publication.

### Priority 3 – My Aquarium
- Preserve working features.
- Inhabitants.
- Plants.
- Tank calculator.
- Water tracking.
- Additive tracking.
- Compatibility.

### Priority 4 – Fault Finding
- Observation-led input.
- Timeline.
- Optional readings.
- Combined symptom analysis.
- Ranked possible causes.
- Safe actions.
- Urgent warnings.

### Priority 5 – Educational sections
- Beginner Aquarium Startup Guide.
- Food.
- Tank setup guidance.
- Breeding.
- Health and care.

### Priority 6 – Admin
- User management.
- Role management.
- Pricing.
- Free access.
- Operate on behalf of users.
- Account suspension and exceptional deletion.
- Audit history.

### Priority 7 – Marketplace development
- Seller types.
- Buyer search.
- Listings.
- WhatsApp.
- AA Inbox.
- Supplier uploads.
- Subscription billing.
- Privacy and security.

### Priority 8 – Testing and release
- Mobile testing.
- Search testing.
- Catalogue testing.
- Permission testing.
- Payment testing.
- WhatsApp testing.
- Account recovery.
- Backend/API security.
- Public release controls.

---

# PART R – VERSION HISTORY

## 70. Version 1.20

This version corrects the previous incomplete register by restoring the detailed Aquarium Adventures app structure and separating it from Marketplace.

It explicitly records:

1. Homepage mobile-first layout.
2. Category-button design.
3. Consistent directory hierarchy.
4. Fish → Freshwater, Saltwater, Brackish.
5. Catfish subcategories.
6. Cichlid subcategories.
7. Crustaceans → Shrimp, Crayfish, Crabs, Other Crustaceans.
8. Snails and Plants as proper categories.
9. Water-type consistency throughout the app.
10. Aquarium and tank suitability requirements.
11. Beginner Aquarium Startup Guide.
12. Fish-first selection and tank-readiness checks.
13. Species profile structure.
14. Common and scientific name recognition.
15. AI-assisted search.
16. Research scope and standards.
17. Catalogue inventory and publication workflow.
18. Progressive research and publication.
19. Compatibility checkers.
20. My Aquarium and inhabitant management.
21. Tank calculator and water tracking.
22. Complete Fault Finding requirements.
23. Food and nutrition.
24. Marketplace access and release controls.
25. Seller types and buyer search.
26. WhatsApp and AA Inbox.
27. Supplier listing types and document uploads.
28. Monthly subscriptions and no commission.
29. Admin-upload service fees.
30. User accounts, security and recovery.
31. Admin roles and free access.
32. Admin operating on behalf of users.
33. Exceptional account deletion.
34. Branding, image licensing and privacy.
35. Base44 implementation and testing controls.

**Register status:** Active working document.

**Important:** This is a requirements register. It does not claim that every item has been implemented in Base44.

The exact tank-type hierarchy and certain category subcategories remain open because the original decisions could not be fully recovered. They must be confirmed from the earlier discussion or by the user, not invented.

**Next review:** Compare the full register against the current Base44 app and the user's next implementation feedback.

---

# PART S – AUDIT RECONCILIATION (ADDED 24 DECEMBER 2026)

## 71. Audit reconciliation

**Reconciliation date:** 24 December 2026
**Remote `main` inspected at commit:** `ae1728006aa7ee727e31319199d251931817c95f`; re-checked and rebased on `3ac4ff25fb93ef3d164ea9add4737ba1d6a2960d` before publication (two documentation-only commits added the 24 Dec deep-audit records below)
**Nature of this section:** Additive record only. No earlier entry above has been altered or removed. No status below is upgraded beyond what the linked document itself states.

### 71.1 Evidence limits

- **Audit 02 and Audit 03 were not found.** No file, branch, pull request, issue or commit in `spanseg-gif/AA` carries those references or titles, and no Audit 03 verification report exists in the repository. Their findings must not be inferred.
- **Codex session feedback was not recoverable.** Codex session transcripts are not stored in the repository and could not be accessed. No feedback or corrections from those sessions are recorded here.
- **Action required from the user:** supply the Audit 02, Audit 03 and Audit 03 verification reports, plus the Codex feedback, or confirm they should be re-created. Until then these entries stay **Open – Not recovered**.

### 71.2 Audit index

Status key: **Verified** = findings are evidence-based in the linked document at the stated date. **Reported** = recorded in the linked document but not independently re-verified by this reconciliation. Re-verification against current `main` has not been performed for any entry.

| Ref | Document | Date | Findings basis | Current status |
|---|---|---|---|---|
| DEEP-AUDIT-2026-12-24 | [CATALOGUE_POPULATION_STATUS.md](../CATALOGUE_POPULATION_STATUS.md) and [IMPLEMENTATION_STATUS.md](../IMPLEMENTATION_STATUS.md), sections dated 24 December 2026 | 24 Dec 2026 (deep audits #907 and #909; deployment run #990) | Reported in those sections (#909 inventory: 1,115 records; Fish 734, Shrimp 7, Snails 29, other invertebrates 5, Plants 340; 145/181 image URLs observed rendering). Source head reviewed `ae1728006aa7`. Not re-verified here | Implemented not yet verified; current-`main` deep audit outstanding; 36 image-render gaps open |
| PR4-AUDIT-2026-12-19 | [PR4_TRANSFORMATION_AUDIT_2026-12-19.md](../audits/PR4_TRANSFORMATION_AUDIT_2026-12-19.md) | 19 and 20 Dec 2026 | Recovered verbatim from two PR #4 comments; reported by the author, not re-verified (617 candidates, 40 plants, 7 previews at that point) | Open; PR #4 still draft/open |
| GH-MAIN-2026-12-20 | [GITHUB_MAIN_AUDIT_2026-12-20.md](../GITHUB_MAIN_AUDIT_2026-12-20.md) | 20 Dec 2026 (snapshot `f2f9e84dac86`) | Verified (counts calculated from source files at that snapshot) | Open |
| PREVIEW-2026-12-18 | [PREVIEW_REVIEW_2026-12-18.md](../PREVIEW_REVIEW_2026-12-18.md) | 18 Dec 2026 | User review of six preview images (reported; not fixed per document) | Open |
| RUN-852 | [VERIFICATION_FIX_RUN_852.md](../VERIFICATION_FIX_RUN_852.md) | Document undated; PR #18 merged 21 Dec 2026 | Confirmed failure cause: two image URLs returned HTTP 403 | Fix committed; fresh verification pending |
| STAGE1-IMG | [IMAGE_VERIFICATION_STAGE_1_FIX.md](../IMAGE_VERIFICATION_STAGE_1_FIX.md) | 21 Dec 2026 | Confirmed defect in run #853 checker coverage | Repair merged (PR #19, #20, #21); live verification pending; PR #22 open |
| REUSE-2026-12-23 | [RESEARCH_REUSE_AUDIT_2026-12-23.md](../RESEARCH_REUSE_AUDIT_2026-12-23.md) | 23 Dec 2026 (base `fa1ca5af4053`) | Verified (internal source audit; merged in PR #23) | Open |
| B44-TRANSFER-2026-12-23 | [BASE44_TRANSFER_AUDIT.md](../BASE44_TRANSFER_AUDIT.md) | 23 Dec 2026 | Verified against preserved export; safeguards "awaiting CI result" per document | Open |
| B44-18-RECOVERY | [BASE44_18_SOURCE_ONLY_RECOVERY.md](../BASE44_18_SOURCE_ONLY_RECOVERY.md) | 23 Dec 2026 | Reconciliation register (PRs #25–#28) | Reconciliation aid only; ambiguous OCR labels left for follow-up; profiles, images, licences and SA regulatory checks not claimed complete. Open |
| B44-BASELINE | [BASE44_AUDIT.md](../BASE44_AUDIT.md) | n/a | Not performed; historical figures only | Unverified |
| AUDIT-02 | Not found | Unknown | Not recovered | Open – Not recovered |
| AUDIT-03 | Not found | Unknown | Not recovered | Open – Not recovered |
| AUDIT-03-VERIFY | Not found | Unknown | Not recovered | Open – Not recovered |

### 71.3 Findings and outstanding actions (summarised from the linked documents)

**GH-MAIN-2026-12-20 (verified at snapshot)**
- 637 candidate records in `catalogue-research.ts` (614 Fish, 23 Snails/molluscs, 0 Crustaceans); 284 distinct scientific-name strings, so not 637 taxa. 340 plant records; 7 fish previews; 0 completed fish or plant profiles.
- 22 candidates lack research-trace fields; 12 lack batch provenance; 42 fish and all 23 mollusc candidates lack water type.
- Outstanding: reconcile duplicates, synonyms and genus-level identities; resolve provenance and water-type gaps; extend crustacean, marine, coral, plant and invertebrate coverage; build evidence-backed dossiers; manual phone review. Build and Pages deployment passing does not prove on-device behaviour.
- Counts are as at that snapshot and must be re-verified before being quoted as current.

**REUSE-2026-12-23 (verified)**
- 340 plants: 40 individually written (batches 1–2), 200 with item-specific text (3–12), 100 with generic placeholder text (13–17). 220 have no image URL. 336 have a pending/verify South African regulatory field. 61 carry pond/wetland/paludarium wording (screening flag only).
- Outstanding: per-record evidence checks, replace generic summaries, locate images (retain existing licence metadata), species-level aquarium-suitability decisions, no automatic publication of non-aquatic plants. Profile enrichment, fish/invertebrate migration and live verification are stated as not yet implemented.

**B44-TRANSFER-2026-12-23**
- Four code defects recorded as implemented, awaiting CI result: placeholder `unresolved` identity collision, Corydoradinae placement, raw plant source preservation, TypeScript type error. A verification script was added to the deployment build. It verifies mechanical reconciliation only, not identity, suitability, water type, image rights or publication readiness.
- Open: ambiguous last-write-wins duplicate matching; 27 `duplicate_of_id` links not authoritative; 19 entries with no water type that currently show in every water-type directory; no entry-to-batch foreign key; no image provenance in the source; imported plants all assigned batch 18; excluded rows merged into existing records keep prior status; aquarium-scope review (Soldier Croaker, unresolved invertebrates, mixed OCR fragment).
- Later PRs #25–#28 addressed some source-only crosswalks; this reconciliation has not re-checked whether the items above are now closed, so they remain open.

**PREVIEW-2026-12-18 (user feedback, recorded in the document)**
- Required corrections: logo/emblem presentation, My Aquarium multi-tank workspaces, Fault Finding, Chemistry and Beginner Tank placement, Fish → Livebearers navigation. The document states these are not claimed as fixed. This reconciliation has not checked later PRs (for example #29 Fault Finding action plans), so all remain open.

**RUN-852 and STAGE1-IMG**
- Run 852: two assigned image URLs returned HTTP 403 (L002 Tiger Pleco, Dactylastele burnupi). Fix committed; fresh workflow and live visual verification pending.
- Run #853: the checker visited only three freshwater fish groups, so `renderedCatalogueImages: 1` was not a reliable measure. First post-merge live attempt failed at water-type launcher detection. Image coverage is unchanged (last known 1,113 records, 181 with images, 932 without). External-host 429 responses must be reported as inconclusive, not as broken URLs.
- Outstanding: complete live verification pass and durable-baseline update only after all blocking checks pass.

### 71.4 Decisions and corrective actions

| Item | Status |
|---|---|
| Locate Audit 02, Audit 03 and the Audit 03 verification report | Open – Not recovered; searched all git history, branches, 29 PRs, issues, comments and local files on 24 Dec 2026 without a match; user input required |
| Recover Codex session feedback and corrections | Open – Not recovered; user input required |
| Re-verify every count in 71.3 against current `main` | Open |
| Record Audit 02 / Audit 03 findings once supplied, as Verified or Reported | Open |
| Proposed fixes in the linked documents | Not marked complete; closure needs build, deployment and live evidence |

### 71.5 Reconciliation notes and discrepancy register

- **Diff explanation:** The earlier "newline-only" description of this register's diff was incomplete. The real change is +72/−1 lines at that time: the single deletion is the old final line, which lacked an end-of-file newline, and the other lines are new content (a pointer in §20 and Part S). Original requirement text is unchanged.
- **Addendum status:** Part S is a labelled addendum added on user instruction. Other documents that call this file "verbatim" now say so with this exception.
- **Counts differ between audit points** (PR4: 617 candidates / 40 plants; 20 Dec: 637 / 340; Stage 1: 1,113 records; deep audit #909: 1,115 records). They are not merged. A fresh recount on current `main` is open.
- **Full numbered register (17 discrepancies):** [AUDIT_DISCREPANCY_REGISTER_2026-12-24.md](../audits/AUDIT_DISCREPANCY_REGISTER_2026-12-24.md). Totals after the 24 Dec discrepancy-register correction: 11 completed and verified, 1 implemented not yet verified (item 13: fresh catalogue audit rerun still pending), 1 not implemented (item 16: item-by-item image, identity and water-type verification remains open), and 4 blocked (Audit 02, Audit 03, Audit 03 verification report, Codex feedback). The audit repair is not complete.
