# Aquarium Adventures — Catalogue Source and Image Discovery Standard

**Status:** Required workflow for all catalogue work  
**Primary repository:** `spanseg-gif/AA`  
**Primary branch:** `main`  
**Applies to:** Existing listings, new research batches, fish, plants, snails, shrimp, crabs, corals, anemones and all other organism catalogue groups.

## 1. Required rule

Every catalogue listing must go through a combined information-research and image-discovery pass. Do not treat image discovery as an optional later task.

The normal sequence is:

1. Resolve the organism's identity and search existing catalogue records before creating anything.
2. Research the organism using its common name, accepted scientific name, former combinations, synonyms and known trade names.
3. Discover candidate photographs using image search (including Google Images and Google AI Overview as discovery interfaces), specialist aquarium references, scientific publications, museums, biodiversity repositories and image archives.
4. Trace every candidate photograph to its original hosting page or rights-holder record.
5. Verify that the photograph depicts the correct taxon or clearly identified form, and assess whether it is suitable for the intended listing.
6. Verify reuse rights and attribution requirements from the original source or rights-holder—not from Google's display, an AI summary, a search thumbnail or a copied image on an aggregator.
7. Record information sources, image source, creator, licence, evidence, uncertainty and review date in the research record.
8. Update the canonical GitHub catalogue data and image asset only when the evidence and rights gates pass.
9. Run duplicate, data-integrity, type-check, production-build and relevant catalogue display checks before the batch is considered complete.

Apply this workflow to the backlog of existing listings as well as all future batches. Do not assume an existing image is cleared merely because it is already present.

## 2. Discovery sources and their roles

Use discovery sources broadly, but distinguish discovery from evidence:

- **Google Search, Google Images and Google AI Overviews:** useful for discovering names, image candidates, source pages and alternative search terms. An AI Overview is a lead, not an authoritative species determination or an image licence.
- **Specialist aquarium references:** useful for practical husbandry, identification, habitat and trade-name context. Examples include Seriously Fish and reputable specialist publications.
- **Taxonomic and biodiversity references:** use accepted taxonomic authorities, FishBase, GBIF, Catalogue of Life and relevant museum collections where appropriate. Check whether the taxon concept and date match the listing.
- **Scientific literature:** use primary descriptions, revisions, field studies and peer-reviewed work for taxonomy, distribution, ecology and species-specific details.
- **Image repositories:** Wikimedia Commons, iNaturalist, museum collections and other repositories can provide reusable images, but each file's licence and any restrictions must be checked individually.
- **Aquarist Atlas:** inspect each species page and each photograph separately. Record the exact taxon, image title, photographer, image-host/original-file URL and the rights statement for that specific photograph. The Atlas terms state that photos in named-author articles belong to their authors and are displayed with permission; that display permission is not a reuse licence, so request permission before copying those photos. Some individual gallery entries link to separately licensed originals (for example, a Wikimedia Commons file marked CC0 or CC BY); those may be used only after opening and checking that exact original file and satisfying its licence and attribution conditions. Download and add each cleared original individually—never bulk-copy the Atlas or scrape its image collection. Do not reuse Atlas-hosted copyrighted images merely because the page displays them.
- **Retailers and hobbyist pages:** useful for discovering trade availability and candidate photographs. Do not assume their photos are reusable; obtain an explicit licence or permission.

Prefer primary and authoritative sources for claims. Use multiple independent sources for important care and identification claims. Record source disagreements instead of averaging incompatible figures.

## 3. Information research record

For each organism, record as relevant:

- Stable catalogue ID; primary common name; accepted scientific name; synonyms, former combinations and spelling variants.
- Identification features and lookalike species; sex, age, morph, hybrid or captive-bred form where relevant.
- Native distribution, habitat and ecology.
- Adult size, life stage, growth and lifespan where supported.
- Water type and supported environmental ranges, with source context.
- Aquarium footprint, social/group needs, behaviour, diet and feeding zone.
- Compatibility, predation/aggression risks and community suitability with reasons.
- Reproduction: breeding conditions, eggs or young, parental care.
- Health and common problems.
- Conservation, invasive-species, import/possession and South African legal considerations where applicable.
- Source title, author/publisher, URL/DOI, publication date, access/review date, claims supported, evidence quality and limitations.

Use common names as the prominent public labels. Scientific names and synonyms remain searchable and visible as supporting taxonomy.

## 4. Image verification and reuse gate

A photograph may be marked **CLEARED** only when all of the following are recorded:

1. **Original source:** stable URL to the original page or rights-holder record, not just a Google thumbnail or AI Overview.
2. **Identity:** source caption/metadata and visible features reasonably support the target species. Check lookalikes, sex, age, colour morph, hybrid status and ornamental varieties.
3. **Creator:** photographer/creator is named, or the source explicitly records the creator as unknown.
4. **Rights basis:** exact licence and version, public-domain basis, or explicit written permission is recorded.
5. **Conditions:** attribution wording, share-alike requirements, non-commercial limits, no-derivatives terms, territory/expiry limits and other conditions are checked.
6. **Asset integrity:** the image is not watermarked, misleadingly cropped, AI-generated but presented as a real specimen, or copied from a source whose rights cannot be established.
7. **Display metadata:** credit and licence information can be retained alongside the asset and displayed where required.

