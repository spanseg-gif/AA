# Aquarium Adventures — AI-generated artwork attribution register

Updated: 29 December 2026  
Repository: `spanseg-gif/AA`  
Purpose: Keep AI-generated catalogue artwork distinguishable from documentary photographs and record the project-owner's attribution and reuse instruction.

## Attribution and reuse convention

For the AI-generated artwork listed below, the project owner has instructed Aquarium Adventures to use **Aquarium Adventures (AA)** as the creator/attribution label and has authorised reuse within the AA project.

Standard attribution:
- Creator / credit: **Aquarium Adventures (AA) — AI-generated artwork**
- Rights basis: **AI-generated artwork; reuse authorised by the Aquarium Adventures project owner for use within Aquarium Adventures.**
- Licence note: This is **not** a Creative Commons licence. Applicable image-provider terms still apply. Do not imply that the artwork is public domain or that unrestricted third-party reuse is authorised.
- Image type: AI-generated illustration, not a documentary photograph.
- Keep artwork replaceable and retain any species-identity/morphology caveat already recorded.

## Identified artwork

| Artwork / intended subject | Generator / provenance | Current data location | Notes |
|---|---|---|---|
| Whiptail catfish — *Rineloricaria fallax* | Meta AI; user-provided artwork | `src/data/generated-catalogue-images.ts` | User-confirmed artwork; fine morphology remains unverified. |
| Common Whiptail Catfish — *Rineloricaria eigenmanni* | Meta AI; user-provided artwork | `src/data/generated-catalogue-images.ts` | User-confirmed artwork; fine morphology remains unverified. |
| Twig Catfish / Farlowella group | Meta AI; user-provided artwork | `src/data/generated-catalogue-images.ts` | Genus/group-level match only; do not imply exact species. |
| Myers' giant kuhli loach — *Pangio myersi* | Magnific, P-Image Ideogram | `src/data/catalogue-profiles.ts` | User-approved illustration; not a documentary photograph; morphology caveat retained. |
| Lyons' cichlid — *Amphilophus lyonsi* | Magnific, automatic model routing | `src/data/catalogue-profiles.ts` | AI catalogue illustration; exact species morphology not independently confirmed. |
| Bronze Cory artwork | Generator/provenance not recorded in the current catalogue data | `images/catalogue/bronze-cory-ai.jpg` and mirrored `public/images/catalogue/bronze-cory-ai.jpg` | Filename indicates AI artwork, but no canonical record currently references it. Do not replace the existing Bronze Cory catalogue image or publish this asset until its intended assignment is confirmed in the project data. |

## Exclusions / not assumed to be AI-generated

Do not automatically classify files merely because their names contain `user-`, or because they are illustrations. User-uploaded photographs and generated images must remain distinct. Canva image-generation jobs that were still pending export/import are not counted as completed artwork here.

## Verification status

- AI attribution and AA project-reuse wording updated in the existing Meta AI and Magnific data records.
- Bronze Cory asset identified in the repository but not assigned to a catalogue record.
- No new CC licence has been invented or applied.
- Asset integrity, production build, deployment and live image rendering must be verified separately before the artwork batch is called complete.
