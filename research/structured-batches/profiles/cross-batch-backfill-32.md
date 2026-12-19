# Cross-batch profile backfill — 32 previously unmapped catalogue records

This supplemental pass closes research-note gaps discovered during the final catalogue audit. These are existing canonical app records from earlier transformation batches; they are not new catalogue items and do not create duplicate species records.

All 32 records now have an in-app `RESEARCHED_ORGANISM_NOTES` mapping, rendered within their existing profile. Each mapping includes source references where available and explicit unknowns where species-specific evidence was not found.

## Backfilled IDs

| Canonical ID | In-app label / identity | Research status |
|---|---|---|
| `apteronotus-albifrons` | Black ghost knifefish — *Apteronotus albifrons* | Range, size, habitat, feeding, electric biology, water and conservation researched |
| `astronotus-ocellatus` | Oscar — *Astronotus ocellatus* | Range, size, water and taxonomic uncertainty researched; breeding detail remains follow-up |
| `aulonocara-stuartgranti` | Grant's peacock — *Aulonocara stuartgranti* | Lake Malawi range, habitat, size and locality-form cautions researched |
| `botia-lohachata` | Reticulate/Yoyo loach — *Botia lohachata* | Range, size, water, habitat and reproduction researched |
| `epalzeorhynchos-bicolor` | Red-tail shark — *Epalzeorhynchos bicolor* | Range, size, water, diet, territoriality and IUCN status researched |
| `clithon-corona` | Clithon nerite — *Clithon corona* | Identity and reproduction remain provisional; salinity/lifecycle follow-up retained |
| `faunus-ater` | Devil spike snail — *Faunus ater* | Brackish/freshwater identity retained; larval salinity and breeding remain unknown |
| `peckoltia-compta` | L134 Leopard Frog Pleco — *Peckoltia compta* | Range, size, diet and cave breeding researched |
| `panaqolus-albivermis` | L204 Flash Pleco — *Panaqolus albivermis* | Type locality, size, diagnostic traits and Endangered status researched |
| `osteogaster-sp-cw010` | Gold Laser CW010 — *Osteogaster* sp. | Current genus, Peru locality, size and aquarium values researched |
| `placidochromis-phenochilus` | Mdoka White Lips — *Placidochromis phenochilus* | Important trade-name/type-locality conflict recorded; holotype-only source status flagged |
| `cyprichromis-leptosoma-kitumba` | Kitumba Cyprichromis locality form | Open-water habitat, size, planktivory and maternal mouthbrooding researched |
| `paracyprichromis-nigripinnis` | Blue Neon cichlid — *Paracyprichromis nigripinnis* | Range, habitat, size, water and male territory behaviour researched |
| `aulonocranus-dewindti` | *Aulonocranus dewindti* | Range, size, sand habitat and maternal mouthbrooding researched |
| `betta-mulyadii` | *Betta mulyadii* | 2025 accepted species and type locality researched; husbandry remains unknown |
| `boraras-merah` | Red dwarf rasbora — *Boraras merah* | Borneo peat-swamp habitat and very soft acidic water researched |
| `syncrossus-hymenophysa` | Tiger loach — *Syncrossus hymenophysa* | Range, size, ecology, diet and long-term tank footprint researched |
| `corydoras-adolfoi` | Adolfo's cory — *Hoplisoma adolfoi* | Current genus, Negro basin, size, water and breeding type researched |
| `ctenopoma-acutirostre` | Spotted climbing perch — *Ctenopoma acutirostre* | Congo range, size, water, air-breathing and conservation researched |
| `danio-erythromicron` | Emerald dwarf danio — *Danio erythromicron* | Inle Lake habitat, size, water and Endangered status researched |
| `rineloricaria-fallax` | *Rineloricaria fallax* | Range, size, water, leaf-litter habitat and IUCN status researched |
| `rineloricaria-lanceolata` | Chocolate whiptail — *Rineloricaria lanceolata* | Range, size, water, diet and habitat researched |
| `rineloricaria-morrowi` | *Rineloricaria morrowi* | Size, water and leaf-litter habitat researched; taxonomy/range follow-up retained |
| `rineloricaria-parva` | *Rineloricaria parva* | Paraguay basin, size, habitat and conservation researched |
| `rineloricaria-sp-l010a` | Red Lizard Cat — *Rineloricaria* sp. L010a | Line-bred trade origin, care and differing egg incubation reports recorded |
| `farlowella-spp` | Farlowella spp. | Genus-level only; explicit warning not to assign one species' care to all |
| `sturisoma-aureum` | *Sturisomatichthys aureus* (former *Sturisoma aureum*) | Taxonomic combination, range, size, water and diet researched |
| `sturisoma-barbatum` | *Sturisoma barbatum* | Range, size, water and conservation researched |
| `sturisoma-panamense` | *Sturisomatichthys panamensis* (former *Sturisoma panamense*) | Taxonomic combination, range, size, water and male egg care researched |
| `pseudohemiodon-apithanos` | *Pseudohemiodon apithanos* | Accepted taxon, type locality, wider range, size and conservation researched |
| `lamontichthys-filamentosus` | *Lamontichthys filamentosus* | Western Amazon range, size, water, oxygenation and conservation researched |
| `za-marine-strombus-mutabilis` | Marine strombid snail — *Maculastrombus mutabilis* | Updated synonym chain; marine identity retained and aquarium suitability left unresolved |

## Important cautions retained
- *Placidochromis phenochilus*: FishBase reports the species known only from the holotype, while “Mdoka White Lips” is widely used in the trade. Do not treat every trade fish under that label as taxonomically confirmed.
- *Betta mulyadii*: newly described in 2025; only taxonomic and type-locality information is established here. Do not copy *Betta splendens* care.
- *Clithon corona* and *Faunus ater*: larval salinity and breeding are not confirmed at species level. Do not promise freshwater captive reproduction.
- *Strombus mutabilis*: WoRMS/BISMaL synonym chain resolves to *Maculastrombus mutabilis*. This is a marine snail, not a freshwater aquarium species.
- Farlowella is retained as a genus-level group until individual species are identified.

