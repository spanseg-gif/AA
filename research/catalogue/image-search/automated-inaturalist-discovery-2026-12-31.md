# Automated aquarium image discovery

**Run date:** 2026-12-31
**Sources:** iNaturalist public API and Wikimedia Commons API.
**Photo licences requested:** CC0, CC BY, CC BY-SA.

## Results

- Catalogue research records scanned: 159
- Records eligible for this pass: 37
- New image candidates attached to the ID-keyed JSON registry: 0
- No licensed exact-taxon iNaturalist observation returned: 37
- Wikimedia Commons individual name searches completed: 8
- Commons candidates attached for human review: 2
- No matching reusable Commons image found: 2
- Skipped (already has image/candidate, excluded status, or unresolved/non-binomial identity): 122
- API errors: 33

iNaturalist now resolves the accepted species taxon first and searches licensed research-grade observations by taxon ID. If none is found, Wikimedia Commons searches scientific names, common names and aliases individually. All new candidates remain needs_review; lookalikes are labelled and existing or user-approved images are never overwritten.

## API errors

- `pseudohemiodon-apithanos`: HTTP 429 from commons.wikimedia.org; further requests to this source are paused for this run
- `lamontichthys-filamentosus`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-diloma-sinensis`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-turbo-coronatus`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-stomatella-rosacea`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-trochus-cariniferus`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-diloma-tabularis`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-nassarius-arcularius-plicatus`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `amatolacypris-trevelyani`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `lacustricola-myaposae`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `nothobranchius-rachovii`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `sandelia-bainsii`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `monodactylus-kottelati`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `pseudomugil-inconspicuus`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `pseudogobius-javanicus`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `ambassis-gymnocephalus`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `ambassis-macracanthus`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `ambassis-natalensis`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `enoplometopus-debelius`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `lysmata-kuekenthali`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `enoplometopus-daumi`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `stenopus-cyanoscelis`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `alpheus-soror`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-astraea-tecta`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-trochus-histrio`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-berghia-stephanieae`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-cerithium-caeruleum`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-nassarius-vibex`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-strombus-alatus`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-stomatella-auricula`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `za-marine-nassarius-distortus`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `boraras-brigittae`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
- `danio-margaritatus`: Discovery paused for commons.wikimedia.org after an HTTP 429 rate limit