A Creative Commons licence is not automatically suitable: **NC** is not cleared for commercial use; **ND** does not permit adapted versions; **SA** requires compatible share-alike treatment. Check the actual licence terms and any third-party rights noted by the source. Public-domain claims must be supported by the source and applicable rights basis.

### Image status values

- `cleared`: species match and reuse rights verified; eligible for catalogue use.
- `needs_review`: promising candidate, but identity, source, creator or rights evidence is incomplete.
- `permission_required`: source is known but explicit permission is needed or pending.
- `not_reusable`: licence/terms prohibit intended use or rights cannot be established.
- `no_match_found`: no suitable, adequately identified candidate found yet.
- `rejected_identity`: image does not depict the listed taxon or is too ambiguous.

Only `cleared` images may be assigned as approved catalogue images. Other statuses must remain internal follow-up items and must not be presented as verified species images. Never fill an image gap with a likely-but-unverified species photo.

## 5. Required image metadata

Keep these fields (or their existing equivalent) for every selected image:

- `imageUrl`: actual asset URL used by the app.
- `imageSourceUrl`: original source/rights-holder page.
- `imageCredit`: creator/photographer and required attribution.
- `imageLicense`: exact licence name/version or documented permission/public-domain basis.
- `imageStatus`: one of the controlled status values above.
- `imageReviewedAt`: date rights and identity were last checked.
- `imageNotes`: identity reasoning, restrictions, adaptations and unresolved caveats.

Do not invent a photographer, licence, source URL or permission. If the current TypeScript schema uses different field names, preserve its existing conventions while ensuring the same information is represented. Do not break existing stable IDs or catalogue data contracts.

## 6. Use of candidate images

- Prefer a clear, accurately identified photograph of the organism in a natural or representative form.
- Use more than one image when it adds identification value (for example male/female, juvenile/adult or a documented morph), but label each form accurately.
- Display only photographs that actually exist and are assigned to that species/form with required provenance and an allowed status. If a sex, life stage or variety has no available image, do not render an empty image slot, placeholder card or substitute photograph. Research text may still describe the form.
- Do not treat a genus-level Google result as evidence for a particular species.
- Do not reuse an image solely because it appears in an AI Overview, search panel, retailer listing or social post.
- Do not hotlink an image where the source terms prohibit it or where the image may disappear. Prefer a stable, permitted asset copy in the repository when technically and legally appropriate, retaining full attribution and licence metadata.
- If local optimisation, cropping or format conversion changes the file, record that it was modified and comply with the licence.
- If no image passes the gate, keep the listing usable with the approved no-image state and retain a follow-up record.

## 7. Applying the standard to the existing catalogue

This is a backlog requirement, not only a rule for new entries:

- Audit existing fish, plant, snail, shrimp, crab, coral, anemone and other organism listings by stable ID.
- Re-check existing images and their source/rights metadata. A populated image URL is not proof of a cleared image.
- Research missing or weak organism information using the source process above.
- Correct wrong or ambiguous identities and preserve former names as searchable aliases rather than creating duplicate records.
- Add verified information and cleared images to the existing canonical listing.
- Keep unresolved items visible in internal inventory as follow-ups; do not count them as complete.
- Maintain separate counts for candidates, researched drafts, image-cleared records and completed/published profiles. Image clearance alone does not complete a profile.

Work in manageable batches and publish accurate incremental updates. Do not wait for the entire catalogue to be researched before improving entries that pass the review gates.

## 8. GitHub implementation and verification

GitHub repository `spanseg-gif/AA` is the sole project source of truth and implementation target for this work.

For each batch:

1. Work on a named branch and preserve stable IDs.
2. Update the appropriate source data, research notes, image assets and inventory/status register.
3. Include a concise batch summary: items reviewed, identities resolved, source records added, images cleared, images held/rejected, and profile fields updated.
4. Check for duplicate IDs, duplicate taxa, alias collisions, missing required image metadata and invalid image status values.
5. Run the repository's type-check and production build, plus relevant image-loading/catalogue tests.
6. Fix every build or verification failure before proceeding to the next batch.
7. Confirm the workflow result belongs to the latest commit in the proposed change.
8. Do not describe changes as live or deployed until the merge and deployment have been verified.

Do not change the water-type-based home screen, navigation, or unrelated design as part of catalogue research work.

## 9. Batch completion checklist

A batch is complete only when each item has a recorded outcome for:

- [ ] Existing record/duplicate check completed.
- [ ] Common name and accepted scientific identity checked.
- [ ] Synonyms and spelling variants captured where known.
- [ ] Species information researched with traceable sources.
- [ ] Important conflicts and uncertainty recorded.
- [ ] South African legal/conservation concerns checked where relevant.
- [ ] Image discovery attempted and outcome recorded.
- [ ] Every selected image traced to its original source.
- [ ] Species identity and image suitability checked.
- [ ] Reuse rights, creator and attribution verified for every image marked cleared.
- [ ] Required image metadata saved with the listing.
- [ ] Inventory counts and unresolved follow-ups updated.
- [ ] Duplicate/data-integrity checks passed.
- [ ] Type-check and production build passed on the latest batch commit.
- [ ] Deployment status reported accurately.

**Non-negotiable:** never trade accuracy or image rights for a higher completion percentage. An honest `needs_review` or `no_match_found` status is better than a guessed species fact or an unlicensed photograph.
