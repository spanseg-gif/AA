import type { FishDetailedProfile } from './fish-preview';
import { FRESHWATER_FISH_RESEARCH_CANDIDATES_84 } from './freshwater-fish-research-candidates-84';
import { FRESHWATER_FISH_RESEARCH_CANDIDATES_90 } from './freshwater-fish-research-candidates-90';
import { FRESHWATER_FISH_RESEARCH_CANDIDATES_91 } from './freshwater-fish-research-candidates-91';
import { FRESHWATER_FISH_RESEARCH_CANDIDATES_92 } from './freshwater-fish-research-candidates-92';
import { FRESHWATER_FISH_RESEARCH_CANDIDATES_93 } from './freshwater-fish-research-candidates-93';
import { FRESHWATER_FISH_RESEARCH_CANDIDATES_95 } from './freshwater-fish-research-candidates-95';
import { FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_97 } from './freshwater-shrimp-research-candidates-97';
import { FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_101 } from './freshwater-shrimp-research-candidates-101';
import { FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_102 } from './freshwater-shrimp-research-candidates-102';
import { FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_103 } from './freshwater-shrimp-research-candidates-103';
import { FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_105 } from './freshwater-shrimp-research-candidates-105';
import { FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_104 } from './freshwater-mollusc-research-candidates-104';
import { CATALOGUE_DETAILED_PROFILES } from './catalogue-profiles';
import batch001Markdown from '../../research/catalogue/master-intake/batch-001-organism-information.md?raw';
import batch002Markdown from '../../research/catalogue/master-intake/batch-002-organism-information.md?raw';
import researchImageCandidates from './research-image-candidates.json';
import { CORYDORAS_RESEARCH_ADDITIONS } from './corydoras-research-additions';

export type CatalogueResearchCandidate = {
  id: string;
  commonName: string;
  scientificName: string;
  category: 'Fish' | 'Snails and molluscs' | 'Crustaceans' | 'Anemones' | 'Corals' | 'Other marine invertebrates' | 'Other freshwater invertebrates' | 'Marine plants and algae' | 'Other verified brackish organisms';
  subcategory: string;
  summary?: string;
  caution?: string;
  sourceUrl?: string;
  batch?: 1 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 83 | 84 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106;
  aliases?: string[];
  references?: string[];
  researchNotes?: string[];
  reviewedOn?: string;
  waterTypes?: ('Freshwater' | 'Brackish' | 'Marine')[];
  imageUrl?: string;
  imageSourceUrl?: string;
  imageCredit?: string;
  imageLicense?: string;
  imageStatus?: 'cleared' | 'needs_review' | 'lookalike_pending_authorisation' | 'lookalike_authorised' | 'permission_required' | 'not_reusable' | 'no_match_found' | 'rejected_identity' | 'generated_ai_pending_visual_review' | 'generated_ai_user_confirmed_exact' | 'user_confirmed_exact';
  imageMatchType?: 'exact' | 'lookalike';
  imageTargetId?: string;
  imageTargetScientificName?: string;
  imageIdentityStatus?: 'confirmed_by_user';
  imageIdentityConfirmedAt?: string;
  imageReviewedAt?: string;
  imageNotes?: string;
  waterTypeReviewBatch?: 54 | 55 | 56;
  researchUpdateBatch?: 92;
  waterTypeReferences?: string[];
  profile?: FishDetailedProfile;
  originalResearch?: string;
  status: 'Research candidate — not verified for stocking advice';
};

/** Supplier discoveries surfaced in the preview as research candidates.
 * These are deliberately separate from complete species profiles.
 * Never use these records for compatibility verdicts or stocking advice.
 */
const CATALOGUE_RESEARCH_CANDIDATES_BASE: CatalogueResearchCandidate[] = ([
  {
  id: 'apteronotus-albifrons',
  commonName: "Black ghost knifefish",
  scientificName: 'Apteronotus albifrons',
  category: 'Fish',
  subcategory: 'Other freshwater fish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Black_Knife_Ghost_Fish.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Black_Knife_Ghost_Fish.jpg",
  imageCredit: "ProjectManhattan",
  imageLicense: "CC BY-SA 4.0",
  imageStatus: 'needs_review',
  imageReviewedAt: '2026-12-21',
  imageNotes: "Wikimedia Commons file page identifies black ghost knifefish (Apteronotus albifrons), photographed at River Safari Singapore; author ProjectManhattan; CC BY-SA 4.0. Original is 2160 × 3840 px. Retained as needs_review pending visual suitability review.",
  waterTypeReviewBatch: 54,

  batch: 4,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'astronotus-ocellatus',
  commonName: "Oscar",
  scientificName: 'Astronotus ocellatus',
  aliases: ['Tiger Oscar'],
  category: 'Fish',
  subcategory: 'Cichlids',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Tiger_Oscar_Fish.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Tiger_Oscar_Fish.jpg",
  imageCredit: "Ramesh NG",
  imageLicense: "CC BY-SA 2.0",
  imageStatus: 'needs_review',
  imageReviewedAt: '2026-12-21',
  imageNotes: "Wikimedia Commons description identifies Astronotus ocellatus (Oscar); original Flickr attribution and CC BY-SA 2.0 are recorded. Verify final visual suitability before clearing.",
  batch: 4,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'aulonocara-stuartgranti',
  commonName: "Grant's peacock",
  scientificName: 'Aulonocara stuartgranti',
  category: 'Fish',
  subcategory: 'Cichlids',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Frankfurt_Zoo_-_Aulonocara_stuartgranti_Usisya.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Frankfurt_Zoo_-_Aulonocara_stuartgranti_Usisya.jpg",
  imageCredit: "Mike Peel (mikepeel.net)",
  imageLicense: "CC BY-SA 4.0",
  imageStatus: 'needs_review',
  imageReviewedAt: '2026-12-21',
  imageNotes: "Commons page and file usage identify Aulonocara stuartgranti Usisya; creator and CC BY-SA 4.0 recorded. Locality form is retained in source attribution; visual suitability review pending.",
  batch: 4,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'botia-lohachata',
  commonName: "Reticulate loach (Pakistani loach)",
  scientificName: 'Botia lohachata',
  category: 'Fish',
  subcategory: "Loaches",
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Botia_almorhae.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Botia_almorhae.jpg",
  imageCredit: "Lukáš Mižoch",
  imageLicense: "CC BY-SA 2.5",
  imageStatus: 'needs_review',
  imageReviewedAt: '2026-12-21',
  imageNotes: "Wikimedia Commons file page identifies Botia almorhae and explicitly lists Botia lohachata as a synonym; author Lukáš Mižoch; CC BY-SA 2.5. Original is 1024 × 600 px. Retained as needs_review pending visual suitability review.",
  batch: 4,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'epalzeorhynchos-bicolor',
  commonName: "Red-tail black shark",
  scientificName: 'Epalzeorhynchos bicolor',
  category: 'Fish',
  subcategory: 'Other freshwater fish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Epalzeorhynchos_bicolor1.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Epalzeorhynchos_bicolor1.jpg",
  imageCredit: "Astellar87",
  imageLicense: "CC BY-SA 4.0",
  imageStatus: 'needs_review',
  imageReviewedAt: '2026-12-21',
  imageNotes: "Wikimedia Commons file page identifies Epalzeorhynchos bicolor; author Astellar87; dual-licensed CC BY-SA 4.0 and GFDL 1.2-or-later. Original is 3648 × 2736 px. Retained as needs_review pending visual suitability review.",
  waterTypeReviewBatch: 54,

  batch: 4,
  status: 'Research candidate — not verified for stocking advice'},
{ id: 'clithon-corona', commonName: 'Crown Nerite', scientificName: 'Clithon corona', waterTypes: ['Freshwater'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.zobodat.at/pdf/ANNA_86B_0145-0204.pdf#page=13', 'https://www.sealifebase.ca/Ecology/SpeciesEcologySummary.php?GenusName=Clithon&SpeciesName=corona&StockCode=40042', 'https://www.researchgate.net/publication/332603564_Kerr_A_M_2013_Annotated_checklist_of_the_aquatic_snails_of_the_Mariana_Islands_Micronesia_University_of_Guam_Marine_Laboratory_Technical_Report_147_1-16'], category: 'Snails and molluscs', subcategory: 'Nerite-type snails', summary: 'Neritid snail with taxonomic and life-cycle details requiring species-specific confirmation.', caution: 'Adults are kept in freshwater and may tolerate brackish conditions. Breeding: eggs do not hatch successfully in ordinary freshwater; the larvae need a brackish-water planktonic stage before settling. This is a breeding requirement, not a reason to move adult Crown Nerites out of Freshwater. Exact larval conditions can vary and successful captive breeding should not be promised.', sourceUrl: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=537759', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Clithon_corona,_Horned_nerite_snail_from_the_Philippines_01.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Clithon_corona,_Horned_nerite_snail_from_the_Philippines_01.jpg", imageCredit: "Obsidian Soul", imageLicense: "CC0 1.0 Universal", imageNotes: "Photograph caption identifies Clithon corona; candidate attached immediately. Rights are marked CC0 on the Commons file page; final visual suitability review remains pending.", batch: 4, references: ['https://mczbase.mcz.harvard.edu/name/Clithon%20corona', 'https://www.zobodat.at/pdf/ANNA_86B_0145-0204.pdf#page=13', 'https://www.sealifebase.ca/Ecology/SpeciesEcologySummary.php?GenusName=Clithon&SpeciesName=corona&StockCode=40042', 'https://keys.lucidcentral.org/keys/v3/freshwater_molluscs/key/australian_freshwater_molluscs/Media/Html/entities/clithon_spp.htm', 'https://www.mdpi.com/2673-4133/1/1/2'], researchNotes: ['Taxonomic authority data records Clithon corona (Linnaeus, 1758) as a Neritidae species occurring in brackish and freshwater habitats.', 'The ecological study cited in the Batch 56 water-type review reports Clithon corona in lower coastal streams and at stream mouths, including observations in seawater; this is habitat occurrence evidence, not proof of a complete marine life cycle.', 'A freshwater-mollusc field key describes Clithon nerites generally in lower reaches of tidal streams, with small oval egg capsules; it explicitly warns that species identification in the genus can be problematic. Treat genus-level biology as contextual, not as species-specific proof.', 'Species accounts describe free-swimming veliger larvae. Research on freshwater nerites, including Clithon corona, describes larvae being carried downstream to the sea and young snails returning upstream through estuaries; this is not a captive-breeding protocol.', 'Earlier reports from more saline settings are habitat observations, not a recommendation to transfer or maintain this species in a marine aquarium.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'faunus-ater', commonName: 'Black Devil Snail', scientificName: 'Faunus ater', aliases: ['Lava Snail'], waterTypes: ['Freshwater'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://du.lv/wp-content/uploads/2023/12/Acta_23_2_5_Greke.pdf#page=2', 'https://nopr.niscpr.res.in/bitstream/123456789/45162/1/IJMS%2047%2810%29%202002-2007.pdf'], category: 'Snails and molluscs', subcategory: 'Other freshwater molluscs', summary: 'A large tropical snail from lower rivers and estuaries that can live in freshwater or brackish aquariums.', caution: 'Adults can be kept in freshwater and may also tolerate brackish water. Breeding: this is an egg-laying snail; specialist aquarium references report that its free-swimming larvae need marine conditions, while the published reproductive biology remains limited. Do not imply that it will breed successfully in a normal freshwater aquarium. Keep its adult aquarium listing under Freshwater, with brackish compatibility noted; do not list it as a marine adult snail.', sourceUrl: 'https://du.lv/wp-content/uploads/2023/12/Acta_23_2_5_Greke.pdf#page=2', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Faunus_aterr.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Faunus_aterr.jpg", imageCredit: "-serwacy01-", imageLicense: "CC BY-SA 4.0", imageNotes: "Commons caption identifies Faunus ater. Attribution and ShareAlike terms recorded; final visual suitability review remains pending.", batch: 4, references: ['https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/11/app/uploads/2017/06/2011nis115-121.pdf#page=1',  'https://nopr.niscpr.res.in/bitstream/123456789/45162/1/IJMS%2047%2810%29%202002-2007.pdf'], researchNotes: ['Field records describe Faunus ater from mouths and lower reaches of freshwater streams and rivers with brackish influence, including estuaries, lagoons and tidal mudflats; freshwater and slightly brackish adult habitat is documented.', 'The species is egg-laying. A free-swimming larval stage is suggested by its wide distribution, but its reproductive biology has not been studied in detail; do not present marine larval development as fully proven.', 'Adults reach around 6 cm. They feed on silt, mud and detrital material and should not be treated as dedicated algae eaters.', 'The scientific literature describes coarse-substrate grazing morphology but notes that the ecology is still incompletely understood; distinguish this from aquarium-trade feeding descriptions.', 'South African listings demonstrate local trade availability only, not local nativeness or proof of long-term compatibility with every freshwater or brackish aquarium.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{
  id: 'peckoltia-compta',
  commonName: "Leopard frog pleco (L134)",
  scientificName: 'Peckoltia compta',
  category: 'Fish',
  subcategory: 'Plecos & suckermouth catfish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Peckoltia_compta_L134.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Peckoltia_compta_L134.jpg",
  imageCredit: "Christian Dresel",
  imageLicense: "CC BY-SA 4.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Species identified on Commons file page; creator is rights holder; attribution and ShareAlike terms must be retained.",
  waterTypeReviewBatch: 54,

  batch: 5,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'panaqolus-albivermis',
  commonName: "Flash pleco (L204)",
  scientificName: 'Panaqolus albivermis',
  category: 'Fish',
  subcategory: 'Plecos & suckermouth catfish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Panaqolus_sp._L204.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Panaqolus_sp._L204.jpg",
  imageCredit: "Hantanplan",
  imageLicense: "CC0 1.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file depicts Panaqolus sp. L204 and structured data identifies P. albivermis; CC0 dedication verified.",
  waterTypeReviewBatch: 54,

  batch: 5,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'osteogaster-sp-cw010',
  commonName: "Gold Laser Cory (CW010)",
  scientificName: 'Osteogaster sp. CW010',
  category: 'Fish',
  subcategory: 'Corydoras & Aspidoras',
  waterTypes: ['Freshwater'],
  aliases: ['Gold Laser Cory', 'Gold Laser Corydoras', 'Orange Laser Cory', 'Peru Orange Stripe Cory', 'CW010', 'Osteogaster sp. CW010', 'Gold Laser cory (unresolved CW-number)'],
  imageUrl: "",
  imageSourceUrl: "",
  imageCredit: "Not assigned",
  imageLicense: "Not assigned — reuse licence not verified",
  imageStatus: 'no_match_found',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Google-style image discovery found labelled CW010 photographs, but no suitable original-source reuse licence was verified. Do not use retailer/hobby-site photos without permission.",
  waterTypeReviewBatch: 56,

  batch: 5,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'placidochromis-phenochilus',
  commonName: "Mdoka white lips cichlid",
  scientificName: 'Placidochromis phenochilus',
  category: 'Fish',
  subcategory: 'Cichlids',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Zoo_K%C3%B6ln_Placidochromis_phenochilus_31122014_2.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Zoo_K%C3%B6ln_Placidochromis_phenochilus_31122014_2.jpg",
  imageCredit: "Vassil",
  imageLicense: "CC0 1.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons description explicitly identifies the photograph as Mdoka White Lips (P. phenochilus Mdoka); CC0 dedication verified.",
  batch: 5,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'cyprichromis-leptosoma-kitumba',
  commonName: "Kitumba sardine cichlid (locality form)",
  scientificName: 'Cyprichromis leptosoma (Kitumba locality form)',
  category: 'Fish',
  subcategory: 'Cichlids',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Cyprichromis_leptosoma_%27Kitumba%27_-_Karlsruhe_Zoo_01.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Cyprichromis_leptosoma_%27Kitumba%27_-_Karlsruhe_Zoo_01.jpg",
  imageCredit: "H. Zell",
  imageLicense: "CC BY-SA 3.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons description identifies C. leptosoma 'Kitumba'; attribution and ShareAlike terms must be retained. Does not establish that supplier-labelled 'Jumbo Kitumba' is the same population.",
  batch: 5,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'paracyprichromis-nigripinnis',
  commonName: "Blue neon cichlid",
  scientificName: 'Paracyprichromis nigripinnis',
  category: 'Fish',
  subcategory: 'Cichlids',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Paracyprichromis_Nigripinnis-2.JPG?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Paracyprichromis_Nigripinnis-2.JPG",
  imageCredit: "Pinpin",
  imageLicense: "CC BY-SA 3.0",
  imageStatus: 'needs_review',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Candidate photographs found on specialist sites, but no original-source licence was verified. Keep image unassigned.",
  batch: 5,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'aulonocranus-dewindti',
  commonName: 'Dewindti cichlid',
  scientificName: 'Aulonocranus dewindti',
  category: 'Fish',
  subcategory: 'Cichlids',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Aulonocranus_dewindti_LT.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Aulonocranus_dewindti_LT.jpg",
  imageCredit: "Stephan Koblm",
  imageLicense: "CC BY 3.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Wikimedia Commons confirms the species identification and CC BY 3.0 licence; attribution required. Source image originally hosted by FishBase.",
  batch: 5,
  status: 'Research candidate — not verified for stocking advice'},
{"id":"apistogramma-agassizii","commonName":"Agassiz's dwarf cichlid","scientificName":"Apistogramma agassizii","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Amazon-basin dwarf cichlid from slow tributaries, backwaters and leaf-litter habitats; clear-, black- and white-water populations occur. Males are larger and more colourful; locality-linked colour forms and trade strains should retain provenance.","caution":"Adult-size sources conflict: FishBase gives 4.35 cm standard length, while an Embrapa ornamental-fish review reports males up to about 8 cm and females 5 cm. Do not hard-code one maximum without explaining the measurement/source difference. Territorial breeding females guard eggs and fry; provide caves, cover and soft substrate. Wild water chemistry varies by locality.","sourceUrl":"https://www.seriouslyfish.com/species/apistogramma-agassizii/", references: ["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Apistogramma&speciesname=agassizii","https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1177428/1/AmazonianOrnamentalFish.pdf"], researchNotes: ["Freshwater; Amazon basin.","FishBase reports pH 5–7 and hardness 0–12 dH; wild populations vary.","A 60 × 30 cm footprint is cited for a pair; larger quarters are needed for groups or multiple territories.","Cave/substrate spawner; female provides parental care. Male may need separation if female aggression becomes dangerous in a small aquarium.","FishBase reports global IUCN Least Concern, assessed 2020."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"pseudomugil-gertrudae","commonName":"Spotted blue-eye","scientificName":"Pseudomugil gertrudae","category":"Fish","subcategory":"Other freshwater fish","summary":"Small blue-eye native to northern Australia, southern New Guinea and the Aru Islands. It occupies shallow, slow or still, heavily vegetated creeks, swamps, lagoons and backwaters; populations vary geographically and some are sold with locality labels.","caution":"Delicate, peaceful and easily outcompeted by boisterous tankmates. Use a mature, stable, well-oxygenated aquarium with fine foods and plant cover; a 45 × 30 cm footprint is a cited minimum. FishBase records freshwater and brackish occurrence, but this does not mean routine brackish maintenance is required. Keep locality forms distinct where provenance is known.","sourceUrl":"https://www.seriouslyfish.com/species/pseudomugil-gertrudae", references: ["https://www.fishbase.org/summary/Pseudomugil-gertrudae.html"], researchNotes: ["Freshwater; FishBase also records brackish occurrence. Do not prescribe added salt without a specific locality/husbandry basis.","FishBase maximum: 3.8 cm standard length; recorded habitat temperatures 23–30 °C and pH 5.2–6.7. Aquarium sources report broader tolerance.","Group fish; keep with similarly small, peaceful species. Fine live/frozen foods and suitably small prepared foods.","Eggs are scattered/attached among fine plants or spawning media; adults may eat eggs and fry.","FishBase reports global IUCN Least Concern, assessed 2019."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"iriatherina-werneri","commonName":"Threadfin rainbowfish","scientificName":"Iriatherina werneri","category":"Fish","subcategory":"Other freshwater fish","summary":"Threadfin rainbowfish from northern Australia and southern New Guinea, especially vegetated lagoon margins, grassy swamps and slow-flowing streams. Usually 3–4 cm in aquaria, with males developing elongated display fins.","caution":"Exceptionally peaceful and timid; its small mouth and gentle feeding behaviour make it vulnerable to food competition. Keep a group of at least five in a mature, planted aquarium around 60 cm or longer, with gentle tankmates and appropriately tiny foods. Aquarium parameters are based mainly on long-term hobby observations, not a single narrow wild-water range.","sourceUrl":"https://www.rainbowfish.angfa.org.au/rainbowfish_species/iriatherina/iriatherina_werneri.html", references: ["https://rainbowfish.angfa.org.au/rainbowfish_species/iriatherina/iriatherina_werneri.html"], researchNotes: ["Freshwater; natural habitats include slow, clear streams, swamps and lagoons with dense marginal vegetation.","Common aquarium guidance: 23–28 °C, pH 6.0–7.0; ANGFA documents successful maintenance over a much wider range, illustrating variation.","Group of five or more; avoid fast, assertive community fish.","Feeds on planktonic algae/diatoms and tiny invertebrates; captive foods include Artemia nauplii, Daphnia, copepods, microworm and small floating prepared foods.","Spawns among fine-leaved plants; eggs can be collected and raised separately."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"carinotetraodon-travancoricus","commonName":"Dwarf pea puffer","scientificName":"Carinotetraodon travancoricus","category":"Fish","subcategory":"Puffers", "waterTypes":['Freshwater'],"summary":"Malabar or dwarf pea puffer, a tiny freshwater species endemic to Kerala in southern India. It inhabits sluggish, heavily vegetated inland waters and reaches about 25 mm standard length.","caution":"Not a reliably peaceful community fish: individuals may nip fins, compete poorly for food or prey on snails and small crustaceans. Needs a mature, clean aquarium, dense planting and broken sightlines. Shellfish, small snails, worms and other live/frozen foods are important; do not assume it will thrive on dry food alone. Group aggression varies, so avoid presenting one universal group size or sex ratio as guaranteed safe.","sourceUrl":"https://www.seriouslyfish.com/species/carinotetraodon-travancoricus", references: ["https://pubmed.ncbi.nlm.nih.gov/39344425/","https://www.cambridge.org/core/journals/zygote/article/abs/embryonic-development-of-the-worlds-smallest-puffer-fish-carinotetraodon-travancoricus-a-threatened-freshwater-fish-of-the-western-ghats-biodiversity-hotspot/6766B6CD122577723189D82C2310EFFF"], researchNotes: ["Freshwater; Kerala, India; slow, densely vegetated inland waters.","Aquarium reference range: 22–28 °C, pH 6.8–8.0, hardness 5–25 dGH. Sensitive to deteriorating water quality.","Puffer teeth grow continuously; suitable hard-shelled foods help wear them down, alongside a varied diet.","A 2024 peer-reviewed breeding study reports batch spawning of 1–5 eggs per day, low fecundity and hatching after roughly 108–116 hours under study conditions.","The study describes the species as threatened; check current official conservation assessments before assigning a formal category."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"melanotaenia-boesemani","commonName":"Boeseman's rainbowfish","scientificName":"Melanotaenia boesemani","category":"Fish","subcategory":"Other freshwater fish","summary":"Boeseman's rainbowfish is endemic to the Ayamaru lake region and nearby lakes in West Papua, Indonesia. An active schooling rainbowfish that uses open swimming space alongside dense aquatic vegetation; adult males develop blue-and-orange colouration.","caution":"Do not recommend a small aquarium based on juvenile shop size. FishBase records up to 9 cm standard length and Seriously Fish recommends a long footprint around 120 × 30 cm; keep a proper group. Global IUCN status is Endangered (2019), so favour traceable captive-bred stock and do not imply wild collection is conservation-neutral.","sourceUrl":"https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Melanotaenia&SpeciesName=boesemani&pda=1&sps=", references: ["https://www.seriouslyfish.com/species/melanotaenia-boesemani","https://fluvalaquatics.com/uk/wp-content/uploads/2024/01/Species-Spotlight_Boesmani-Rainbow_EN.pdf"], researchNotes: ["Freshwater; restricted natural range in the Ajamaru/Aitinjo lake region of West Papua.","FishBase: maximum 9 cm standard length; pH 7–8, hardness 9–19 dH; group of five or more. Fluval gives 24–27 °C, pH 7–8 and 8–20 dH.","Active swimmer; use a long aquarium with open swimming lanes and planted margins. A 120 cm footprint is recommended by Seriously Fish.","Generally peaceful with robust, similarly sized fish; very small or timid tankmates may be intimidated.","Global IUCN status: Endangered, assessed 4 December 2019. Captive-bred sourcing is prudent."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"boraras-maculatus","commonName":"Dwarf rasbora","scientificName":"Boraras maculatus","category":"Fish","subcategory":"Rasboras","summary":"Dwarf rasbora (also called pygmy rasbora), a miniature schooling cyprinid from the Malay Peninsula and Sumatra. It favours quiet, acidic forest streams and shaded, vegetated freshwater habitats.","caution":"Adults are only about 2–2.5 cm standard length, but still need swimming space and a group; a 45 × 30 cm footprint is a cited minimum. Use a mature, stable, gently filtered aquarium, small foods and peaceful tankmates. Singapore's local conservation listing must not be mistaken for a global IUCN category.","sourceUrl":"https://www.seriouslyfish.com/species/boraras-maculatus", references: ["https://www.nparks.gov.sg/florafaunaweb/fauna/2/8/284","https://www.fishbase.org/summary/Boraras-maculatus.html"], researchNotes: ["Freshwater; Malay Peninsula and Sumatra; quiet, acidic forest streams.","SeriousFish recommends at least a 45 × 30 cm base; low flow, dense planting, floating cover and dimmer light suit its habitat.","Keep in a group; tiny live/frozen foods and appropriately sized prepared foods are needed.","NParks records the species as rare and Critically Endangered in Singapore's 2008 Red Data Book; this is a local assessment, not a global IUCN assessment."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"nannostomus-beckfordi","commonName":"Beckford's pencilfish","scientificName":"Nannostomus beckfordi","category":"Fish","subcategory":"Other freshwater fish","summary":"Beckford's pencilfish, a widespread northern South American species from Guyana, Suriname, French Guiana, parts of the Amazon drainage and the Orinoco region. It inhabits sluggish tributaries, small rivers and swampy, vegetated waters with woody structure and leaf litter.","caution":"Can reach about 6.5 cm standard length. Keep a social group in a covered, planted aquarium; males display and spar, so provide visual breaks and adequate space. It is less demanding than many pencilfish, but its small mouth and feeding zone mean tiny foods and peaceful tankmates are important.","sourceUrl":"https://www.seriouslyfish.com/species/nannostomus-beckfordi", references: ["https://www.fishbase.se/summary/Nannostomus-beckfordi.html"], researchNotes: ["Freshwater; northern South America.","Seriously Fish gives a minimum base of about 45 × 30 cm and maximum size around 65 mm standard length.","Natural habitat: sluggish tributaries, small rivers and swampy waters with dense plants, submerged wood and leaf litter.","Many aquarium specimens are commercially farmed; wild populations show locality-linked colour variation. Preserve locality information where available.","Micropredator; offer small live/frozen invertebrates and suitably sized prepared foods. Males establish display territories."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{
  id: 'betta-mulyadii',
  commonName: 'Api-api betta',
  scientificName: 'Betta mulyadii',
  category: 'Fish',
  subcategory: 'Other freshwater fish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://binary.pensoft.net/fig/1330593",
  imageSourceUrl: "https://doi.org/10.3897/zookeys.1238.142857",
  imageCredit: "Ding et al. (2025), ZooKeys 1238, Figure 5",
  imageLicense: "CC BY 4.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Original description figure identifies B. mulyadii, including a breeding male with bubble nest; article is open access under CC BY 4.0. Preserve article and figure attribution.",
  waterTypeReviewBatch: 54,

  batch: 7,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'boraras-merah',
  commonName: 'Phoenix rasbora',
  scientificName: 'Boraras merah',
  category: 'Fish',
  subcategory: 'Rasboras',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Boraras_merah1.png?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Boraras_merah1.png",
  imageCredit: "Andrewbogott",
  imageLicense: "CC BY-SA 4.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file page identifies Boraras merah and confirms uploader's CC BY-SA 4.0 licence; attribution and ShareAlike conditions apply.",
  waterTypeReviewBatch: 54,

  batch: 7,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'syncrossus-hymenophysa',
  commonName: 'Green tiger loach',
  scientificName: 'Syncrossus hymenophysa',
  category: 'Fish',
  subcategory: 'Loaches',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Syncrossus_hymenophysa_Bleeker.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Syncrossus_hymenophysa_Bleeker.jpg",
  imageCredit: "Zoologische Mededelingen; uploaded by Neil916",
  imageLicense: "CC BY 3.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Historical scientific illustration of Syncrossus hymenophysa; Commons page confirms CC BY 3.0. This is an illustration, not a modern aquarium photograph.",
  batch: 7,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'corydoras-adolfoi',
  commonName: "Adolfo's cory",
  scientificName: "Hoplisoma adolfoi",
  category: 'Fish',
  subcategory: 'Corydoras & Aspidoras',
  waterTypes: ['Freshwater'],
  aliases: ['Corydoras adolfoi', "Adolfo's catfish"],
  imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras-adolfoi.jpg?width=900',
  imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras-adolfoi.jpg',
  imageCredit: 'Nicklas Iversen / akvaportalen.no',
  imageLicense: 'CC BY-SA 4.0',
  imageStatus: 'needs_review',
  batch: 7,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'ctenopoma-acutirostre',
  commonName: 'Leopard bushfish',
  scientificName: 'Ctenopoma acutirostre',
  category: 'Fish',
  subcategory: 'Other freshwater fish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ctenopoma_acutirostre_1.JPG?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Ctenopoma_acutirostre_1.JPG",
  imageCredit: "Karelj",
  imageLicense: "Public domain (worldwide dedication)",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file identifies Ctenopoma acutirostre; uploader explicitly released the photograph into the public domain worldwide.",
  waterTypeReviewBatch: 54,

  batch: 7,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'danio-erythromicron',
  commonName: 'Emerald dwarf danio',
  scientificName: 'Danio erythromicron',
  category: 'Fish',
  subcategory: 'Other freshwater fish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/D.erythromicron_crop.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:D.erythromicron_crop.jpg",
  imageCredit: "Cantospira",
  imageLicense: "CC BY-SA 4.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file page identifies multiple male and female Danio erythromicron; uploader's CC BY-SA 4.0 licence verified. Attribution and ShareAlike conditions apply.",
  waterTypeReviewBatch: 54,

  batch: 7,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'pseudetroplus-maculatus',
  commonName: 'Orange chromide',
  scientificName: "Pseudetroplus maculatus",
  category: 'Fish',
  subcategory: 'Cichlids',
  waterTypes: ["Freshwater","Brackish"],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Etroplus_Maculatus.JPG?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Etroplus_Maculatus.JPG",
  imageCredit: "Raghu.kuttan",
  imageLicense: "Public domain (worldwide dedication)",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file identifies Etroplus maculatus, the former combination of Pseudetroplus maculatus; uploader explicitly released the photograph into the public domain worldwide.",
  batch: 7,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'macrognathus-siamensis',
  commonName: 'Peacock eel',
  scientificName: 'Macrognathus siamensis',
  category: 'Fish',
  subcategory: 'Other freshwater fish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/UF-237526-Macrognathus-siamensis-IMG_4718_USE.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:UF-237526-Macrognathus-siamensis-IMG_4718_USE.jpg",
  imageCredit: "Florida Museum",
  imageLicense: "CC BY 4.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file page identifies Macrognathus siamensis collected in Thailand from Florida Museum collection UF 237526; CC BY 4.0 verified.",
  waterTypeReviewBatch: 54,

  batch: 8,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'pangio-myersi',
  commonName: "Giant kuhli loach / Myer's loach",
  scientificName: 'Pangio myersi',
  category: 'Fish',
  subcategory: 'Loaches',
  waterTypes: ['Freshwater'],
  imageUrl: "",
  imageSourceUrl: "",
  imageCredit: "Not assigned",
  imageLicense: "Not assigned — reuse licence not verified",
  imageStatus: 'no_match_found',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Image searches returned Pangio kuhlii and retailer images, but no clearly identified Pangio myersi photograph with a verified reuse licence. Do not substitute a related species.",
  batch: 8,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'puntigrus-tetrazona',
  commonName: 'Tiger barb',
  scientificName: 'Puntigrus tetrazona',
  category: 'Fish',
  subcategory: 'Barbs',
  waterTypes: ["Freshwater"],
  aliases: ['GloFish barb', 'fluorescent tiger barb'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Puntius_tetrazona001.JPG?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Puntius_tetrazona001.JPG",
  imageCredit: "Faucon",
  imageLicense: "CC BY-SA 2.5",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file identifies a young tiger barb, Puntigrus tetrazona (historically Puntius tetrazona); CC BY-SA 2.5 verified. Attribution and ShareAlike conditions apply.",
  batch: 8,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'trigonostigma-espei',
  commonName: 'Lambchop rasbora',
  scientificName: 'Trigonostigma espei',
  category: 'Fish',
  subcategory: 'Rasboras',
  waterTypes: ["Freshwater"],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Trigonostigma_espei.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Trigonostigma_espei.jpg",
  imageCredit: "Lerdsuwa",
  imageLicense: "CC BY-SA 3.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file page identifies Trigonostigma espei and provides CC BY-SA 3.0 (also GFDL) licensing. Attribution and ShareAlike conditions apply.",
  batch: 8,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'dichotomyctere-nigroviridis',
  commonName: 'Green spotted puffer',
  scientificName: 'Dichotomyctere nigroviridis',
  category: 'Fish',
  subcategory: 'Puffers',
  waterTypes: ["Freshwater","Brackish"],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Dichotomyctere_nigroviridis_Natural_History_Museum_University_of_Pisa.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Dichotomyctere_nigroviridis_Natural_History_Museum_University_of_Pisa.jpg",
  imageCredit: "Mattia Nocciola / Natural History Museum of the University of Pisa",
  imageLicense: "CC BY-SA 4.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Original Commons file identifies D. nigroviridis and credits the photographer acting on behalf of the museum; CC BY-SA 4.0 verified.",
  batch: 8,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'monodactylus-sebae',
  commonName: 'African moony',
  scientificName: 'Monodactylus sebae',
  category: 'Fish',
  subcategory: 'Other freshwater fish',
  waterTypes: ["Freshwater","Brackish","Marine"],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Monodactylus_sebae.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Monodactylus_sebae.jpg",
  imageCredit: "Ltshears",
  imageLicense: "CC BY-SA 3.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file identifies Monodactylus sebae at Louisville Zoo; CC BY-SA 3.0 verified. Attribution and ShareAlike conditions apply.",
  batch: 8,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'scatophagus-argus',
  commonName: "Spotted scat",
  scientificName: 'Scatophagus argus',
  category: 'Fish',
  subcategory: 'Other freshwater fish',
  waterTypes: ["Freshwater","Brackish","Marine"],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Scatophagus_argus.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Scatophagus_argus.jpg",
  imageCredit: "Fokko Toelstede (Nyks)",
  imageLicense: "CC BY-SA 3.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file identifies Scatophagus argus and credits Fokko Toelstede; CC BY-SA 3.0 verified. Attribution and ShareAlike conditions apply.",
  batch: 8,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'acanthicus-adonis',
  commonName: 'Adonis pleco',
  scientificName: 'Acanthicus adonis',
  category: 'Fish',
  subcategory: 'Plecos & suckermouth catfish',
  waterTypes: ["Freshwater"],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Acanthicus_adonis2.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Acanthicus_adonis2.jpg",
  imageCredit: "Emőke Dénes",
  imageLicense: "CC BY-SA 4.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons page identifies Acanthicus adonis; VRT permission archive confirms rights holder approval and CC BY-SA 4.0 licence. Preserve attribution and ShareAlike.",
  batch: 9,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'acantopsis-dialuzona-trade-choirorhynchos',
  commonName: 'Horseface loach (supplier identity unresolved)',
  scientificName: 'Acantopsis dialuzona (provisional; supplier label “Acanthopsis choirorhynchus”)',
  category: 'Fish',
  subcategory: 'Loaches',
  waterTypes: ["Freshwater"],
  imageUrl: "",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Acantopsis_dialuzona.jpg",
  imageCredit: "Drachenschwertträger36",
  imageLicense: "CC BY-SA 2.0 Germany",
  imageStatus: 'rejected_identity',
  imageReviewedAt: '2026-12-20',
  imageNotes: "This is a correctly identified A. dialuzona reference image with CC BY-SA 2.0 Germany rights, but the supplier specimen's identity is unresolved. Do not assign a representative species image until the actual specimen is identified.",
  batch: 9,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'agamyxis-pectinifrons',
  commonName: 'Spotted Raphael catfish',
  scientificName: 'Agamyxis pectinifrons',
  category: 'Fish',
  subcategory: 'Raphael & talking catfish',
  waterTypes: ["Freshwater"],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Dornwels.JPG?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Dornwels.JPG",
  imageCredit: "Pit one (author attribution assumed on Commons)",
  imageLicense: "Public domain (worldwide dedication)",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons page identifies Agamyxis pectinifrons and records the uploader's worldwide public-domain dedication. The author is assumed from upload history, not machine-readable; credit is retained cautiously.",
  batch: 9,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'alestopetersius-caudalis',
  commonName: 'Yellowtail tetra',
  scientificName: 'Alestopetersius caudalis',
  category: 'Fish',
  subcategory: 'Other freshwater fish',
  waterTypes: ["Freshwater"],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Yellow_tailed_tetra.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Yellow_tailed_tetra.jpg",
  imageCredit: "The Great Mule of Eupatoria",
  imageLicense: "CC0 1.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons page identifies the aquarium photograph as Alestopetersius caudalis and confirms CC0 1.0 dedication.",
  batch: 9,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'amphilophus-lyonsi',
  commonName: "Lyons' cichlid",
  scientificName: 'Amphilophus lyonsi',
  category: 'Fish',
  subcategory: 'Cichlids',
  waterTypes: ["Freshwater"],
  imageUrl: "",
  imageSourceUrl: "",
  imageCredit: "Not assigned",
  imageLicense: "Not assigned — reuse licence not verified",
  imageStatus: 'no_match_found',
  imageReviewedAt: '2026-12-20',
  imageNotes: "No suitable image with a verified original-source reuse licence was found in this discovery pass. Do not use aquarium-trade images without rights confirmation.",
  batch: 9,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'ancistrus-temminckii',
  commonName: "Temminck's bristlenose",
  scientificName: 'Ancistrus temminckii',
  category: 'Fish',
  subcategory: 'Plecos & suckermouth catfish',
  waterTypes: ["Freshwater"],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ancistrus_temminckii_%28Mitaraka_Mountains%2C_French_Guiana%29.png?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Ancistrus_temminckii_(Mitaraka_Mountains,_French_Guiana).png",
  imageCredit: "Fréderic Melki",
  imageLicense: "CC0 1.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons page identifies a wild Ancistrus temminckii from a stream in the Mitaraka Mountains, French Guiana; CC0 1.0 confirmed. Original figure credits Fréderic Melki.",
  batch: 9,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'andinoacara-pulcher',
  commonName: 'Blue acara',
  scientificName: 'Andinoacara pulcher',
  category: 'Fish',
  subcategory: 'Cichlids',
  waterTypes: ["Freshwater"],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Aequidens_pulcher.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Aequidens_pulcher.jpg",
  imageCredit: "Loïc Tremblay",
  imageLicense: "CC BY-SA 3.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file caption identifies Andinoacara pulcher under its former combination Aequidens pulcher; CC BY-SA 3.0 verified. Preserve attribution and ShareAlike.",
  batch: 9,
  status: 'Research candidate — not verified for stocking advice'},
{"id":"anomalochromis-thomasi","commonName":"African butterfly cichlid","scientificName":"Anomalochromis thomasi","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"African butterfly cichlid, a small West African dwarf cichlid from forest streams in Guinea, Sierra Leone and Liberia. It inhabits shaded, tannin-stained streams with overhanging vegetation and is relatively peaceful outside breeding.","caution":"Reaches about 8 cm standard length. It is loosely gregarious and does best in a small group, but spawning pairs become territorial. It is a shy fish, so avoid fast or boisterous tankmates. Aquarium breeding is well documented compared with many wild dwarf cichlids; still provide flat spawning surfaces and cover.","sourceUrl":"https://www.seriouslyfish.com/species/anomalochromis-thomasi", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"aphyocharax-nattereri-trade-paraguayensis","commonName":"Dawn tetra","scientificName":"Aphyocharax nattereri","category":"Fish","subcategory":"Other freshwater fish","summary":"Dawn tetra (also called white spot tetra), a small freshwater characin from the Amazon and Paraguay river basins. The supplier label Aphyocharax paraguayensis is a junior synonym of the accepted name Aphyocharax nattereri, so it belongs in this single species record.","caution":"FishBase reports only about 3.1 cm standard length. Do not confuse this species with other Aphyocharax tetras or infer care from the larger bloodfin tetra. A group and small foods are appropriate, but detailed species-specific aquarium and breeding evidence remains limited.","sourceUrl":"https://www.fishbase.org/summary/51080", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"aphyocharax-rathbuni","commonName":"Redflank bloodfin","scientificName":"Aphyocharax rathbuni","category":"Fish","subcategory":"Other freshwater fish","summary":"Redflank bloodfin, a freshwater characin from the Paraguay River basin and Pantanal region of South America. FishBase recognises Aphyocharax rathbuni as the valid species name and gives a maximum size of about 7.1 cm standard length.","caution":"Use Redflank bloodfin as the primary common name. The species is distinct from Aphyocharax nattereri and other bloodfin tetras; verify trade photographs and avoid transferring care or compatibility claims between congeners.","sourceUrl":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Aphyocharax&speciesname=rathbuni", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"apistogramma-panduro-trade-pandurini","commonName":"Panduro dwarf cichlid","scientificName":"Apistogramma panduro (supplier trade label: A. pandurini)","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Panduro dwarf cichlid (blue panda cichlid), a Peruvian species from the Río Ucayali and Río Tahuayo drainages. It inhabits slow tributaries, backwaters and creeks with leaf litter. The supplier spelling “pandurini” is a trade label for A. panduro, not a separate species.","caution":"Males reach about 7.5 cm standard length and females about 5.5 cm. It needs soft, acidic water and cover; conspecific aggression can be significant. Preserve locality forms and do not mix with similar Apistogramma species casually. A pair is often monogamous; a harem is not automatically required.","sourceUrl":"https://www.seriouslyfish.com/species/apistogramma-panduro/", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"apistogramma-viejita","commonName":"Viejita dwarf cichlid","scientificName":"Apistogramma viejita","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Red edge apisto, a dwarf cichlid from the upper Meta basin of the Orinoco system in Colombia. It prefers shallow, slow-moving shoreline water with riparian and emergent vegetation; the type locality is clearwater rather than classic blackwater.","caution":"A. macmasteri is frequently sold under the name A. viejita. Male A. viejita has a dark upper edge to the dorsal fin, unlike A. macmasteri; body and caudal markings also help distinguish them. Do not publish a supplier specimen as confirmed A. viejita without checking diagnostic features. True captive-bred specimens are reported as rare.","sourceUrl":"https://www.seriouslyfish.com/species/apistogramma-viejita/", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"rocio-octofasciata-trade-archocentrus","commonName":"Jack Dempsey","scientificName":"Rocio octofasciata (supplier label: Archocentrus octofasciatus)","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Jack Dempsey, a Central American freshwater cichlid now placed in Rocio octofasciata; the supplier's Archocentrus octofasciatus is an older generic combination. It inhabits a range of standing and flowing waters and is a territorial substrate-spawner.","caution":"Can reach around 20 cm standard length. A 120 × 45 cm base is cited for an adult pair; smaller community tanks are unsuitable. Aggression rises strongly during breeding, and tankmates must be robust and appropriately sized. Provide a secure, biologically mature aquarium and expect digging that can uproot plants.","sourceUrl":"https://www.seriouslyfish.com/species/rocio-octofasciata", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"aristochromis-christyi","commonName":"Malawi hawk cichlid","scientificName":"Aristochromis christyi","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Malawi hawk cichlid (also called Aristocratic hap), a large piscivorous cichlid endemic to Lake Malawi. It occupies intermediate zones where rocky shores transition to open sand and hunts smaller fish among rock crevices.","caution":"A large predator reaching about 30 cm total length (Seriously Fish reports 30 cm standard length) and requiring a very large aquarium; a 180 × 60 cm base is considered mandatory for long-term care. It will eat tankmates that fit in its mouth. Usually kept as a single male or one male with several females; not suitable for ordinary community aquaria.","sourceUrl":"https://www.seriouslyfish.com/species/aristochromis-christyi", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"astyanax-fasciatus","commonName":"Banded tetra (identity review)","scientificName":"Astyanax fasciatus / Psalidodon fasciatus complex (supplier label)","category":"Fish","subcategory":"Other freshwater fish","summary":"Banded tetra supplier entry retained as an unresolved Astyanax/Psalidodon fasciatus complex. WoRMS currently maps Astyanax fasciatus (Cuvier, 1819) to the accepted name Psalidodon fasciatus, but the supplier's exact fish cannot be confirmed from the binomial alone.","caution":"Do not publish a full species care profile or silently change the record to Psalidodon fasciatus until the supplier specimen's origin and diagnostic characters are checked. The old Astyanax fasciatus name has been used broadly and historically for more than one taxon; trade identity may be misapplied.","sourceUrl":"https://www.marinespecies.org/aphia.php?p=taxlist&tName=Astyanax+fasciatus", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"aulonocara-hansbaenschi","commonName":"Red shoulder peacock","scientificName":"Aulonocara hansbaenschi","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Red shoulder peacock, a Lake Malawi endemic known from only four localities along a relatively small section of the southeastern shoreline. It inhabits intermediate rocky-sandy habitat and at Masinje uses shallow caves and crevices.","caution":"Can reach about 12 cm standard length. A base around 90 × 45 cm is cited. Males may attack similarly coloured fish; other Aulonocara can hybridise, so avoid mixing species casually. A single male with 4–6 females is recommended in most aquaria. Preserve locality and avoid treating all peacock cichlid trade names as interchangeable.","sourceUrl":"https://www.seriouslyfish.com/species/aulonocara-hansbaenschi", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"barbodes-everetti","commonName":"Clown barb","scientificName":"Barbodes everetti","category":"Fish","subcategory":"Other freshwater fish","summary":"Clown barb, a freshwater barb native to Borneo and Sumatra. It inhabits shallow foothill forest streams, often in quieter margins of clear waters that may range from slow to fast flowing; it feeds on worms, crustaceans, insects and plant matter.","caution":"Can reach about 15 cm total length, much larger than a typical small barb. Do not use nano-tank or small-school assumptions. Its global IUCN status is Least Concern (2020), but FishBase records a decreasing trend; this is not evidence that local populations face no pressure. Species-specific group and aquarium size advice still needs stronger evidence.","sourceUrl":"https://www.fishbase.org/summary/10805", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"betta-brownorum","commonName":"Brown's betta","scientificName":"Betta brownorum","category":"Fish","subcategory":"Other freshwater fish","summary":"Brown's betta, a small Bornean freshwater betta restricted to southern and western Sarawak in Malaysia and nearby West Kalimantan in Indonesia. It is a specialist peat-swamp and blackwater-stream fish from shaded, leaf-litter-rich habitats.","caution":"Can reach about 3 cm standard length. Its natural water is extremely soft and acidic, sometimes pH 3–4; this is a specialist species requiring stable, mature, low-mineral conditions rather than generic betta care. Locality forms should be preserved and wild collection avoided where captive-bred provenance is unavailable. Global IUCN status is Vulnerable (2019).","sourceUrl":"https://www.seriouslyfish.com/species/betta-brownorum/", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"betta-coccina","commonName":"Scarlet betta","scientificName":"Betta coccina","category":"Fish","subcategory":"Other freshwater fish","summary":"Scarlet betta (often sold as red wine betta), a freshwater member of the Betta coccina group from Sumatra and Peninsular Malaysia. It is a stenotopic peat-swamp specialist, usually found in dark, tannin-rich water with extremely low dissolved minerals and dense leaf litter.","caution":"Can reach about 4 cm standard length. Its natural water may be extremely acidic (pH 3–4) and very soft; it is not interchangeable with a common domestic Betta splendens. Identification within the B. coccina complex and captive-bred/locality provenance need care. Global IUCN assessment is Vulnerable (2019); avoid recommending wild collection.","sourceUrl":"https://www.seriouslyfish.com/species/betta-coccina", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"betta-dimidiata","commonName":"Dimidiata betta","scientificName":"Betta dimidiata","category":"Fish","subcategory":"Other freshwater fish","summary":"Dimidiata betta, a freshwater Bornean species from the Kapuas basin in Indonesian Kalimantan. Unlike bubble-nesting Betta splendens, this species is a paternal mouthbrooder: the male incubates the eggs in his mouth.","caution":"Can reach about 4 cm standard length. Specialist sources describe pair or small-group housing with cover; do not apply generic bubble-nesting betta breeding instructions. The species is listed as Vulnerable in conservation sources, but exact current IUCN assessment date should be checked. Preserve locality and captive-bred provenance.","sourceUrl":"https://www.seriouslyfish.com/species/betta-dimidiata", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"betta-edithae","commonName":"Edith's betta","scientificName":"Betta edithae","category":"Fish","subcategory":"Other freshwater fish","summary":"Edith's betta, a freshwater Bornean/Sundaic species recorded from Kalimantan, Sumatra, Bangka, Belitung and Bintan. It occupies varied habitats from flowing blackwater streams and quiet vegetated margins to sluggish canals; populations may not all represent one uniform taxon.","caution":"FishBase reports up to 8.2 cm total length, while aquarium sources describe a relatively large Betta. Population-level differences are unresolved, so preserve collection locality and avoid assuming all regional forms are conspecific. A shady, planted aquarium with surface cover is recommended; the species is a male mouthbrooder, not a bubble-nester.","sourceUrl":"https://www.seriouslyfish.com/species/betta-edithae/", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"betta-foerschi","commonName":"Foersch's betta","scientificName":"Betta foerschi","category":"Fish","subcategory":"Other freshwater fish","summary":"Foersch's betta, a paternal mouthbrooding freshwater labyrinth fish from a handful of localities in Central and West Kalimantan, Indonesian Borneo. It inhabits shaded forest-swamp streams and pools with leaf litter, roots and very soft, acidic water.","caution":"Can reach about 5 cm standard length. Serious lookalike risk: fish sold as B. foerschi may actually be B. mandor, and the two can be difficult to distinguish. Keep specialist, soft acidic conditions (reference range 22–28 °C, pH 4–6, hardness 1–5 dGH), preserve locality labels and avoid generic community stocking. Mouthbrooding males can release or swallow eggs if stressed.","sourceUrl":"https://www.seriouslyfish.com/species/betta-foerschi", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"betta-persephone","commonName":"Persephone betta","scientificName":"Betta persephone","category":"Fish","subcategory":"Other freshwater fish","summary":"Persephone betta, a tiny freshwater species apparently endemic to peat-swamp forest remnants around Ayer Hitam, Muar and Kluang in Johor, Peninsular Malaysia. It is a specialist blackwater fish from extremely soft, acidic, shaded habitats.","caution":"Maximum size sources differ: FishBase reports 2.59 cm standard length, while Seriously Fish gives about 3.5 cm. Conservation sources also conflict: FishBase lists Endangered (2018), while Seriously Fish describes Critically Endangered status dating from 1996. Preserve this disagreement rather than silently choosing a category. Requires specialist low-mineral, acidic conditions and should not be treated as a beginner betta.","sourceUrl":"https://www.seriouslyfish.com/species/betta-persephone", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"betta-rubra","commonName":"Red Sumatran betta","scientificName":"Betta rubra","category":"Fish","subcategory":"Other freshwater fish","summary":"Toba betta, a freshwater Sumatran species associated with peat swamps. The 2013 taxonomic revision separated the similar Betta dennisyongi from B. rubra; the two can be confused and may have been mixed in the aquarium trade before the revision.","caution":"Do not merge B. rubra with B. dennisyongi. FishBase describes B. rubra as a bubble-nest builder and reports up to 5 cm total length; B. dennisyongi is a separate mouthbrooding species. Keep the original supplier identification provisional until locality and diagnostic markings are checked. Global IUCN status is Endangered (2018).","sourceUrl":"https://www.fishbase.org/Fieldguide/FieldGuideSummary.php?GenusName=Betta&SpeciesName=rubra&pda=1&sps=", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"betta-rutilans","commonName":"Flame red betta","scientificName":"Betta rutilans","category":"Fish","subcategory":"Other freshwater fish","summary":"Flame red betta, a small freshwater labyrinth fish from peat-swamp forests and blackwater streams near Anjungan in West Kalimantan, Borneo. It was previously known in the aquarium hobby as Betta sp. “Anjungan” and belongs to the B. coccina group.","caution":"Can reach about 3.5 cm standard length. It is a bubble-nester, not a mouthbrooder; its uniformly deep-red body and lack of a midlateral blotch help distinguish it from related species. Reference care range is 22–27 °C, pH 3–6 and hardness 1–5 dGH. It is not recommended for a standard community tank and has serious conservation concerns (global IUCN Critically Endangered, 2019).","sourceUrl":"https://www.seriouslyfish.com/species/betta-rutilans", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"betta-simorum","commonName":"Simorum betta","scientificName":"Betta simorum","category":"Fish","subcategory":"Other freshwater fish","summary":"Simorum betta, a freshwater Bornean/Sumatran labyrinth fish from forest peat swamps and associated blackwater streams. It is placed in the Betta bellica group and has locality-labelled populations in Jambi, Riau and West Kalimantan.","caution":"Adult-size sources conflict: FishBase gives about 6.38 cm standard length, while Seriously Fish reports up to 9 cm. Seriously Fish describes it as a bubble-nester with a specialist blackwater profile (25–30 °C, pH 3–6, hardness 1–5 dGH). It is not a routine community betta; preserve locality information and avoid mixing populations casually. Global IUCN status Vulnerable (2019).","sourceUrl":"https://www.seriouslyfish.com/species/betta-simorum", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"betta-uberis","commonName":"Uberis betta","scientificName":"Betta uberis","category":"Fish","subcategory":"Other freshwater fish","summary":"Uberis betta, a freshwater Bornean labyrinth fish from peat-swamp forests and associated streams in Central and West Kalimantan. It is a small species with locality-specific populations around the Arut and Kumai river systems and Sukadana.","caution":"FishBase reports up to 3.58 cm standard length and global IUCN Vulnerable status (2018). It is a peat-swamp specialist requiring very soft, acidic, tannin-rich water and subdued light; do not apply generic Betta splendens care. Exact breeding and community-housing advice should be confirmed from species-specific evidence before publication.","sourceUrl":"https://www.seriouslyfish.com/species/betta-uberis", reviewedOn: '2026-12-19', "batch":10,"status":"Research candidate — not verified for stocking advice"},
{"id":"boehlkea-fredcochui","commonName":"Blue tetra","scientificName":"Boehlkea fredcochui","category":"Fish","subcategory":"Tetras","summary":"Blue tetra, a freshwater Amazon-basin characin. The scientific name Boehlkea fredcochui is retained as the candidate identity, but detailed species-specific husbandry and identification evidence is still limited in the sources reviewed.","caution":"Do not confuse this fish with similarly named blue tetras or transfer care details from unrelated species. Confirm supplier photographs and origin; keep the entry as a research candidate until adult size, schooling, water parameters, diet and compatibility are supported by stronger sources.","sourceUrl":"https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=4489", reviewedOn: '2026-12-19', "batch":11,"status":"Research candidate — not verified for stocking advice"},
{"id":"danio-rerio","commonName":"Zebra danio","scientificName":"Danio rerio (supplier label: Brachydanio rerio)","aliases":["GloFish danio","fluorescent zebra danio","fluorescent danio"],"category":"Fish","subcategory":"Danios","summary":"Zebra danio, a widespread South Asian freshwater danionid native to Pakistan, India, Bangladesh, Nepal and Myanmar. The supplier label Brachydanio rerio is a historical generic combination for the same species, not a separate fish.","caution":"An active schooling fish reaching about 5 cm standard length in aquarium references. A 90 × 30 cm base is recommended by Seriously Fish for even a small group; do not use a tiny nano-tank recommendation based on its shop size. It prefers cooler tropical conditions than many common community fish and needs a secure lid.","sourceUrl":"https://www.seriouslyfish.com/species/danio-rerio","references":["https://www.fda.gov/animal-veterinary/intentional-genomic-alterations-igas-animals/intentional-genomic-alterations-igas-animals-risk-reviewed-igas","https://www.gov.za/services/plant-production/gmo-activities"],"researchNotes":["Genetically modified fluorescent danio lines are marketed in several colour variants; these remain Danio rerio, not separate species.","South African GMO import/handling authorisation must be checked for any imported genetically modified ornamental stock; local retail availability alone does not establish legal authorisation."], reviewedOn: '2026-12-19', "batch":11,"status":"Research candidate — not verified for stocking advice"},
{"id":"brachygobius-sp","commonName":"Bumblebee goby (unidentified species)","scientificName":"Brachygobius sp.","category":"Fish","subcategory":"Gobies","summary":"Bumblebee goby, a small freshwater/brackish goby from western Borneo and nearby Natuna Islands in Indonesia. It inhabits lowland coastal streams, mangroves, estuaries and tidal creeks; some populations also occur in peat-swamp blackwater.","caution":"FishBase reports up to 4.2 cm total length. Bumblebee gobies are frequently misidentified; B. doriae is often confused with B. sabanus, B. nunus and B. xanthozona. Use a species-specific setup with small live/frozen foods, soft substrate and cover; it can be territorial and is often a poor community fish. Do not apply one salinity value to every population: freshwater and brackish occurrence are both documented.","sourceUrl":"https://www.seriouslyfish.com/species/brachygobius-doriae", references: ["https://www.seriouslyfish.com/species/brachygobius-doriae","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=458&genusname=Brachygobius&speciesname=doriae","https://www.practicalfishkeeping.co.uk/fishkeeping-answers/how-do-i-set-up-for-these-gobies/"], researchNotes: ["Water types: freshwater and brackish; western Borneo and Natuna Islands, Indonesia.","Maximum 4.2 cm total length; pH around 8, hardness 9–19 dH in FishBase.","Lowland coastal streams, mangroves, estuaries, tidal creeks; some peat-swamp populations in highly acidic blackwater.","Species identification difficult; often confused with B. sabanus, B. nunus and B. xanthozona. B. xanthozona is extremely rare and often misapplied in aquarium trade.","Small live/frozen foods important; group keeping can work but males/territories need cover; species-specific setup preferred.","Global IUCN Least Concern, assessed 28 August 2018."], reviewedOn: '2026-12-19', "batch":11,"status":"Research candidate — not verified for stocking advice"},
{"id":"brevibora-cheeya","commonName":"Cheeya rasbora","scientificName":"Brevibora cheeya","category":"Fish","subcategory":"Rasboras","summary":"Cheeya rasbora, a valid freshwater cyprinid described in 2011 from the Malay Peninsula and Sumatra. It is distinguished from the similar eyespot rasbora, Brevibora dorsiocellata, by a complete lateral line, more lateral-row scales and larger adult size.","caution":"Do not merge it with B. dorsiocellata based on the shared dorsal-fin marking. The 2011 description and current Catalog of Fishes support B. cheeya as a valid species; aquarium trade identification should still be checked against diagnostic scale and lateral-line characters. Detailed captive care evidence is limited.","sourceUrl":"https://www.science.nus.edu.sg/wp-content/uploads/sites/11/2024/07/59rbz077-082.pdf","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=71744","https://www.seriouslyfish.com/species/brevibora-dorsiocellata/"],"researchNotes":["Freshwater; Malay Peninsula and Sumatra; described from Rantau Abang, Terengganu, Malaysia.","Valid species described by Liao & Tan in 2011; diagnostic differences from B. dorsiocellata include complete lateral line and 29–32 lateral scales vs 25–27.","Seriously Fish reports about 39 mm standard length for B. cheeya versus about 23 mm for B. dorsiocellata.","Do not transfer full B. dorsiocellata care or compatibility details without checking species-specific sources.","Catalog of Fishes lists B. cheeya as valid; IUCN 2019 assessment is Least Concern."],"reviewedOn":"2026-12-19"},
{"id":"cambarellus-diminutus","commonName":"Least crayfish","scientificName":"Cambarellus diminutus","category":"Crustaceans","subcategory":"Crayfish","waterTypes":["Freshwater"],"aliases":["Least dwarf crayfish","Dwarf crayfish","Cambarellus (Pandicambarus) diminutus","Cambarellus diminitus (supplier misspelling)"],"summary":"Accepted small North American freshwater dwarf crayfish native to southern Alabama and Mississippi; it is also known as the least crayfish.","caution":"The supplier spelling “Cambarellus diminitus” is incorrect; the accepted name is Cambarellus diminutus. It is a freshwater crayfish, not a marine species. It may prey on baby shrimp and can carry crayfish plague; never release it or aquarium water into natural waterways. South African home-keeping and import requirements remain NOT CHECKED YET.","sourceUrl":"https://www.gbif.org/taxon/7RTTK","batch":11,"status":"Research candidate — not verified for stocking advice"},
{"id":"chalceus-erythrurus","commonName":"Yellowfin chalceus","scientificName":"Chalceus erythrurus","category":"Fish","subcategory":"Other freshwater fish","summary":"Yellowfin chalceus (also called tucan fish), a large, fast freshwater characin from the Amazon basin of Peru and Brazil. It is a surface-oriented fish from floodplain rivers and lakes and is a powerful jumper.","caution":"FishBase reports up to 24.5 cm standard length, while Seriously Fish gives 20 cm standard length. A long aquarium around 120 × 45 cm is recommended, with a very secure lid. It should be kept singly or in a group of more than six; avoid small tankmates that may be swallowed and avoid cramped aquaria where sudden bursts of speed cause injury.","sourceUrl":"https://www.seriouslyfish.com/species/chalceus-erythrurus","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Chalceus&SpeciesName=erythrurus&pda=1&sps="],"researchNotes":["Freshwater; Amazon basin, Peru and Brazil; surface waters of floodplain rivers and lakes.","FishBase maximum 24.5 cm standard length; Seriously Fish reports 20 cm standard length and recommends a 120 × 45 cm base.","Fast, powerful jumper; secure cover is essential. Keep singly or in a group larger than six according to Seriously Fish.","Global IUCN status Least Concern, assessed 20 October 2020.","Diet and compatibility should account for a large predatory surface fish; tiny fish may be at risk."],"reviewedOn":"2026-12-19"},
{"id":"chilodus-punctatus","commonName":"Spotted headstander","scientificName":"Chilodus punctatus","category":"Fish","subcategory":"Other freshwater fish","summary":"Spotted headstander, a freshwater South American chilodontid from the Amazon and western Orinoco systems and coastal rivers of the Guianas. It commonly inhabits slow-moving rivers, tributaries, oxbows and floodplain lakes.","caution":"Seriously Fish reports about 8 cm standard length and a minimum base of 90 × 30 cm, while FishBase records up to 18 cm total length. Keep this measurement distinction visible. It is a social, unusual headstander that feeds from surfaces and should not be treated as a generic tetra; confirm group and feeding details before giving final stocking advice.","sourceUrl":"https://www.seriouslyfish.com/species/chilodus-punctatus/","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.org/summary/10779","https://www.fishbase.se/summary/Chilodus-punctatus.html"],"researchNotes":["Freshwater; Amazon basin, western Orinoco, Guyana and Suriname.","Seriously Fish maximum 80 mm standard length; FishBase maximum 18 cm total length. This is not necessarily a conflict because SL and TL differ, but keep the measures labelled.","FishBase reference conditions: 24–28 °C, pH 6–7, hardness up to 10 dH.","Slow-moving rivers, tributaries, oxbows and floodplain lakes; aquarium base about 90 × 30 cm.","Global IUCN status Least Concern, assessed 21 October 2020.","Headstander feeding posture is characteristic; provide varied foods and a stable group rather than assuming ordinary tetra behaviour."],"reviewedOn":"2026-12-19"},
{"id":"cincelichthys-bocourti","commonName":"Chisel-tooth cichlid","scientificName":"Cincelichthys bocourti (supplier label: Cichlasoma bocourti)","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Chisel-tooth cichlid, a large Central American freshwater cichlid from Lake Izabal and Atlantic drainages of Guatemala and Belize. It is a powerful, territorial fish with a specialised chisel-like dentition.","caution":"Can reach at least 30 cm standard length; an adult male or pair needs around a 150 × 60 cm footprint (about 540 L). It is aggressive and territorial, so mixed-species housing requires a much larger system and careful planning. The supplier's Cichlasoma bocourti is a historical combination; current specialist sources use Cincelichthys bocourti.","sourceUrl":"https://www.seriouslyfish.com/species/cincelichthys-bocourti","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.seriouslyfish.com/species/cincelichthys-bocourti"],"researchNotes":["Freshwater; Lake Izabal, Guatemala, and Atlantic drainages in Guatemala and Belize.","Adult males reach at least 30 cm standard length; Seriously Fish cites 150 × 60 cm base and approximately 540 L for an adult male or pair.","Large, aggressive and territorial; robust tankmates and much larger systems are needed for community setups.","Lake Izabal is relatively shallow with sediment-rich runoff and diverse fish fauna.","Supplier label Cichlasoma bocourti is retained as a historical alias; current genus combination Cincelichthys bocourti.","Existing candidate register records IUCN Near Threatened (2019); verify current official assessment before public conservation label."],"reviewedOn":"2026-12-19"},
{"id":"mesoheros-festae","commonName":"Red terror cichlid","scientificName":"Mesoheros festae (supplier label: Cichlasoma festae)","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Red terror cichlid (Guayas cichlid), a large freshwater cichlid from Pacific drainages of Ecuador and Peru. Current specialist aquarium literature uses Mesoheros festae, although FishBase notes that generic placement has historically been uncertain.","caution":"FishBase reports up to 25 cm total length; aquarium literature describes large, highly aggressive adults. It may kill incompatible tankmates or a mismatched mate, and will eat fish small enough to fit in its mouth. Requires a very large, robustly filtered aquarium and should not be sold as a community fish. FishBase currently lists IUCN Not Evaluated.","sourceUrl":"https://www.seriouslyfish.com/species/mesoheros-festae/","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Mesoheros&SpeciesName=festae","https://www.seriouslyfish.com/species/mesoheros-festae/"],"researchNotes":["Freshwater; Pacific drainages from the Esmeraldas River in Ecuador to the Tumbes River in Peru.","FishBase maximum 25 cm total length; tropical reference 26–28 °C, pH around 7 and hardness up to 15 dH.","Adults occur in small to medium rivers and feed on benthic organisms including small shrimp.","Very territorial and aggressive; only similarly sized, robust fish are potential tankmates. Pair formation can be dangerous; an incompatible fish may be killed.","Cave brooder; parents guard eggs and fry. FishBase reports up to about 3,000 eggs.","FishBase lists IUCN status Not Evaluated."],"reviewedOn":"2026-12-19"},
{"id":"hypsophrys-nicaraguensis","commonName":"Nicaraguan cichlid","scientificName":"Hypsophrys nicaraguensis (supplier label: Cichlasoma nicaraguense)","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Nicaraguan cichlid (moga), a Central American freshwater cichlid from lakes and slow-moving rivers in Nicaragua and Costa Rica. It occupies Atlantic-slope waters including Lake Nicaragua and the San Juan drainage, with locality-linked colour forms.","caution":"Can reach about 25 cm standard length in aquarium references; FishBase reports 16.5 cm standard length and up to 20 cm total length in its summary, so source measurements differ. It is relatively peaceful for a large Central American cichlid but remains territorial and is best kept as a pair in a large aquarium. It digs and may uproot plants.","sourceUrl":"https://www.seriouslyfish.com/species/hypsophrys-nicaraguensis/","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=558&genusname=Hypsophrys&speciesname=nicaraguensis"],"researchNotes":["Freshwater; Nicaragua and Costa Rica, including Lake Nicaragua and San Juan drainage.","Seriously Fish: up to 25 cm standard length; 120 × 45 cm base; 23–28 °C, pH 7–8, hardness 8–20 dGH. FishBase reports smaller maximum values; preserve source measurements.","Feeds on bottom detritus, seeds, leaves, aquatic insects, snails and other molluscs.","Best maintained as a pair; territorial, cave-spawning and digging behaviour require space and secure décor.","Several locality-associated colour forms exist; hybridisation with convict cichlids has been reported.","Global IUCN status Least Concern, assessed 17 June 2019."],"reviewedOn":"2026-12-19"},
{"id":"trichogaster-labiosa","commonName":"Thick-lipped gourami","scientificName":"Trichogaster labiosa (supplier label: Colisa labiosa)","category":"Fish","subcategory":"Gouramis","summary":"Thick-lipped gourami, a freshwater labyrinth fish native to southern Myanmar, especially the lower Irrawaddy and Sittuang basins. It inhabits riverine and sluggish vegetated waters and is generally more peaceful and group-tolerant than the dwarf gourami.","caution":"FishBase reports up to 9 cm total length and recommends an aquarium around 100 cm long. It is shy and slow-moving, so provide dense planting, floating cover and low flow. It may hybridise with the closely related banded gourami, Trichogaster fasciata; do not house them together if preserving pure species identity matters.","sourceUrl":"https://www.seriouslyfish.com/species/trichogaster-labiosa/","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=104&genusname=Trichogaster&speciesname=labiosa"],"researchNotes":["Freshwater; lower Irrawaddy and Sittuang basins, southern Myanmar.","FishBase maximum 9 cm total length; pH 6–7.5, hardness 4–10 dH. Seriously Fish recommends 22–27 °C, pH 6–7.5, hardness 5–15 dGH.","Shy, slow-moving labyrinth fish; well-planted tank, dark substrate, surface cover and low water flow are recommended.","Can be kept in groups when introduced young; peaceful tankmates include smaller danios, rasboras, barbs and loaches.","Can hybridise with Trichogaster fasciata; avoid mixed-species breeding setups.","Global IUCN status Least Concern, assessed 21 January 2010."],"reviewedOn":"2026-12-19"},
{"id":"trichogaster-lalius","commonName":"Dwarf gourami","scientificName":"Trichogaster lalius (supplier label: Colisa lalia)","category":"Fish","subcategory":"Gouramis","summary":"Dwarf gourami, a South Asian freshwater labyrinth fish from Pakistan, northern India and Bangladesh. It inhabits sluggish, heavily vegetated ponds, swamps, ditches, streams and irrigation canals; most aquarium specimens are mass-produced.","caution":"The species is shy and can be territorial, especially males; a male-female pair and dense cover are safer than keeping multiple males in a small tank. Serious Fish reports significant stock-quality decline and concern about dwarf gourami iridovirus (DGIV), which may spread between fish sharing water. Quarantine and careful sourcing are important; do not present this as a universally hardy beginner fish.","sourceUrl":"https://www.seriouslyfish.com/species/trichogaster-lalius","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.seriouslyfish.com/species/trichogaster-lalius"],"researchNotes":["Freshwater; Pakistan, northern India and Bangladesh.","FishBase/Serious Fish report adult size around 8–9 cm SL; a 60 × 30 × 30 cm tank is cited for a pair.","Slow-flowing, heavily vegetated habitats; use floating plants, shade and hiding places.","Bubble-nest breeder; male may harass female, so cover and escape space matter.","DGIV and declining commercial stock quality are reported by specialist sources; quarantine new stock and avoid unverified mass-bred fish.","Do not confuse with thick-lipped gourami, Trichogaster labiosa."],"reviewedOn":"2026-12-19"},
{"id":"copadichromis-borleyi","commonName":"Kadango cichlid","scientificName":"Copadichromis borleyi","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Kadango cichlid, a Lake Malawi endemic haplochromine that shoals in open water near rocky areas and isolated boulders. Aquarium trade forms are often locality-labelled, including Kadango; those forms should remain linked to their collection locality.","caution":"Can reach about 20 cm standard length and needs a large, open-water aquarium; Seriously Fish recommends at least 150 × 45 cm. It is a maternal mouthbrooder and males defend spawning territories. Other Copadichromis may hybridise, so avoid mixing species or locality forms casually.","sourceUrl":"https://www.seriouslyfish.com/species/copadichromis-borleyi/","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.seriouslyfish.com/species/copadichromis-borleyi/"],"researchNotes":["Freshwater; endemic to Lake Malawi, with numerous known localities.","Adult size around 20 cm standard length; 150 × 45 cm base; 25–29 °C, pH 7.5–8.5, hardness 10–25 dGH.","Shoals in open water but associates with rocky zones and boulders at about 5–20 m depth.","Maternal mouthbrooder; provide a suitable male-to-female ratio and open swimming space.","Other Copadichromis species may hybridise; preserve locality forms and avoid mixed-species breeding.","Invalid trade name Haplochromis 'red Kadango' should be treated as a trade label, not a separate species."],"reviewedOn":"2026-12-19"},
{"id":"copella-arnoldi","commonName":"Splash tetra","scientificName":"Copella arnoldi","category":"Fish","subcategory":"Other freshwater fish","summary":"Splash tetra, a small freshwater lebiasinid from the lower Amazon basin, Guianas and the mouth of the Orinoco. It inhabits streams and minor tributaries, including flooded forest, often beneath overhanging riparian vegetation.","caution":"A surface-oriented fish that needs a tight-fitting lid and clear access to the water surface. During spawning the pair jumps onto an emergent surface and lays eggs above water; the male then splashes them to keep them moist until hatching. Do not keep it in an open-top aquarium or assume ordinary underwater egg-scattering behaviour.","sourceUrl":"https://www.seriouslyfish.com/species/copella-arnoldi","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Copella&SpeciesName=arnoldi&print=&sps="],"researchNotes":["Freshwater; lower Amazon, coastal drainages of Pará and Amapá, Guyana, French Guiana, Suriname and Orinoco mouth.","FishBase maximum 4.23 cm standard length for males and 3.25 cm for females; 25–29 °C, pH 6–8, hardness 5–12 dH.","Seriously Fish recommends at least a 90 × 30 cm surface footprint for long-term care.","Unique above-water spawning: eggs are attached to leaves/other emergent surfaces; male splashes them for 36–72 hours until hatching.","Secure cover and emergent spawning surfaces are essential; adult fish or fry may prey on newly hatched young.","Avoid confusing with other Copella species such as C. carsevennensis or C. nattereri."],"reviewedOn":"2026-12-19"},
{"id":"hoplisoma-axelrodi","commonName":"Axelrod's cory","scientificName":"Hoplisoma axelrodi (supplier label: Corydoras axelrodi)","category":"Fish","subcategory":"Corydoras","summary":"Axelrod's cory, a freshwater armoured catfish apparently endemic to Colombia's Río Meta drainage, an Orinoco tributary. It has one to three dark lateral stripes and is often confused with H. loxozonum and unidentified C-number forms.","caution":"Accepted name Hoplisoma axelrodi (formerly Corydoras axelrodi) following Dias et al. 2024. It is peaceful and gregarious; keep at least 4–6. Use fine sand or clean rounded gravel and excellent water quality. Do not confuse it with C003, CW021 or H. loxozonum, which are sometimes traded under fabricated 'deckeri' names.","sourceUrl":"https://www.seriouslyfish.com/species/hoplisoma-axelrodi","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=4825"],"researchNotes":["Freshwater; apparently endemic to Río Meta drainage, Colombia.","Maximum about 50 mm standard length; 22–26 °C, pH 5–7, hardness 1–12 dGH.","Peaceful, gregarious; keep a group of at least 4–6. Fine sand preferred; rounded gravel acceptable if kept very clean.","Feeds on sinking foods and small live/frozen invertebrates; not an aquarium cleaner.","Can be confused with H. loxozonum, C003 and CW021; preserve identification uncertainty and supplier photo evidence.","Accepted as Hoplisoma axelrodi in 2024; old combination Corydoras axelrodi retained as alias."],"reviewedOn":"2026-12-19"},
{"id":"scleromystax-barbatus","commonName":"Bearded cory","scientificName":"Scleromystax barbatus (supplier label: Corydoras barbatus)","category":"Fish","subcategory":"Corydoras","summary":"Bearded or banded cory, a freshwater armoured catfish from coastal drainages between Rio de Janeiro and Santa Catarina, Brazil. Males develop distinctive beard-like odontodes on the cheeks and opercular region.","caution":"A larger, cooler-water cory: FishBase reports up to 9.8 cm standard length and Seriously Fish recommends a 120 × 45 cm footprint. Aquarium reference conditions are 16–24 °C, pH 5.5–7.5 and 1–12 dGH. Provide clean fine sand and cover; adult males may be territorial. This is Scleromystax, not Corydoras or Hoplisoma.","sourceUrl":"https://www.seriouslyfish.com/species/scleromystax-barbatus","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Scleromystax&speciesname=barbatus","https://www.scotcat.com/callichthyidae/scleromystax_barbatus.htm"],"researchNotes":["Freshwater; coastal Brazil from Rio de Janeiro to Santa Catarina; found in small flowing tributaries and still ponds.","FishBase maximum 9.8 cm standard length; Seriously Fish recommends a 120 × 45 cm base.","Cooler aquarium reference: 16–24 °C, pH 5.5–7.5, hardness 1–12 dGH.","Fine sand or clean rounded gravel; provide cover. Males develop beard-like odontodes and may defend territory.","Global IUCN status Least Concern; 2018/2022 assessment notes taxonomic research may reveal a species complex.","Do not file under Corydoras; accepted genus is Scleromystax."],"reviewedOn":"2026-12-19","imageUrl":"https://commons.wikimedia.org/wiki/Special:FilePath/Scleromystax_barbatus_-_vinicius_s_domingues_-_299682388.jpeg?width=900","imageSourceUrl":"https://commons.wikimedia.org/wiki/File:Scleromystax barbatus - vinicius s domingues - 299682388.jpeg","imageCredit":"vinicius_s_domingues","imageLicense":"CC BY 4.0","imageStatus":"needs_review","imageNotes":"Commons file page identifies Scleromystax barbatus from São Francisco do Sul; 2,048 × 1,532 px; iNaturalist review confirmed CC BY 4.0. Final visual check pending.","imageReviewedAt":"2026-12-26"},
{"id":"corydoras-elisae","commonName":"Two-point cory (supplier identity unresolved)","scientificName":"Corydoras ellisae (supplier label 'C. elisae'; synonym of Corydoras aurofrenatus)","category":"Fish","subcategory":"Corydoras","summary":"The supplier label “Corydoras elisae” appears to be a misspelling of Corydoras ellisae Gosline, 1940. Eschmeyer's Catalog of Fishes and FishBase treat C. ellisae as a junior synonym of Corydoras aurofrenatus, so it should not be published as a separate valid species without further evidence.","caution":"Do not create a standalone Corydoras elisae species profile. The spelling and synonymy need to be preserved as supplier/search aliases and reconciled with C. aurofrenatus. Request a specimen photo and source locality before deciding whether the supplier meant C. aurofrenatus or another two-point cory.","sourceUrl":"https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=4845","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.org/Nomenclature/SynonymSummary.php?Author=Gosline%2C+1940&Combination=original+combination&GSID=&GenusName=Corydoras&ID=112117&Misspelling=0&SpecCode=48825&SpeciesName=ellisae&Status=synonym&SynonymsRef=51086&Synonymy=junior+synonym","https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=4845"],"researchNotes":["Freshwater; original type locality Arroyo Poná, Paraguay River system near Asunción, Paraguay.","Corydoras ellisae Gosline, 1940 is currently treated as a junior synonym of Corydoras aurofrenatus (Tencatt et al. 2020).","FishBase still has a summary page under C. ellisae; current Catalog of Fishes explicitly lists it as a synonym.","Do not import the 5 cm size and care profile as an independent species without confirming the intended taxon.","Keep this as a provisional supplier-name mapping and resolve duplicate/alias handling against C. aurofrenatus."],"reviewedOn":"2026-12-19"},
{"id":"hoplisoma-julii","commonName":"Julii cory","scientificName":"Hoplisoma julii (supplier label: Corydoras julii)","category":"Fish","subcategory":"Corydoras","summary":"Julii cory (leopard cory), a freshwater armoured catfish from coastal rivers south of the Amazon delta in northeastern Brazil. It has numerous small, distinct spots on the head and was transferred from Corydoras to Hoplisoma in the 2024 phylogenomic revision.","caution":"Often misidentified in the aquarium trade: many fish sold as H. julii are the similar H. trilineatum. Head markings help, but some H. trilineatum are spotted too, so collection locality or expert identification may be needed. Keep a group on fine sand or clean rounded substrate; maintain excellent water quality and handle carefully because pectoral spines can puncture skin.","sourceUrl":"https://www.seriouslyfish.com/species/hoplisoma-julii","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Hoplisoma&speciesname=julii"],"researchNotes":["Freshwater; northeastern Brazil coastal rivers including Parnaíba, Guamá, Maracanã, Piriá and Mearim systems.","FishBase maximum 5.2 cm standard length; pH 6–8 and hardness 2–25 dH. Seriously Fish recommends a 90 × 30 cm base.","Peaceful, social bottom-dweller; keep a group and provide fine sand or very clean rounded gravel.","Feeds on worms, crustaceans, insects and plant matter; provide varied sinking foods.","Frequently confused with H. trilineatum; head pattern is helpful but not always decisive.","Transferred from Corydoras to Hoplisoma in 2024."],"reviewedOn":"2026-12-19"},
{"id":"hoplisoma-metae","commonName":"Bandit cory","scientificName":"Hoplisoma metae (supplier label: Corydoras metae)","category":"Fish","subcategory":"Corydoras","summary":"Bandit or masked cory, a freshwater armoured catfish endemic to the upper Río Meta basin in eastern Colombia. Its oblique dark body bar ends at the caudal-fin base and does not extend onto the fin or split on the peduncle.","caution":"Can reach about 5 cm standard length. Keep a group of at least 4–6 in an aquarium with a base around 80 × 30 cm, clean fine sand and stable water. Global IUCN status is Vulnerable (2020); this restricted-range species should not be treated as a conservation-neutral wild-caught commodity. The accepted combination is Hoplisoma metae, formerly Corydoras metae.","sourceUrl":"https://www.seriouslyfish.com/species/hoplisoma-metae/","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=170&genusname=Hoplisoma&speciesname=metae"],"researchNotes":["Freshwater; endemic to upper Río Meta and tributaries in eastern Colombia; absent from lower Meta and not recorded in Venezuela.","FishBase maximum 4.8 cm standard length; Seriously Fish gives 5 cm SL, 80 × 30 cm base, 20–26 °C, pH 6–7.5 and hardness 5–12 dGH.","Peaceful and gregarious; keep at least 4–6. Fine sand and clean substrate protect barbels.","Distinctive oblique dark bar ends at caudal-fin base and does not extend onto the fin; no other dark body markings.","Global IUCN status Vulnerable, assessed 5 October 2020.","Transferred from Corydoras to Hoplisoma in 2024."],"reviewedOn":"2026-12-19"},
{"id":"hoplisoma-oiapoquense","commonName":"Oiapoque cory","scientificName":"Hoplisoma oiapoquense (supplier label: Corydoras oiapoquensis)","category":"Fish","subcategory":"Corydoras","summary":"Flag-tailed panda cory, a freshwater armoured catfish from the upper Oyapock/Oiapoque River in French Guiana and Brazil. It prefers well-oxygenated water with some flow, fine sand, smooth rocks and wood.","caution":"Can reach about 5.5 cm standard length. Seriously Fish recommends a base around 45 × 38 cm, 23–28 °C, pH 6.0–7.2 and 2–15 dGH. Maintain a group and excellent substrate hygiene; dirty or sharp substrate can damage barbels. Accepted spelling is Hoplisoma oiapoquense, following the 2024 generic revision.","sourceUrl":"https://www.seriouslyfish.com/species/hoplisoma-oiapoquense/","batch":11,"status":"Research candidate — not verified for stocking advice","references":["https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=4879"],"researchNotes":["Freshwater; upper Oyapock River, French Guiana and Brazil.","Maximum about 55 mm standard length; base 45 × 38 cm; 23–28 °C, pH 6.0–7.2, hardness 2–15 dGH.","Prefers well-oxygenated water and some surface turbulence; provide fine sand, smooth rocks, wood, plants and floating cover.","Feeds on sinking prepared foods and small live/frozen foods including bloodworm, brine shrimp and chopped earthworm.","Catalog of Fishes accepts Hoplisoma oiapoquense; older spelling Corydoras oiapoquensis is retained as alias.","Keep in a group; avoid undergravel filtration and maintain clean substrate."],"reviewedOn":"2026-12-19"},
{"id":"hoplisoma-paleatum","commonName":"Peppered cory","scientificName":"Hoplisoma paleatum (supplier label: Corydoras paleatus)","category":"Fish","subcategory":"Corydoras","summary":"Peppered cory, a widespread freshwater armoured catfish from southern Brazil, Uruguay, Paraguay and Argentina. It inhabits rivers, tributaries, pools and small lakes and is one of the most commonly captive-bred corys in the aquarium trade.","caution":"Can reach about 7 cm standard length. It is peaceful and should be kept in a group; a base around 61 × 38 cm is recommended. Unlike many tropical corys it is comfortable in cooler water (22–26 °C). Use clean fine sand or rounded gravel and provide varied foods; do not rely on it to eat leftovers or clean the aquarium.","sourceUrl":"https://www.seriouslyfish.com/species/hoplisoma-paleatum","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.seriouslyfish.com/species/hoplisoma-paleatum"],"researchNotes":["Freshwater; southern Brazil, Uruguay, Paraguay and Argentina.","Maximum about 70 mm standard length; base 61 × 38 cm; 22–26 °C, pH 6–7, hardness 0–12 dGH.","Rivers, tributaries and standing waters including pools and small lakes.","Peaceful, group-dwelling omnivore; feeds on worms, crustaceans, plant matter and other zoobenthos.","Typical Corydoradinae T-position egg spawning; cooler water changes may trigger spawning in conditioned adults.","Transferred from Corydoras paleatus to Hoplisoma paleatum in the 2024 revision."],"reviewedOn":"2026-12-19"},
{"id":"osteogaster-rabauti","commonName":"Rabaut's cory","scientificName":"Osteogaster rabauti (supplier label: Corydoras rabauti)","category":"Fish","subcategory":"Corydoras","summary":"Rabaut's cory, a freshwater armoured catfish from the western Amazon, with most records from the Río Javari/Javary basin along the Brazil–Peru border. It may also occur in Colombia, but the full range remains uncertain.","caution":"Can reach about 6.5 cm standard length. It is often confused with Osteogaster zygata; the broad dark stripe on O. rabauti extends onto the lower part of the caudal peduncle, unlike O. zygata. Keep a group on fine sand or clean rounded gravel, with a base around 90 × 30 cm and stable, clean water.","sourceUrl":"https://www.seriouslyfish.com/species/osteogaster-rabauti","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=4884"],"researchNotes":["Freshwater; western Amazon, especially Río Javari basin; possible Colombia occurrence remains uncertain.","Maximum about 65 mm standard length; 20–27 °C, pH 5.5–7.2, hardness 1–12 dGH; base around 90 × 30 cm.","Habitat records suggest floodplain lakes, oxbows and riverine habitats, but details are sparse.","Often confused with O. zygata; stripe in O. rabauti extends onto lower caudal peduncle.","Corydoradine pectoral spines can puncture skin; handle using a container, not bare hands.","Accepted genus Osteogaster; historical Corydoras rabauti retained as alias."],"reviewedOn":"2026-12-19","imageUrl":"https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras_rabauti.jpg?width=900","imageSourceUrl":"https://commons.wikimedia.org/wiki/File:Corydoras rabauti.jpg","imageCredit":"Jörg Vierke","imageLicense":"CC BY 3.0","imageStatus":"needs_review","imageNotes":"Commons file page identifies Corydoras rabauti; 500 × 334 px; FishBase photo source and CC BY 3.0 recorded. Original taxon combination retained in file name; final visual check pending.","imageReviewedAt":"2026-12-26"},
{"id":"corydoras-septentrionalis","commonName":"Northern cory","scientificName":"Corydoras septentrionalis","category":"Fish","subcategory":"Corydoras","summary":"Northern kongnose cory, a freshwater armoured catfish from the Orinoco basin in Colombia and Venezuela. Unlike several former Corydoras species, it remains in Corydoras under the 2024 phylogenomic classification.","caution":"FishBase reports up to 4.9 cm standard length, while Seriously Fish reports around 6 cm. It inhabits main river channels, tributaries and springs with current; use clean sand, good oxygenation and stable water. Keep a group and confirm identification carefully because it may be confused with C. simulatus and exporter-labelled C. 'Olga'.","sourceUrl":"https://www.seriouslyfish.com/species/corydoras-septentrionalis","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Corydoras&SpeciesName=septentrionalis&print=&sps=","https://www.scotcat.com/callichthyidae/corydoras_septentrionalis.htm"],"researchNotes":["Freshwater; Orinoco River basin, Colombia and Venezuela.","FishBase maximum 4.9 cm standard length; Seriously Fish reports about 6 cm SL; keep measurements/source differences visible.","Found in main river channels, tributaries and springs with current; maintain good oxygenation and clean substrate.","Has a third pair of short rictal barbels; caudal-fin line pattern helps distinguish it from C. simulatus.","FishBase global IUCN status Least Concern, assessed 5 October 2020.","Retained in Corydoras in Dias et al. 2024; do not move all former Corydoras species into Hoplisoma."],"reviewedOn":"2026-12-19","imageUrl":"https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras_septentrionalis_2.jpg?width=900","imageSourceUrl":"https://commons.wikimedia.org/wiki/File:Corydoras septentrionalis 2.jpg","imageCredit":"J-iSkELo","imageLicense":"CC BY-SA 4.0","imageStatus":"needs_review","imageNotes":"Commons file page identifies a male/female pair of Corydoras septentrionalis; 450 × 300 px; CC BY-SA 4.0. Low-resolution temporary image; final visual check pending.","imageReviewedAt":"2026-12-26"},
{"id":"hoplisoma-simile","commonName":"Similis cory","scientificName":"Hoplisoma simile (supplier label: Corydoras similis)","category":"Fish","subcategory":"Corydoras","summary":"Smudge-spot cory, a freshwater armoured catfish from the Rio Madeira basin in Brazil. It occurs in small tributaries, creeks, pools and flooded forest and is suitable for a small group in a carefully maintained aquarium.","caution":"Can reach about 6 cm standard length. Seriously Fish recommends a base around 45 × 30 cm for a small group. It is sensitive to deteriorating water and dirty substrate; use fine sand, clean rounded gravel, wood and leaf litter. The accepted combination is Hoplisoma simile (2024), while Corydoras similis remains a useful search alias.","sourceUrl":"https://www.seriouslyfish.com/species/hoplisoma-simile","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=60417"],"researchNotes":["Freshwater; Rio Madeira basin, Brazil.","Maximum about 60 mm standard length; base around 45 × 30 cm for a small group.","Habitat includes small tributaries, creeks, pools and flooded forest; a sand/wood/leaf-litter setup is suitable.","Sensitive to deteriorating water quality; keep substrate scrupulously clean to protect barbels.","Facultative air-breather; pectoral spines can puncture skin and cause painful injury.","Catalog of Fishes accepts Hoplisoma simile following Dias et al. 2024; Corydoras similis is the former combination."],"reviewedOn":"2026-12-19"},
{"id":"osteogaster-aenea","commonName":"Bronze Cory","scientificName":"Osteogaster aenea","category":"Fish","subcategory":"Corydoras","aliases":["Green Cory","Green Corydoras"],"summary":"Bronze Cory, an armoured freshwater catfish placed in Osteogaster aenea following the 2024 Corydoradinae revision.","caution":"Can reach about 7.5 cm standard length. Keep a group on clean fine sand or smooth rounded gravel, with a base around 80 × 30 cm and stable water. Reference range: 21–27 °C, pH 6–8 and 2–15 dGH.","sourceUrl":"https://www.seriouslyfish.com/species/osteogaster-aenea","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=740&genusname=Osteogaster&speciesname=aenea","https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=245769"],"researchNotes":["Freshwater; broad South American range is likely a species complex rather than one uniform species.","FishBase maximum 7.5 cm standard length; 21–27 °C, pH 6–8, hardness 2–15 dGH; keep groups of at least five.","Quiet, shallow waters with soft bottoms and some running waters; schools of 20–30 recorded; omnivorous benthic forager.","Osteogaster aenea was formerly widely known in the aquarium trade as Corydoras aeneus.","Transferred from Corydoras aeneus to Osteogaster aenea in 2024.","Pectoral spines can puncture skin and cause painful injury; use a container when handling."],"reviewedOn":"2026-12-19","imageUrl":"","imageSourceUrl":"","imageCredit":"Not assigned","imageLicense":"Not assigned","imageStatus":"no_match_found","imageNotes":"Previous image removed because it was not the correct user-supplied Bronze Cory photograph. Do not substitute another Corydoras image; restore only the verified original Bronze Cory photo."},
{"id":"cyphotilapia-frontosa","commonName":"Humphead cichlid (frontosa)","scientificName":"Cyphotilapia frontosa","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Humphead cichlid (frontosa), a large freshwater cichlid endemic to the northern half of Lake Tanganyika. It lives in deep rocky, sediment-rich littoral habitat, forms large aggregations and develops a social dominance hierarchy.","caution":"Seriously Fish reports up to 25.5 cm standard length; FishBase reports 33 cm total length. A long-term aquarium needs at least about 240 × 60 cm and a group of at least five, ideally ten or more. It may eat smaller fish and requires hard, alkaline Tanganyika water. Locality forms must be preserved; southern 'Blue Zaire' forms are C. gibberosa, not C. frontosa. Global IUCN status Near Threatened (2025).","sourceUrl":"https://www.seriouslyfish.com/species/cyphotilapia-frontosa","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=834&genusname=Cyphotilapia&speciesname=frontosa","https://www.seriouslyfish.com/species/cyphotilapia-frontosa"],"researchNotes":["Freshwater; endemic to northern Lake Tanganyika between Cape Tembwe and Bulu Point.","FishBase maximum 33 cm total length; Seriously Fish 255 mm standard length. FishBase says pH about 8 and hardness 8–12 dH; aquarium water should match stable hard alkaline Tanganyika conditions.","Deep rocky littoral habitat, commonly 6–120 m; large aggregations and older individuals at greater depth.","Seriously Fish minimum 240 × 60 cm; group at least five, ideally ten or more. Social hierarchy rather than strict male territories.","Generalised predator eating small fish, macroinvertebrates and molluscs; do not feed mammal/bird meat or feeder fish.","Global IUCN status Near Threatened, assessed 12 March 2025. Northern locality forms are C. frontosa; southern forms are C. gibberosa."],"reviewedOn":"2026-12-19"},
{"id":"cyphotilapia-gibberosa","commonName":"Gibberosa cichlid","scientificName":"Cyphotilapia gibberosa","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Gibberosa cichlid, a large freshwater cichlid endemic to the southern portion of Lake Tanganyika. It occupies deep rocky littoral habitat and forms large aggregations; aquarium forms such as 'Blue Zaire' belong to this species, not C. frontosa.","caution":"Can reach about 25.5 cm standard length and needs a very large aquarium and a group of at least five, ideally ten or more. It is a maternal mouthbrooder and may eat much smaller fish. Preserve locality names and avoid mixing C. gibberosa with C. frontosa or other localities; central lake populations may show intermediate characters. Do not treat 'frontosa' as a reliable species-level trade label.","sourceUrl":"https://www.seriouslyfish.com/species/cyphotilapia-gibberosa/","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.seriouslyfish.com/species/cyphotilapia-gibberosa/"],"researchNotes":["Freshwater; endemic to southern Lake Tanganyika between Kilewa Bay and Mahale Mountain National Park.","Maximum around 255 mm standard length; group of at least five, ideally ten or more; dominance hierarchy.","Rocky, sediment-rich littoral habitat around 6–120 m; large aggregations, older fish favour deeper water.","Maternal mouthbrooder; generalised predator of smaller fish, macroinvertebrates and molluscs.","C. gibberosa can be distinguished from C. frontosa by scale-row counts and other morphological characters; locality and diagnostic identity matter.","'Blue Zaire' aquarium forms belong to C. gibberosa; central populations can be intermediate and should be labelled C. cf. frontosa where uncertain."],"reviewedOn":"2026-12-19"},
{"id":"cyprinus-carpio","commonName":"Eurasian carp (common carp trade forms)","scientificName":"Cyprinus carpio","category":"Fish","subcategory":"Other freshwater fish","summary":"Common carp, a freshwater Eurasian species domesticated and introduced widely around the world. The supplier entry may include common carp and ornamental koi forms; these should remain linked variants of the same species unless evidence supports a separate taxon.","caution":"Large, long-lived and strongly benthic; adults may reach well over 60 cm. It can uproot vegetation and disturb sediment. South Africa's 2020 NEMBA Alien and Invasive Species List regulates release: Category 1b in protected areas; Category 2 for release into dams in catchments where it does not occur; Category 3 restrictions apply in rivers, wetlands, natural lakes and estuaries. Do not recommend release or movement between catchments. Koi have a specific exemption from permits for most restricted activities, but not for release. WESTERN CAPE — LIVE CARP TRADE/TRANSPORT RESTRICTION: section 57(b) of the Western Cape Nature Conservation Ordinance 19 of 1974 prohibits selling, buying, transporting or removing live Cyprinus carpio; that clause does not itself prohibit possession. NORTHERN CAPE — COMMON CARP: NO ordinary home possession for common carp. Cyprinus carpio is listed as an invasive species in Schedule 6. Section 43(2) only removes the section 43 permit rule for Schedule 6 fish; section 55 separately prohibits possession, import, export, transport and trade in invasive species, and prohibits breeding or keeping invasive animal specimens. Schedule 5 lists domesticated ornamental koi as a pet species, but the Act does not expressly say that this pet listing overrides section 55. Koi home-keeping status is NOT YET CHECKED; obtain written Northern Cape guidance before possession, purchase or movement. Section 72(2) allows written exemptions only for research or nature conservators.","sourceUrl":"https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf","https://www.acts.co.za/national-environmental-management-biodiversity-act-2004/n1003_list_7_national_list_of_"],"researchNotes":["Freshwater; native Eurasia, introduced worldwide.","South African NEMBA List 7 (Government Gazette 43726, 18 September 2020): Category 1b in protected areas; Category 2 for release into dams in catchments where absent; Category 3 restrictions in rivers, wetlands, natural lakes and estuaries.","Transfer/release between catchments or across barriers is restricted; release in protected areas, rivers, wetlands, natural lakes and estuaries is prohibited under the listed provisions.","Ornamental koi are exempt from permit requirements for restricted activities except release; this does not make release legal.","Keep this species visible for education but do not recommend stocking, release, transport or disposal without current provincial/national legal checks."],"reviewedOn":"2026-12-19"},
{"id":"datnioides-microlepis","commonName":"Indonesian tiger datnoid","scientificName":"Datnioides microlepis","category":"Fish","subcategory":"Other freshwater fish","summary":"Indonesian tiger perch (Indonesian tiger datnoid), a very large freshwater ambush predator from major lowland rivers in Sumatra and Borneo. It also enters flooded forest during seasonal high water and is not considered a brackish-water species.","caution":"Seriously Fish reports adults up to about 50 cm standard length and states that the species is suitable only for public installations or the very largest private aquaria. It produces substantial waste and requires very powerful filtration. Adults are not gregarious; keep singly or in a group of five or more only with adequate space. Marine salt is not required at any life stage. Juveniles may be difficult to acclimate and can refuse food after import.","sourceUrl":"https://www.seriouslyfish.com/species/datnioides-microlepis","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.seriouslyfish.com/species/datnioides-microlepis"],"researchNotes":["Freshwater; large, deep, lowland rivers in Sumatra and Borneo; not thought to enter brackish water.","Seriously Fish reports up to 50 cm standard length; no ordinary home aquarium size recommendation is suitable.","Ambush predator; similarly sized tankmates only, and adults can be aggressive to conspecifics or similar-shaped fish.","Very high waste output; large external filtration/sump, sturdy heater guards and secure, spacious aquarium are required.","Marine salt is not required at any life stage; do not repeat brackish datnoid myths.","Captive breeding unrecorded; imported juveniles can be difficult to stabilise and may refuse food."],"reviewedOn":"2026-12-19"},
{"id":"dawkinsia-assimilis","commonName":"Assimilis barb","scientificName":"Dawkinsia assimilis","category":"Fish","subcategory":"Barbs","summary":"Assimilis barb, a freshwater South Indian barb from the Western Ghats. It occurs in varied river habitats from slow-flowing muddy margins to clear, rocky, faster-flowing water and is distinguished from D. filamentosa by mouth and barbel characters.","caution":"Can reach about 11.2 cm standard length and is globally assessed as Endangered (2020). Do not confuse it with D. filamentosa: D. assimilis has an inferior mouth and longer maxillary barbels, while D. filamentosa has a subterminal mouth and shorter barbels. Favour traceable captive-bred stock and verify source locality; species-specific aquarium group and parameter advice remains incomplete.","sourceUrl":"https://www.fishbase.net.br/Fieldguide/FieldGuideSummary.php?GenusName=Dawkinsia&SpeciesName=assimilis&pda=1&sps=","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.org/summary/62222"],"researchNotes":["Freshwater; India, Western Ghats.","Maximum 11.15 cm standard length; habitats include slow-flowing muddy banks, clear rocky areas and relatively fast-flowing waters.","Global IUCN status Endangered, assessed 25 June 2020 (B1ab(iii)+2ab(iii)).","Distinguish from D. filamentosa by inferior mouth and longer maxillary barbels; D. filamentosa has a subterminal mouth and shorter barbels.","Preserve supplier photographs and locality; avoid treating common 'filament barb' trade labels as confirmed D. assimilis.","Detailed aquarium husbandry and breeding information requires further species-specific research."],"reviewedOn":"2026-12-19"},
{"id":"dawkinsia-filamentosa","commonName":"Filament barb","scientificName":"Dawkinsia filamentosa","category":"Fish","subcategory":"Barbs","summary":"Blackspot barb (often called filament barb), a freshwater South Indian barb from the Western Ghats and associated lowland rivers, reservoirs, marshes and estuaries. Adult males develop elongated filament-like dorsal rays.","caution":"FishBase reports up to 18 cm total length, so this is not a small barb. It is distinct from D. assimilis: D. filamentosa has a subterminal mouth and short maxillary barbels. FishBase records freshwater and brackish occurrence; this does not mean brackish water is required in aquaria. Global IUCN status is Least Concern (2020).","sourceUrl":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=344&genusname=Dawkinsia&speciesname=filamentosa","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.org/Fieldguide/FieldGuideSummary.php?GenusName=Dawkinsia&SpeciesName=filamentosa&print=&sps="],"researchNotes":["Water types: freshwater and brackish occurrence recorded; India, Western Ghats and lowland rivers/estuaries.","FishBase maximum 18 cm total length; pH 6–6.5 and hardness about 15 dH in its summary.","Adults occur in clear streams, lakes and ponds; also lowland rivers, estuaries, reservoirs and marshes.","Adult males develop filamentous extensions to branched dorsal-fin rays; black band near each caudal-fin lobe.","Distinguish from D. assimilis by subterminal mouth and shorter maxillary barbels.","Global IUCN status Least Concern, assessed 27 June 2020."],"reviewedOn":"2026-12-19"},
{"id":"desmopuntius-endecanalis","commonName":"Eight-band barb (trade identification to verify)","scientificName":"Desmopuntius endecanalis","category":"Fish","subcategory":"Barbs","summary":"Eight-band barb candidate, a small freshwater cyprinid known only from the Kapuas River region of western Borneo. FishBase reports it from flooded forest along lake shores and lists its global IUCN assessment as Data Deficient.","caution":"FishBase reports up to 4.8 cm standard length, but detailed aquarium care, diet, breeding and compatibility evidence is sparse. Keep the record as a research candidate and do not infer a full care profile from other Desmopuntius species. Preserve the exact supplier identity and photograph because band-count trade names are easily confused.","sourceUrl":"https://www.fishbase.se/summary/Desmopuntius-endecanalis","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.se/summary/Desmopuntius-endecanalis"],"researchNotes":["Freshwater; known only from Kapuas, western Borneo, Indonesia.","Maximum 4.8 cm standard length; habitat reported as flooded forest along lake shores.","Global IUCN status Data Deficient, assessed 30 March 2020.","Species-specific water parameters, group size, diet and captive breeding information remain insufficiently documented.","Do not extrapolate exact husbandry from D. pentazona or other banded barbs without qualification."],"reviewedOn":"2026-12-19"},
{"id":"desmopuntius-pentazona","commonName":"Five-banded barb","scientificName":"Desmopuntius pentazona","category":"Fish","subcategory":"Barbs","summary":"Five-banded barb, a small freshwater cyprinid generally accepted as endemic to northwestern Borneo, with a type locality in Sarawak. It inhabits peat swamps and blackwater streams with soft, acidic water and dense riparian vegetation.","caution":"Can reach about 5.5 cm standard length and should be kept in a group of at least 8–10 in a base around 80 × 30 cm. A major trade-identification problem: most fish sold as 'pentazona barb' are actually the closely related D. hexazona. Check the dark marking beneath the rear dorsal-fin base and other diagnostic features; do not label stock as D. pentazona without evidence.","sourceUrl":"https://www.seriouslyfish.com/species/desmopuntius-pentazona","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.seriouslyfish.com/species/desmopuntius-pentazona","https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Fiveband-Barb.pdf"],"researchNotes":["Freshwater; generally accepted as northwestern Borneo endemic, type locality Sarawak; some trade specimens labelled from Johor need verification.","Maximum 55 mm standard length; 80 × 30 cm base; 21–26 °C, pH 4–7, hardness 1–5 dGH.","Peat swamp and blackwater streams; water can be extremely soft and acidic (pH 3–4 in some natural sites).","Schooling species; group of at least 8–10; micropredator on small insects, worms, crustaceans and zooplankton.","Most fish sold as 'pentazona barb' are D. hexazona, not D. pentazona. The two species must remain separate.","Use soft substrate, dim light, roots, branches, leaf litter and gentle filtration."],"reviewedOn":"2026-12-19"},
{"id":"dimidiochromis-compressiceps","commonName":"Malawi eyebiter","scientificName":"Dimidiochromis compressiceps","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Malawi eyebiter, a freshwater predatory cichlid endemic to Lake Malawi and also found in the upper Shire River and Lake Malombe. It ambushes small fish from a head-down position among Vallisneria beds; despite its name, eye-eating is uncommon.","caution":"Can reach about 25 cm standard length and requires a very large aquarium (Seriously Fish cites a 150 × 38 cm base). It mainly hunts small fish, especially juvenile utaka, so small tankmates are prey. Do not claim it eats eyes as its normal diet: that behaviour is rare in nature and rarely seen in well-fed aquarium fish. Use hard, alkaline Lake Malawi water and plan for a predator.","sourceUrl":"https://www.seriouslyfish.com/species/dimidiochromis-compressiceps/","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.org/ComNames/CommonNameSearchList.php?CommonName=Eyebiter","https://www.seriouslyfish.com/species/dimidiochromis-compressiceps/"],"researchNotes":["Freshwater; Lake Malawi, upper Shire River and Lake Malombe.","FishBase maximum 23 cm total length; Seriously Fish maximum 25 cm standard length; 23–28 °C, pH 7.5–8.8, hardness 10–25 dGH.","Ambush predator among Vallisneria beds; hunts small fish, especially juvenile utaka.","Common name refers to occasional eye-eating behaviour; this is infrequent in nature and rare in aquaria with well-fed fish.","Seriously Fish base recommendation 150 × 38 cm; avoid small tankmates and plan for predatory feeding.","Global IUCN status and current trade/legal provenance should be checked separately before stocking advice."],"reviewedOn":"2026-12-19"},
{"id":"eigenmannia-virescens","commonName":"Glass knifefish","scientificName":"Eigenmannia virescens","category":"Fish","subcategory":"Knifefish","summary":"Glass knifefish, a South American freshwater electric knifefish distributed east of the Andes from the Orinoco to the La Plata basin. It is gregarious, timid and nocturnal, favouring deep still water, ponds and creeks with plant debris.","caution":"A specialist fish, not a small community species: FishBase reports up to 44 cm standard length (males reported to 45 cm total length). It produces weak electric organ discharges used in communication and orientation; these are not a human shock hazard. Keep a group in a large, dim, well-covered aquarium with sheltered spaces. Small fish may be eaten.","sourceUrl":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Eigenmannia&SpeciesName=virescens&pda=1&sps=","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.net.br/summary/12221"],"researchNotes":["Freshwater; Orinoco to La Plata basins east of the Andes.","FishBase maximum 44 cm standard length; males reportedly up to 45 cm TL, females about 20 cm TL.","pH 6–7, hardness 2–15 dH; temperature reports range 18–30 °C depending on source and habitat.","Gregarious, timid, nocturnal; deep still water, ponds and plant-debris-rich creeks.","Electric organ discharge frequency cues are used in species/sex recognition and social communication; not a dangerous shock to people.","Fractional spawner; FishBase reports eggs attached to aquatic plant leaves."],"reviewedOn":"2026-12-19"},
{"id":"eirmotus-octozona","commonName":"Eight-banded false barb","scientificName":"Eirmotus octozona","category":"Fish","subcategory":"Barbs","summary":"Eight-banded false barb, a tiny Southeast Asian cyprinid described from aquarium specimens thought to originate in Thailand, with later specimens collected by commercial collectors in Johor, Malaysia. Its natural distribution and habitat remain uncertain.","caution":"Reaches about 3.6 cm standard length and is easily confused with Eirmotus insignis; both are sold as 'false eight-banded barb'. It is a shy shoaling species that should be kept in a group of at least 8–10 in a mature, stable aquarium. It is sensitive to fluctuating water chemistry and often arrives in poor condition; avoid boisterous tankmates.","sourceUrl":"https://www.seriouslyfish.com/species/eirmotus-octozona","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.seriouslyfish.com/species/eirmotus-octozona","https://www.fishbase.org/summary/17384"],"researchNotes":["Freshwater; reported from aquarium-origin material linked to Bueng Boraphet, Thailand, and commercial collections from Johor, Malaysia; true distribution uncertain.","Maximum about 36 mm standard length; 60 × 30 cm base; 22–26 °C, pH 5–7, hardness 1–8 dGH.","Habitat not confirmed; other Eirmotus species inhabit shady slow forest streams, swamps or peat swamps.","Shoaling species; group at least 8–10. Peaceful, shy and easily outcompeted by larger/boisterous fish.","Sensitive to acclimation and water fluctuations; mature aquarium, small regular water changes, soft substrate, leaf litter and subdued light.","Do not confuse with E. insignis; both are sold under the false eight-banded barb name."],"reviewedOn":"2026-12-19"},
{"id":"epalzeorhynchos-kalopterum","commonName":"Flying fox","scientificName":"Epalzeorhynchos kalopterum (supplier label: Epalzeorhynchos kalopterus)","category":"Fish","subcategory":"Other freshwater fish","summary":"Flying fox, a freshwater Southeast Asian cyprinid from the Malay Peninsula, Borneo, Java and Sumatra. It grazes substrates in streams and rivers and moves into seasonally flooded forests during the wet season.","caution":"Can reach about 16 cm total length. A 120 × 45 cm footprint is a cited minimum; adults become territorial and are best kept singly in most home aquaria. It is often confused with Crossocheilus species sold as Siamese algae eaters; the flying fox has characteristic red, black and white-edged fins. Avoid similar-looking bottom-dwellers such as Garra, Crossocheilus and other Epalzeorhynchos.","sourceUrl":"https://www.seriouslyfish.com/species/epalzeorhynchos-kalopterum","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.org/summary/10832"],"researchNotes":["Freshwater; lower Malay/Thai peninsula, Borneo, Java and Sumatra.","FishBase maximum 16 cm total length; aquarium base 120 × 45 cm cited by Seriously Fish.","Stream and river grazer; seasonal movement into floodplains/forested areas; needs clean, oxygenated water and moderate flow.","Omnivorous: worms, crustaceans, insects and plant matter; vegetable foods and biofilm grazing are useful.","Adults are territorial and usually best kept singly; may attack Crossocheilus, Garra, Gyrinocheilus and similar-looking bottom fish.","Global IUCN status Least Concern, assessed 31 January 2019."],"reviewedOn":"2026-12-19"},
{"id":"crossocheilus-oblongus","commonName":"Siamese algae eater (trade identity requires care)","scientificName":"Crossocheilus oblongus (supplier label: Epalzeorhynchus siamensis)","category":"Fish","subcategory":"Other freshwater fish","summary":"Siamese algae eater trade entry mapped provisionally to Crossocheilus oblongus, the accepted name associated with the historical Epalzeorhynchos siamensis combination. However, the aquarium trade uses 'Siamese algae eater' for several similar Crossocheilus species, and exact identification is often uncertain.","caution":"Do not treat the supplier's Epalzeorhynchus siamensis label as a definitive species ID. Specialist sources note that Crossocheilus oblongus may not be the common fish sold as the Siamese algae eater; C. atrilimes, C. langei and other lookalikes occur in the trade. Require clear lateral-line, mouth/lip and body-marking evidence before confirming the species or importing a species-specific care profile.","sourceUrl":"https://www.seriouslyfish.com/species/crossocheilus-langei","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=1093595","https://www.seriouslyfish.com/species/crossocheilus-atrilimes/","https://www.seriouslyfish.com/species/crossocheilus-langei"],"researchNotes":["Freshwater; Southeast Asian Crossocheilus species occur across Indochina and the Sunda Islands; exact trade specimen locality unknown.","Epalzeorhynchos siamensis and Crossocheilus langei are treated as synonyms of Crossocheilus oblongus in the cited specialist account, but the aquarium trade label is frequently misapplied.","Crossocheilus species can be distinguished by lip structure, rostral lobes, dorsal-fin rays and body pattern; use photographs and diagnostic characters.","Do not assume all 'SAE' fish are algae specialists or have identical temperament and size.","Keep provisional identity unresolved pending specimen/photo confirmation."],"reviewedOn":"2026-12-19"},
{"id":"epalzeorhynchos-frenatum","commonName":"Red-finned sharkminnow (rainbow shark)","scientificName":"Epalzeorhynchos frenatum (supplier label: Epalzeorhynchus frenatus)","aliases":["GloFish shark","fluorescent rainbow shark"],"category":"Fish","subcategory":"Other freshwater fish","summary":"Rainbow shark (red-finned sharkminnow), a freshwater cyprinid from the Mekong and Chao Phraya basins. It inhabits flowing streams and rivers, grazing on biofilm and organic material over sandy or rocky substrates.","caution":"Can reach about 15 cm standard length and needs a base around 120 × 45 cm for one adult. It becomes territorial with age and may attack similar-looking fish and other bottom-dwellers. Keep singly in most aquaria; do not confuse with flying fox or Crossocheilus algae eaters. A secure cover and clean, oxygenated water are important.","sourceUrl":"https://www.seriouslyfish.com/species/epalzeorhynchos-frenatum/","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=28991","https://www.seriouslyfish.com/species/epalzeorhynchos-frenatum/"],"researchNotes":["Freshwater; Mekong and Chao Phraya basins, Southeast Asia.","Maximum about 150 mm standard length; base around 120 × 45 cm for a single adult.","Flowing stream/river habitats with sandy or rocky substrates; provide current, oxygenation, cover and biofilm grazing surfaces.","Territorial as adults; generally best kept singly. Larger quarters needed for groups.","Supplier name Epalzeorhynchus frenatus is a spelling/combination error; accepted name Epalzeorhynchos frenatum.","A fluorescent orange genetically modified ornamental line is documented for this species; retain it as a colour variant of E. frenatum, not a separate species.","South African GMO import/handling authorisation must be checked for any imported genetically modified ornamental stock; local retail availability alone does not establish legal authorisation.","Avoid confusing with E. kalopterum (flying fox) and Crossocheilus spp. (Siamese algae eater)."],"reviewedOn":"2026-12-19"},
{"id":"epiplatys-annulatus","commonName":"Clown killifish","scientificName":"Epiplatys annulatus","category":"Fish","subcategory":"Killifish","summary":"Clown killifish, a tiny West African surface-dwelling killifish from coastal lowland waters in Guinea, Sierra Leone and Liberia. It favours quiet, shallow, vegetated pools, marshes and slow streams, often with floating plants.","caution":"Reaches about 3.5 cm standard length and is a surface jumper; use a tightly fitting lid and floating cover. It is sensitive to unstable or immature water and should not be introduced to a newly set-up aquarium. Keep with tiny, peaceful species and provide suitably small live/frozen foods. Sex ratios and breeding behaviour should be managed carefully in small tanks.","sourceUrl":"https://www.seriouslyfish.com/species/epiplatys-annulatus","batch":12,"status":"Research candidate — not verified for stocking advice","references":["https://www.iucnredlist.org/species/182796/134754514","https://www.seriouslyfish.com/species/epiplatys-annulatus"],"researchNotes":["Freshwater; coastal West Africa, including Guinea, Sierra Leone and Liberia; some sources report slight brackish occurrence.","Maximum about 35 mm standard length; base 45 × 30 cm; 20–26 °C, pH 4–7, hardness 1–8 dGH.","Surface-oriented; floating plants, dim light and tight lid are important; can jump through small gaps.","Sensitive to fluctuating/deteriorating water; use mature stable aquarium and gentle filtration.","Small live/frozen foods and suitably tiny prepared foods; avoid larger/boisterous tankmates.","IUCN status Least Concern, assessed 2020."],"reviewedOn":"2026-12-19"},
{"id":"etroplus-suratensis","commonName":"Green chromide (Pearlspot)","scientificName":"Etroplus suratensis","category":"Fish","subcategory":"Cichlids", "waterTypes":["Freshwater"],"summary":"Green chromide or pearlspot, a large South Asian freshwater cichlid that is brackish-compatible. It is euryhaline and occurs mainly in estuaries, coastal lagoons and lower river reaches, but also inhabits freshwater; it can tolerate marine conditions briefly.","caution":"Can reach about 35 cm standard length and is gregarious; only very large home aquaria or public installations are suitable for long-term care. A 180 × 60 cm footprint is cited in specialist sources. Keep in fresh or brackish water but avoid acidic conditions; it requires spotless water and substantial routine changes. It is not a small community cichlid.","sourceUrl":"https://www.seriouslyfish.com/species/etroplus-suratensis/","batch":13,"status":"Research candidate — not verified for stocking advice","references":["https://www.practicalfishkeeping.co.uk/features/meet-two-of-the-hobbys-most-unusual-cichlids/","https://www.seriouslyfish.com/species/etroplus-suratensis/"],"researchNotes":["Water types: freshwater and brackish; can tolerate brief marine conditions. Native to peninsular India and Sri Lanka.","Maximum about 35 cm standard length; 20–30 °C, pH 7–8.5, hardness 10–20 dGH; 180 × 60 cm footprint cited for long-term care.","Mostly estuaries, coastal lagoons and lower river reaches; also freshwater lakes, some of which may be introduced populations.","Gregarious; best maintained in a sizeable group. Large adult size makes small tankmates unsuitable.","Omnivorous with substantial plant/algae component; avoid acidic water and maintain very clean water with routine 25–50% weekly changes.","Parental care and social behaviour need careful planning; do not confuse with smaller Pseudetroplus maculatus."],"reviewedOn":"2026-12-19"},
{"id":"garra-flavatra","commonName":"Panda garra","scientificName":"Garra flavatra","category":"Fish","subcategory":"Other freshwater fish","summary":"Panda garra, a stream-dwelling freshwater cyprinid endemic to the Rakhine Yoma/Arakan mountain range in western Myanmar. It grazes biofilm from rocks in clear, oxygenated streams with gravel, pebbles and seasonal changes in flow.","caution":"Can reach about 9 cm standard length and needs a mature, stable, high-oxygen aquarium with strong current (filter turnover around 8–12 times per hour plus powerhead may be needed). It climbs glass and jumps, so a tight lid is essential. Keep a small group of 3–4 or more; it is not an algae-cleaning substitute and needs varied meaty and vegetable foods.","sourceUrl":"https://www.seriouslyfish.com/species/garra-flavatra","batch":13,"status":"Research candidate — not verified for stocking advice","references":["https://www.seriouslyfish.com/species/garra-flavatra"],"researchNotes":["Freshwater; endemic to Rakhine Yoma/Arakan mountains, western Myanmar.","Maximum about 90 mm standard length; base 90 × 30 cm; 22–27 °C, pH 6.5–7.5, hardness 2–12 dGH.","Current-loving stream species; clear, well-oxygenated water, rocks, pebbles, sand and biofilm surfaces. Strong turnover (8–12x/hour) recommended.","Gregarious in loose aggregations; group of 3–4 or more helps reduce aggression toward similar-shaped tankmates.","Biofilm grazer but not strictly herbivorous; offer meaty frozen/live foods and quality sinking foods with vegetable matter.","Sensitive to immature tanks; can climb glass and jump, so secure lid essential. Commercial captive breeding has occurred in Myanmar since 2008."],"reviewedOn":"2026-12-19"},
{"id":"garra-rufa","commonName":"Red garra (Doctor fish)","scientificName":"Garra rufa","category":"Fish","subcategory":"Other freshwater fish","summary":"Red garra (doctor fish), a freshwater cyprinid widespread in the eastern Mediterranean and Middle East, including Turkey, Syria, Jordan, Israel, Iraq and Iran. It inhabits clear, oxygen-rich streams and river headwaters where biofilm grows on submerged surfaces.","caution":"Can reach about 12 cm standard length and needs a large, mature aquarium with strong current, high oxygen and clean water; a 120 × 45 cm base and turnover above 10 times per hour are cited. It can climb glass and needs a secure lid. Fish-spa use is not evidence of medical benefit; do not present it as a treatment for skin conditions. Keep welfare and disease-transmission risks separate from aquarium care.","sourceUrl":"https://www.seriouslyfish.com/species/garra-rufa","batch":13,"status":"Research candidate — not verified for stocking advice","references":["https://www.fishbase.org/summary/26483","https://www.seriouslyfish.com/species/garra-rufa"],"researchNotes":["Freshwater; eastern Mediterranean and Middle East, including Tigris-Euphrates and adjacent Iranian drainages.","Maximum about 120 mm standard length; 120 × 45 cm base cited; requires clean, highly oxygenated water and turnover >10x/hour.","Habitat includes fast-flowing headwaters and tributaries, some lowland channels and reservoirs; biofilm-rich surfaces are important.","Grazes biofilm but should receive a varied diet; use rocks, sand and fine gravel with high flow.","Can climb glass; tight-fitting lid required. Stable, mature tank only.","Doctor-fish spa use is a separate human-health/welfare issue; do not imply clinical benefit or encourage unregulated animal contact."],"reviewedOn":"2026-12-19"},
{"id":"gasteropelecus-sternicla","commonName":"Common hatchetfish","scientificName":"Gasteropelecus sternicla","category":"Fish","subcategory":"Hatchetfish","summary":"Common hatchetfish, a small freshwater surface-dwelling characin from northern South America, with a broad but somewhat uncertain distribution across Amazon, Orinoco and Guiana drainages. It inhabits slow forest streams, tributaries and swamps with abundant surface vegetation.","caution":"Reaches about 4 cm standard length but needs a long surface area; Seriously Fish recommends at least 120 × 30 cm. It is an exceptionally powerful jumper and can clear several metres, so a tightly fitting lid is essential. Keep a social group and provide floating plants and calm surface areas. Avoid boisterous tankmates and sudden disturbance.","sourceUrl":"https://www.seriouslyfish.com/species/gasteropelecus-sternicla","batch":13,"status":"Research candidate — not verified for stocking advice","references":["https://www.seriouslyfish.com/species/gasteropelecus-sternicla"],"researchNotes":["Freshwater; distribution uncertain but recorded from Amazon basin in Peru/Brazil, Venezuela, Guyana, French Guiana and Paraguay basin.","Maximum about 40 mm standard length; minimum surface footprint 120 × 30 cm; 20–28 °C, pH 5–7.5.","Surface specialist from slow forest streams, tributaries and swamps with surface vegetation.","Strong jumper capable of clearing several metres; secure tight-fitting cover is mandatory.","Keep in a group; floating plants reduce skittishness and mimic natural cover.","Surface-feeding insectivore; feed small floating/live/frozen foods and suitably sized prepared foods."],"reviewedOn":"2026-12-19"},
{"id":"gastromyzon-ocellatus","commonName":"Ocellated hillstream loach","scientificName":"Gastromyzon ocellatus","category":"Fish","subcategory":"Loaches", "waterTypes":['Freshwater'],"summary":"Ocellated hillstream loach, a small freshwater Gastromyzon endemic to southern Sarawak, Malaysian Borneo. It inhabits fast-flowing, shallow, clear, oxygen-saturated rocky streams and has distinctive cream bars that form eye-like flank spots; the live caudal fin is red.","caution":"FishBase reports 4.53 cm standard length. It is an obligate stream specialist, not a generic low-flow community loach: provide strong current, very high oxygen, mature biofilm-covered rocks and a tight lid (it can climb glass). A 60 × 30 cm base can house a group; Seriously Fish recommends 10–15× turnover per hour. IUCN status Near Threatened (2018).","sourceUrl":"https://www.seriouslyfish.com/species/gastromyzon-ocellatus/", reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"gastromyzon-ornaticauda","commonName":"Ornate-tail hillstream loach","scientificName":"Gastromyzon ornaticauda","category":"Fish","subcategory":"Loaches", "waterTypes":['Freshwater'],"summary":"Ornate-tail hillstream loach, a small freshwater Gastromyzon known only from the Kuamut headstreams in Sabah, Malaysian Borneo. It is adapted to fast-flowing, shallow, oxygen-rich rocky streams and has a distinctive patterned caudal fin.","caution":"FishBase reports up to 7 cm standard length. Species-specific aquarium data are limited, so use genus-level stream husbandry only as a clearly labelled starting point: high oxygen, strong current, mature biofilm on rocks, stable water and a secure lid. Do not claim it is a broadly distributed Borneo species; the known range is extremely restricted. IUCN status Least Concern (2019), with population trend unknown.","sourceUrl":"https://www.fishbase.se/summary/Gastromyzon-ornaticauda.html", reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"geophagus-heckelii","commonName":"Threadfin acara","scientificName":"Acarichthys heckelii","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Threadfin acara, a freshwater South American cichlid from the northern Amazon basin and Essequibo drainage. The supplier label “Geophagus heckelii” is taxonomically incorrect: the accepted species is Acarichthys heckelii. Geophagus thayeri is a synonym of Acarichthys heckelii, but 'Geophagus heckelii' is not a valid accepted combination.","caution":"Reaches about 20 cm standard length and digs extensively. It is sensitive to deteriorating water quality; adults can show extreme aggression toward conspecifics, sometimes killing weaker fish. Seriously Fish recommends 24–30 °C, pH 6–8 and 1–12 dGH. Do not use ordinary Geophagus care assumptions or file it as a true Geophagus species.","sourceUrl":"https://www.seriouslyfish.com/species/acarichthys-heckelii/", reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"geophagus-sveni","commonName":"Sveni eartheater","scientificName":"Geophagus sveni","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Sveni eartheater, a freshwater Geophagus described from the middle Rio Tocantins drainage in Brazil. It has no head markings, five faint vertical bars and a prominent mid-lateral blotch; it can be confused with G. altifrons and other similar eartheaters.","caution":"FishBase reports up to 16.7 cm standard length. It is social and peaceful, best kept in a group with fine sand for natural sifting; an aquarium around 120 × 50 × 50 cm or larger is recommended by specialist husbandry sources. It is a maternal mouthbrooder. Preserve its diagnostic pattern and locality rather than merging with G. altifrons.","sourceUrl":"https://www.fishbase.net.br/Fieldguide/FieldGuideSummary.php?GenusName=Geophagus&SpeciesName=sveni&pda=1&sps=", reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"geophagus-winemilleri","commonName":"Winemiller's eartheater","scientificName":"Geophagus winemilleri","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Winemiller's eartheater, a freshwater cichlid described from Laguna Yocuta in the Rio Siapa system of southern Venezuela, with records from the upper Rio Negro and Casiquiare. It may be restricted to acidic blackwater and is rarely traded; other species are sometimes sold under its name.","caution":"Seriously Fish reports up to 20 cm standard length and recommends at least 180 × 60 cm. Use soft sand so the fish can sift naturally; coarse gravel can damage gill filaments or be ingested. Keep a group of 5–8, with stable, well-filtered water. Identification requires a dark preopercular marking and four ventrally inclined flank bars; verify trade specimens before confirming the species.","sourceUrl":"https://www.seriouslyfish.com/species/geophagus-winemilleri/", reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"giuris-margaritacea","commonName":"Snakehead gudgeon","scientificName":"Giuris margaritacea","category":"Fish","subcategory":"Gobies","summary":"Snakehead gudgeon, a large eleotrid sleeper with an exceptionally broad Indo-Pacific distribution. Adults occur in freshwater rivers, swamps, estuaries and coastal streams; larvae have a pelagic marine phase (amphidromous life cycle).","caution":"Can reach 31.2 cm total length and is a substantial predatory bottom-dweller, not a small goby. It feeds mainly on aquatic insects and nymphs, but also takes small crustaceans and plant material. FishBase records fresh, brackish and marine occurrence, but its biological notes state that adults are found in freshwater while larvae use marine water. Avoid prescribing a single aquarium salinity or mixing it with small fish.","sourceUrl":"https://www.fishbase.org/summary/61527", reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"glossolepis-incisus","commonName":"Red rainbowfish (salmon-red rainbowfish)","scientificName":"Glossolepis incisa","category":"Fish","subcategory":"Rainbowfish","summary":"Red or salmon-red rainbowfish, endemic to Lake Sentani in West Papua, Indonesia. It congregates around vegetated lake margins and submerged branches; mature males develop intense salmon-red colour while females remain olive-yellow.","caution":"Eschmeyer's Catalog of Fishes (updated 2026) and WoRMS accept Glossolepis incisa, while FishBase retains the original masculine combination G. incisus; use G. incisa as the current accepted combination and retain G. incisus as a search synonym. Males can reach 15 cm and females 10–12 cm. Global IUCN status Endangered (2019); favour traceable captive-bred stock and do not recommend wild collection.","sourceUrl":"https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=14034", reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"guianacara-dacrya","commonName":"Dacrya acara","scientificName":"Guianacara dacrya","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Dacrya acara, a freshwater Guianan cichlid described from tributaries of the Essequibo River and Rio Branco drainage in Guyana and northern Brazil. It inhabits clear-water streams with moderate current and seasonally flooded lagoons, usually over sand near large rocks.","caution":"Can reach about 12 cm standard length. Diagnostic markings are subtle: an infraorbital stripe fades across the cheek in adults and the midlateral bar is thin. It is a benthopelagic cichlid from well-oxygenated, low-conductivity waters; avoid assuming the same chemistry as all Guianacara. Global IUCN status Least Concern (2020).","sourceUrl":"https://www.fishbase.net.br/Fieldguide/FieldGuideSummary.php?GenusName=Guianacara&SpeciesName=dacrya&pda=1&sps=", references: ["https://www.cichlidae.com/reference.php?id=3221","https://www.fishbase.net.br/Fieldguide/FieldGuideSummary.php?GenusName=Guianacara&SpeciesName=dacrya&pda=1&sps="], researchNotes: ["Freshwater; Guyana and northern Brazil, Essequibo, Takutu and Ireng/Rio Branco drainage.","Maximum 11.98 cm standard length; IUCN Least Concern, assessed 18 November 2020.","Clear-water streams with moderate current; seasonally flooded lagoons in Rupununi savannas; sandy substrate with large rocks and leaf litter.","Collected water: 24.8–28.5 °C, dissolved oxygen 5.3–6.56 mg/L, conductivity 27.1–34.5 µS.","Distinctive infraorbital stripe fades across cheek in adults; thin midlateral bar and white dorsal-fin spots help distinguish from congeners.","Preserve locality; do not confuse with G. owroewefi or G. sphenozona."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"guianacara-owroewefi","commonName":"Owroewefi acara","scientificName":"Guianacara owroewefi","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Owroewefi acara, a freshwater Guianan cichlid from the Marowijne, Saramacca and Coppename basins in Suriname and the Marowijne basin in French Guiana. It inhabits river zones near cascades as well as quiet, shallow, sunny waters.","caution":"FishBase reports up to 10.7 cm standard length. It feeds on small invertebrates and spawns in rock crevices; males defend the nest and parental care can continue for 1–3 months. Keep a suitable pair/group with rocky structure and hiding places. Global IUCN status Least Concern (2020).","sourceUrl":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Guianacara&SpeciesName=owroewefi&pda=1&sps=", references: ["https://www.fishbase.org/summary/47058","https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=60223"], researchNotes: ["Freshwater; Marowijne, Suriname, Saramacca and Coppename basins, plus Marowijne in French Guiana.","Maximum 10.7 cm standard length; IUCN Least Concern, assessed 28 December 2020.","River habitats around cascades and quiet, shallow sunny water; small invertebrate feeder.","Spawning in rock crevices; male defends nest; parental food supply/protection reported for 1–3 months.","Keep locality and species identity distinct from G. dacrya, G. sphenozona and G. oelemariensis."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"guianacara-sphenozona","commonName":"Sphenozona acara","scientificName":"Guianacara sphenozona","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Sphenozona acara, a freshwater Guianan cichlid from the Sipaliwini and middle Corantijn drainages in Suriname, with possible occurrence in the Essequibo basin of Guyana. It is one of several closely related Guianacara species with overlapping regional distributions.","caution":"FishBase reports up to 8.5 cm standard length. The species is distinct from G. dacrya and G. owroewefi; identification relies on detailed head markings, midlateral spot/bar position and dorsal-fin characters. Species-specific aquarium care data are limited, so use general Guianacara husbandry only as provisional guidance. Global IUCN status Least Concern (2020).","sourceUrl":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=740&genusname=Guianacara&speciesname=sphenozona", references: ["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=740&genusname=Guianacara&speciesname=sphenozona","https://www.fishbase.se/identification/SpeciesList.php?genus=Guianacara"], researchNotes: ["Freshwater; Sipaliwini and middle Corantijn drainages, Suriname; possible Essequibo occurrence in Guyana.","Maximum 8.5 cm standard length; IUCN Least Concern, assessed 28 December 2020.","Guianacara identification requires diagnostic characters; sphenozona differs from G. dacrya and G. owroewefi in infraorbital stripe and midlateral marking.","Species-specific temperature, pH, diet and captive breeding data were not recovered in this pass.","Keep as a valid distinct species; avoid merging with G. dacrya or G. owroewefi."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"gymnocorymbus-ternetzi","commonName":"Black skirt tetra","scientificName":"Gymnocorymbus ternetzi","aliases":["GloFish tetra","fluorescent tetra","GloFish long-fin tetra","long-fin fluorescent tetra"],"category":"Fish","subcategory":"Tetras","summary":"Black skirt tetra (black widow tetra), a freshwater characin from the Paraguay and Guaporé river basins in South America. It is a hardy, captive-bred shoaling fish; long-finned and pale/golden varieties are ornamental forms of the same species.","caution":"Reaches about 6 cm standard length. Fin-nipping can occur when kept in undersized groups; Seriously Fish recommends at least 12 to contain squabbling within the shoal. Use 20–26 °C, pH 6–7 and 5–20 dGH. Avoid artificially dyed specimens, which are subjected to stressful procedures and may have reduced welfare.","sourceUrl":"https://www.seriouslyfish.com/species/gymnocorymbus-ternetzi", references: ["https://www.seriouslyfish.com/species/gymnocorymbus-ternetzi"], researchNotes: ["Freshwater; Paraguay and Guaporé river basins, South America.","Maximum around 6 cm standard length; 20–26 °C, pH 6–7, hardness 5–20 dGH.","Peaceful, lively shoaler; group of at least 12 reduces fin-nipping and keeps squabbling within the group.","Omnivorous; flakes/granules plus Daphnia, bloodworm and other small live/frozen foods.","Egg scatterer; adults eat eggs, so remove after spawning; eggs hatch in 18–36 hours.","Long-finned, golden/leucistic and artificially dyed forms occur; avoid dyed fish.","GloFish fluorescent lines are genetically modified colour forms of this same species, not separate species. Record regular-fin and long-fin forms as variants; documented colours include green, orange, pink, red, purple and blue.","GloFish tetra and long-fin tetra are the same species; long-fin differs in fin length, not species identity."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"gymnogeophagus-caaguazuensis","commonName":"Caaguazú eartheater","scientificName":"Gymnogeophagus caaguazuensis","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Caaguazú eartheater, a small freshwater cichlid known only from Paraguay, described from the lower Rio Paraguay drainage in Caaguazú province. It inhabits small rivulets with bare sandy bottoms among rocks; seasonal flow may be strong in the rainy season and pools nearly stagnant in the dry season.","caution":"Maximum about 8.63 cm standard length, one of the smallest Gymnogeophagus. It is Endangered globally (2020) and has a very restricted range; do not recommend wild collection. It is a larvophile maternal mouthbrooder: eggs are laid on stones and guarded until hatching, then the female incubates larvae in her mouth. Water at the type locality was 24.2 °C and pH 7.9 in February; do not impose generic tropical cichlid parameters.","sourceUrl":"https://www.fishbase.org/summary/64523", references: ["https://www.fishbase.org/summary/64523","https://www.aquariumglaser.de/en/25-perchlike-fishes/gymnogeophagus-caaguazuensis-4/"], researchNotes: ["Freshwater; Paraguay only, lower Rio Paraguay drainage in Caaguazú province.","Maximum 8.63 cm standard length; global IUCN Endangered, assessed 16 December 2020.","Bare sandy bottoms among rocks in small rivulets; strong current in rainy season, stagnant pools/ponds in dry season.","Type-locality February water: 24.2 °C, pH 7.9, conductivity 240 µS.","Larvophile maternal mouthbrooder: eggs deposited/guarded on stones until hatch, then female incubates larvae in mouth.","Conservation-sensitive, highly restricted range; captive-bred provenance only."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"gymnothorax-polyuranodon","commonName":"Freshwater moray","scientificName":"Gymnothorax polyuranodon","category":"Fish","subcategory":"Moray eels","summary":"Freshwater moray, a large Indo-West Pacific eel found in freshwater streams, estuaries and marine habitats, often in lower stream reaches within 20–30 km of the coast. Field studies show adults and juveniles occupy freshwater and mildly brackish habitats year-round; one elver record was from marine salinity.","caution":"Can reach at least 90 cm. It is a nocturnal predator of fish and invertebrates, not a typical aquarium eel. Its life cycle and reproduction remain poorly understood, and aquarium husbandry evidence is sparse. Requires a very large, escape-proof, specialised system with robust filtration and appropriately sized meaty foods; it will eat tankmates. Do not recommend it for ordinary home aquaria.","sourceUrl":"https://australian.museum/learn/animals/fishes/freshwater-moray-gymnothorax-polyuranodon-bleeker-1853/", references: ["https://pubmed.ncbi.nlm.nih.gov/21722111/","https://australian.museum/learn/animals/fishes/freshwater-moray-gymnothorax-polyuranodon-bleeker-1853/","https://fishesofaustralia.net.au/Home/species/3814"], researchNotes: ["Water types: freshwater and mildly brackish adult habitats; elver record from marine salinity. Do not assume a full marine phase for adults.","At least 90 cm total length; some documented aquarium individuals 65–73.5 cm TL.","2011 field study analysed 36 records: 81% from freshwater streams; adults inhabit freshwater year-round; elver record from estuary at salinity 33.4.","Nocturnal predator eating fish, crabs, shrimp and other invertebrates.","Lower reaches of freshwater streams and estuaries; in Australia limited to northern Queensland streams; wider range Indo-West Pacific.","Large escape-prone eel; specialist, very large aquarium only; species-specific captive care/reproduction remains poorly documented."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"gyrinocheilus-aymonieri","commonName":"Chinese algae eater (sucking loach)","scientificName":"Gyrinocheilus aymonieri","category":"Fish","subcategory":"Other freshwater fish","summary":"Sucking loach, widely sold as Chinese or Indian algae eater, but native to Cambodia, Thailand, Laos and Vietnam—not China or India. It inhabits flowing streams and tributaries with boulders, gravel, sand and submerged wood, grazing on biofilm.","caution":"Can reach 28 cm standard length and live more than 15 years; Seriously Fish recommends a base around 150 × 45 cm. Adults become territorial and may attach to other fish to rasp their protective slime coat, causing wounds and stress. It is not a suitable general community 'cleaner' fish; keep singly in most home aquaria and plan for adult size.","sourceUrl":"https://www.seriouslyfish.com/species/gyrinocheilus-aymonieri", references: ["https://www.seriouslyfish.com/species/gyrinocheilus-aymonieri","https://www.fishkeeping.co.uk/modules/caresheets/caresheet.php?caresheetID=126"], researchNotes: ["Freshwater; Mae Klong, Chao Phraya, Mekong and Dong Nai basins in Thailand, Laos, Cambodia and Vietnam.","Maximum 280 mm standard length; base 150 × 45 cm; 22–26 °C, pH 6–8, hardness 2–20 dGH.","Stream grazer on biofilm over rocks, gravel, sand and submerged wood.","Long-lived (>15 years); adults territorial and largely unsuitable for general community tanks.","May attach to other fish and rasp their slime coat, causing injury; especially risky for slow, flat-bodied or bottom-dwelling tankmates.","Trade names Chinese/Indian algae eater are geographic misnomers; not native to China or India."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"haludaria-fasciata","commonName":"Melon barb","scientificName":"Haludaria fasciata (supplier historical labels include Puntius fasciatus)","category":"Fish","subcategory":"Barbs","summary":"Melon barb, a small freshwater cyprinid endemic to the Western Ghats of southern India, from Goa and Karnataka through Kerala to Tamil Nadu. It occurs in hill streams, rivers, irrigation canals, ponds and lakes, preferring shallow, quieter zones with submerged vegetation or leaf litter.","caution":"Reaches about 7 cm standard length. Keep a group of at least 8–10 in a base around 90 × 30 cm; it is peaceful but a vigorous feeder and may outcompete timid fish. Colour and bar patterns vary geographically, and the taxonomic status of some populations remains unresolved; do not mix locality forms casually. Accepted name Haludaria fasciata; historical supplier labels include Puntius fasciatus.","sourceUrl":"https://www.seriouslyfish.com/species/haludaria-fasciata", references: ["https://www.seriouslyfish.com/species/haludaria-fasciata","https://www.aquariumglaser.de/en/fisharchive/haludaria-fasciata-formerly-barbus-fasciatus-b-melanampyx/"], researchNotes: ["Freshwater; endemic Western Ghats, India: Goa, Karnataka, Kerala and Tamil Nadu.","Maximum 70 mm standard length; base 90 × 30 cm; 22–26 °C, pH 6–7.5, hardness 2–10 dGH.","Shallow quiet zones in streams, rivers, ponds, lakes and canals; vegetation/leaf litter cover.","Peaceful schooling fish; group 8–10; vigorous feeder may outcompete timid tankmates.","Colour/bar pattern varies by locality; genetic differences likely and hybridisation may already have occurred in trade.","Historical combinations include Barbus/Puntius fasciatus; accepted name Haludaria fasciata."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{
  id: 'rineloricaria-eigenmanni',
  commonName: "Common whiptail catfish",
  scientificName: 'Rineloricaria eigenmanni',
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Rineloricaria_eigenmanni.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Rineloricaria_eigenmanni.jpg",
  imageCredit: "Ckf6412",
  imageLicense: "CC BY-SA 4.0",
  imageStatus: "needs_review",
  imageReviewedAt: "2026-12-21",
  imageNotes: "Exact-taxon Commons file page caption and description identify Rineloricaria eigenmanni; uploader Ckf6412 and CC BY-SA 4.0 confirmed.",
  waterTypeReviewBatch: 55,

  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'rineloricaria-fallax',
  commonName: 'Whiptail catfish',
  scientificName: 'Rineloricaria fallax',
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  imageUrl: "",
  imageSourceUrl: "",
  imageCredit: "Not assigned",
  imageLicense: "Not assigned — reuse licence not verified",
  imageStatus: 'no_match_found',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Only specialist database images and historical plates with unclear reuse rights were found. Keep image unassigned until original source and licence can be verified.",
  waterTypeReviewBatch: 55,

  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'rineloricaria-lanceolata',
  commonName: 'Lanceolate whiptail catfish',
  scientificName: 'Rineloricaria lanceolata',
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Rineloricaria_lanceolata_01.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Rineloricaria_lanceolata_01.jpg",
  imageCredit: "5snake5",
  imageLicense: "CC0 1.0",
  imageStatus: 'cleared',
  imageReviewedAt: '2026-12-20',
  imageNotes: "Commons file identifies Rineloricaria lanceolata in an aquarium; creator's CC0 1.0 dedication verified.",
  waterTypeReviewBatch: 55,

  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'rineloricaria-morrowi',
  commonName: "Morrow's whiptail catfish",
  scientificName: 'Rineloricaria morrowi',
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  waterTypeReviewBatch: 55,

  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'rineloricaria-parva',
  commonName: 'Dwarf whiptail catfish',
  scientificName: 'Rineloricaria parva',
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Rineloricaria_parva.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Rineloricaria_parva.jpg",
  imageCredit: "W.S. Serra (Sebastián Serra)",
  imageLicense: "CC BY 4.0",
  imageStatus: 'needs_review',
  imageReviewedAt: '2026-12-21',
  imageNotes: "Commons file page identifies a Rineloricaria parva specimen from the Río Uruguay, Uruguay; author W.S. Serra and CC BY 4.0 are recorded. Final aquarium-form visual suitability review remains pending., creator and licence still require review.",
  waterTypeReviewBatch: 55,

  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'rineloricaria-sp-l010a',
  commonName: "Red lizard whiptail (L010a)",
  scientificName: 'Rineloricaria sp. L010A',
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  waterTypeReviewBatch: 55,

  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'farlowella-spp',
  commonName: "Twig catfish (Farlowella group)",
  scientificName: 'Farlowella spp.',
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  waterTypeReviewBatch: 56,

  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'sturisoma-aureum',
  commonName: "Golden royal whiptail",
  scientificName: "Sturisomatichthys aureus",
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Sturisoma_aureum_Richard_Bartz.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Sturisoma_aureum_Richard_Bartz.jpg",
  imageCredit: "Richard Bartz (Makro Freak)",
  imageLicense: "CC BY-SA 2.5",
  imageStatus: 'needs_review',
  imageReviewedAt: '2026-12-21',
  imageNotes: "Commons caption identifies Sturisomatichthys aureus, synonym Sturisoma aureum. Attached by accepted-name/synonym match; preserve CC BY-SA 2.5 attribution.",
  waterTypeReviewBatch: 55,

  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'sturisoma-barbatum',
  commonName: 'Royal whiptail catfish',
  scientificName: 'Sturisoma barbatum',
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Sturisoma_barbatum.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Sturisoma_barbatum.jpg",
  imageCredit: "Federico Muñoz",
  imageLicense: "CC0 1.0",
  imageStatus: "needs_review",
  imageReviewedAt: "2026-12-21",
  imageNotes: "Exact-taxon Commons file page identifies Sturisoma barbatum; iNaturalist observation source and CC0 1.0 dedication confirmed.",
  waterTypeReviewBatch: 55,

  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'sturisoma-panamense',
  commonName: "Royal twig catfish",
  scientificName: "Sturisomatichthys panamensis",
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Sturisoma_panamense.jpg?width=900",
  imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Sturisoma_panamense.jpg",
  imageCredit: "OpenCage",
  imageLicense: "CC BY-SA 2.5",
  imageStatus: 'needs_review',
  imageReviewedAt: '2026-12-21',
  imageNotes: "Commons file identifies Sturisoma panamense, synonym/current combination Sturisomatichthys panamensis. Creator/source and CC BY-SA 2.5 recorded; final visual suitability review pending.",
  waterTypeReviewBatch: 55,

  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'pseudohemiodon-apithanos',
  commonName: "Chameleon whiptail catfish",
  scientificName: 'Pseudohemiodon apithanos',
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  waterTypeReviewBatch: 55,

  status: 'Research candidate — not verified for stocking advice'},
{
  id: 'lamontichthys-filamentosus',
  commonName: 'Filamented whiptail catfish',
  scientificName: 'Lamontichthys filamentosus',
  category: 'Fish',
  subcategory: 'Whiptails & twig catfish',
  waterTypes: ['Freshwater'],
  waterTypeReviewBatch: 55,

  status: 'Research candidate — not verified for stocking advice'},
{ id: 'za-marine-strombus-mutabilis', commonName: 'Variable stromb', scientificName: 'Strombus mutabilis', aliases: ['Strombus mutabilis', 'Mutable conch', 'Maculastrombus mutabilis'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Strombus+mutabilis'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'A 2015 South African marine-aquarium forum thread identifies this as a likely local Strombus; the identification and accepted genus require current taxonomic checking.', caution: 'Historical hobbyist observation only. Verify accepted name, local range, adult size, diet, collection rules and aquarium survival before any care or reef-safety claim.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Strombus_mutabilis_%289274040516%29.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Strombus_mutabilis_(9274040516).jpg", imageCredit: "Harry Rose (Macleay Grass Man)", imageLicense: "CC BY 2.0", imageNotes: "Commons file identifies Strombus mutabilis; accepted name reconciliation and final visual suitability review remain pending.", batch: 14, references: ['https://www.vliz.be/imisdocs/publications/391449.pdf#page=494', 'https://www.sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Strombus&SpeciesName=mutabilis&pda=&sps=', 'https://www.gbif.org/taxon/KZ9TF', 'https://www.ciesm.org/atlas/Strombusmutabilis.html'], researchNotes: ['FAO guide reports a maximum shell length around 4 cm and a widespread Indo-West Pacific range extending from East Africa, including Madagascar and the Red Sea, to Polynesia.', 'Reported from sandy and rubble bottoms around coral and rocky reefs, from intertidal areas to about 20 m; SeaLifeBase describes it as marine and benthic.', 'Strombidae are described as mainly herbivorous, browsing delicate algae or ingesting sand and detritus; CIESM notes planktotrophic larvae for this species.', 'GBIF Catalogue of Life currently accepts Maculastrombus mutabilis; Strombus mutabilis is retained here as the historical/source label pending a separate canonical-name reconciliation.', 'The South African hobby forum is only the discovery lead; the wider range and ecology sources do not prove that the exact forum specimen was correctly identified or is suitable for home aquaria.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-diloma-sinensis', commonName: 'Rosy-base top shell', scientificName: 'Diloma sinensis', aliases: ['Diloma sinensis', 'Oxystele sinensis', 'Trochus sinensis'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'Listed in a South African intertidal-snail hobby discussion as a possible grazing gastropod.', caution: 'Historical hobbyist listing only. Confirm identification, habitat, diet, temperature range and whether it survives long-term in tropical aquaria.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14, references: ['https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=336182', 'https://www.biotaxa.org/Zootaxa/article/download/zootaxa.4049.1.1/53929#page=59', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['NCBI Taxonomy treats Oxystele sinensis as the current name and lists Diloma sinensis as a homotypic synonym; retain the original candidate ID and source label for reconciliation.', 'The South African vetigastropod catalogue records the species from the Mbashe River area of the Transkei to the west coast of the Cape Peninsula, in the intertidal zone.', 'The retrieved species-level sources establish marine/intertidal occurrence and taxonomy, but do not provide enough evidence here for a detailed diet, breeding schedule or aquarium-care recommendation.', 'The forum entry remains a discovery record only; local identification of an individual specimen has not been independently verified.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-monodonta-australis', commonName: 'Forum-listed Monodonta australis', scientificName: 'Monodonta australis', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'Listed in a South African marine-snail discussion among potential algae-grazing species.', caution: 'Historical hobbyist listing only. Verify current taxonomy, local distribution, feeding ecology and aquarium suitability independently.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14, references: ['https://mpaforum.org.za/wp-content/uploads/2016/08/Hluleka-MPA-Lesiak-1987.pdf#page=1', 'https://marinebiodiversity.org.bd/species/monodonta-australis/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['A South African field study identifies Monodonta australis as a conspicuous intertidal grazer on the Transkei coast, restricted in that study to the upper littoral zone.', 'The 1982–1983 study examined specimens 13–30 mm long and found approximately equal numbers of males and females; sexes are separate.', 'In the Transkei study, spawning occurred from February to June, with gonadal development increasing as sea temperatures rose and a short inactive winter period.', 'These are observations from one South African population and period; they should not be treated as a universal captive-breeding calendar or aquarium-care guide.', 'The Bangladesh biodiversity portal also lists the species as marine and gives the common name Top shell; the South African forum remains only the original discovery lead.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-turbo-coronatus', commonName: 'Crowned moon turban', scientificName: 'Turbo coronatus', aliases: ['Turbo coronatus', 'Lunella coronata', 'Crowned turban snail'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Turbo+coronatus'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'Listed in a South African marine-snail discussion as a possible grazing snail.', caution: 'Historical hobbyist listing only. Confirm identification, adult size, temperature needs, diet and whether the species is appropriate for reef systems.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14, references: ['https://invasions.si.edu/nemesis/species_summary/-188', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Turbo+coronatus', 'https://www.reefcleaners.org/crown-turban-snail?Itemid=286', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['The NEMESIS species account treats Turbo coronatus as an herbivorous marine gastropod and lists Lunella coronata among its synonyms; WoRMS/MolluscaBase name reconciliation should be checked before canonical renaming.', 'Reported habitat is rocky and gravelly intertidal shore; feeding is on attached algae and plant detritus.', 'NEMESIS reports separate sexes, external fertilisation, gelatinous egg masses and planktotrophic larvae.', 'The NEMESIS database lists polyhaline and euhaline salinity zones; these are ecological records, not an aquarium target range.', 'Aquarium retailer descriptions are secondary husbandry sources and do not establish reef safety for every specimen or system.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-stomatella-rosacea', commonName: 'Forum-listed Stomatella rosacea', scientificName: 'Stomatella rosacea', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'Listed in a South African marine-snail discussion among small gastropods of aquarium interest.', caution: 'Do not infer reef safety or algae-control performance from the listing. Verify accepted name, local occurrence and species-specific diet.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14, references: ['https://mczbase.mcz.harvard.edu/name/Stomatella%2Brosacea', 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=1350230', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['Harvard MCZbase, using WoRMS authority data, recognises Stomatella rosacea (Pease, 1868) as a marine gastropod.', 'The retrieved taxonomic record notes that Stomatellidae is treated as a subfamily within WoRMS; retain the species record while taxonomy is checked separately.', 'No reliable species-specific diet, habitat microzone, adult size, breeding or aquarium-survival evidence was established in this review.', 'Do not infer reef safety, algae-control value or captive suitability from the forum listing or from the genus name.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-trochus-nigropunctatus', commonName: 'Forum-listed Trochus nigropunctatus', scientificName: 'Trochus nigropunctatus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'Listed in a South African marine-snail discussion as a potential grazing gastropod.', caution: 'Historical hobbyist listing only. Verify identity, geographic range, feeding behaviour, temperature requirements and aquarium suitability.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Naturalis_Biodiversity_Center_-_RMNH.MOL.143595_-_Trochus_nigropunctatus_Reeve,_1861_-_Trochidae_-_Mollusc_shell.jpeg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Naturalis_Biodiversity_Center_-_RMNH.MOL.143595_-_Trochus_nigropunctatus_Reeve,_1861_-_Trochidae_-_Mollusc_shell.jpeg", imageCredit: "Naturalis Biodiversity Center / Wikimedia Commons", imageLicense: "CC0 1.0", imageNotes: "Naturalis preserved-shell specimen. Commons file page records CC0 1.0 and requests source mention as Naturalis Biodiversity Center/Wikimedia Commons; final visual suitability review remains pending.", batch: 14, references: ['https://www.conchology.be/?family=TROCHIDAE+TROCHINAE&fullspecies=Trochus+nigropunctatus&shellID=11143&t=263', 'https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4089464/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['Hardy\'s Internet Guide to Marine Gastropods records the species from East London, South Africa, north to Mozambique, and gives a shell-size range of 20–80 mm.', 'COPEPEDIA links the taxon to WoRMS Aphia 0216348 and lists it as accepted; the authority year differs between the retrieved databases, so the authorship/date should be reconciled before taxonomy is finalised.', 'The sources reviewed establish a South African/Western Indian Ocean locality record, but do not provide sufficiently specific feeding, reproduction or captive-care data.', 'Do not treat a trade or forum listing as evidence that the species is suitable for a tropical reef aquarium.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-trochus-cariniferus', commonName: 'Forum-listed Trochus cariniferus', scientificName: 'Trochus cariniferus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'Listed in a South African marine-snail discussion as a potential grazing gastropod.', caution: 'Historical hobbyist listing only. Verify accepted taxonomy, habitat, adult size, diet and reef compatibility.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14, references: ['https://www.conchology.be/?family=TROCHIDAE+TROCHINAE&fullspecies=Trochus+cariniferus&shellID=14271&t=263', 'https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4089458/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['Hardy\'s Internet Guide records Trochus cariniferus from Durban, South Africa, through East Africa and the Indian Ocean, with a reported shell size of 10–30 mm.', 'The same guide lists Infundibulum baccatus as a synonym; COPEPEDIA links the species to WoRMS Aphia 0216340 and marks the name accepted.', 'Species-specific diet, reproductive biology, microhabitat and aquarium-survival evidence were not established in the sources reviewed.', 'Retain as a research candidate only; no reef-safety or stocking recommendation is supported.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-diloma-tabularis', commonName: 'Tabular top shell', scientificName: 'Diloma tabularis', aliases: ['Diloma tabularis', 'Oxystele tabularis', 'Trochus (Oxystele) tabularis'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'Listed in a South African marine-snail discussion among possible algae grazers.', caution: 'Historical hobbyist listing only. Verify local distribution, current taxonomy, thermal range and long-term aquarium suitability.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14, references: ['https://www.marinespecies.org/aphia.php?p=taxlist&tName=Diloma', 'https://www.biotaxa.org/Zootaxa/article/download/zootaxa.4049.1.1/53929#page=59', 'https://mpaforum.org.za/wp-content/uploads/2016/08/Hluleka-MPA-Lesiak-1987.pdf#page=1'], researchNotes: ['WoRMS accepts Oxystele tabularis (Krauss, 1848); Diloma tabulare is listed as an earlier combination, so the candidate\'s scientific-name field is retained pending a dedicated taxonomy reconciliation.', 'The South African study describes Oxystele tabularis as abundant throughout the Transkei intertidal zone and as a conspicuous intertidal trochid grazer.', 'The species is dioecious; the study found an approximately even sex ratio and asynchronous intermittent spawning throughout the year, with intensified spawning activity between April and September.', 'The reproductive observations come from one Transkei study period and should not be used as a universal captive-breeding calendar.', 'No aquarium suitability or reef-safety conclusion is established by these field studies.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-nerita-albicilla', commonName: 'Oxpalate nerite', scientificName: 'Nerita albicilla', aliases: ['Nerita albicilla', 'White-mouth nerite'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://conchsoc.org/sites/default/files/MolluscWorld/MolluscWorld_5.pdf#page=10'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'A small Indo-West Pacific intertidal nerite found on rocky shores, platforms, pools and crevices. Aquarium references describe it as an algae grazer, but field evidence also places it in shallow, variable shore conditions.', caution: 'Research update only; not stocking or collection approval. Aquarium sources describe algae grazing, but its intertidal ecology and sensitivity to salinity shifts mean acclimation and stable marine salinity matter. Provide natural film/attached algae; supplement with suitable marine algae food only if grazing is insufficient. Do not claim universal reef safety, a guaranteed algae-cleaning capacity, or a fixed tank-size requirement from single-source advice. South African home keeping remains NOT CHECKED YET pending applicable permit clarification; do not collect wild specimens based on this profile.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Nerita_albicilla_%289274058332%29.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Nerita_albicilla_(9274058332).jpg", imageCredit: "Harry Rose (Macleay Grass Man)", imageLicense: "CC BY 2.0", imageNotes: "Commons file identifies Nerita albicilla; final visual suitability review remains pending.", batch: 14, references: ['https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nerita+albicilla', 'https://www.reeflex.net/tiere/2195_Nerita_albicilla.htm', 'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=3855', 'https://www.surg.org.au/species/nerita-albicilla-linnaeus-1758/', 'https://www.sealifebase.org/summary/Nerita-albicilla.html', 'https://www.conchsoc.org/sites/default/files/MolluscWorld/MolluscWorld_5.pdf#page=10', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf'], researchNotes: ['SeaLifeBase reports a marine, benthic Indo-Pacific species with a recorded depth range of 0–7 m and maximum shell height of about 3.5 cm.', 'It is reported from rocky shores, upper/mid-tidal pools, damp or submerged rocks and crevices, sometimes among exposed-shore mussel beds.', 'SeaLifeBase records a mixed plants/detritus-and-animal feeding category; do not simplify this to an exclusively algae-grazing diet.', 'The South African field account discusses Nerita textilis separately and does not verify N. albicilla as a South African native record; keep the forum\'s local identification provisional.', 'No captive-care, reef-safety or tropical-temperature recommendation is established by the ecological records.', 'WoRMS recognises Nerita albicilla Linnaeus, 1758 as the accepted name (AphiaID 216254). Alternate representation Nerita (Theliostyla) albicilla is recorded as a synonym/alternate form; additional names in Reeflex include Nerita asinina, N. fasciata, N. imperfecta, N. ustulata and N. venusta. Retain these as taxonomic search aliases only where verified; do not treat every unavailable historical name as a valid accepted synonym.', 'Reeflex reports an aquarium profile of 2–2.5 cm, algae diet, intertidal and rocky-shore habitat, and a suggested 50 L aquarium. The Solitary Islands Underwater Research Group reports common shell height around 16 mm and a maximum of 24 mm. Saltcorner gives a larger size estimate of 4 cm; retain this as a conflicting upper report, not the typical size. Do not hard-code 50 L as a universal minimum because it is a single-source aquarium recommendation.', 'Saltcorner describes grazing on filamentous algae, cyanobacteria, diatoms and film algae, with dried seaweed/nori or vegetable-based tablet food as a possible supplement when natural algae is inadequate. It also warns of sensitivity to salinity changes. Reeflex describes the species as algivorous. The ecological SeaLifeBase record is broader and includes detritus/animal material; the exact captive diet is therefore not proven to be exclusively algae.', 'The species occupies shallow intertidal rocky shores, tide pools and mangrove-associated habitat, with exposure and changing shore conditions. This ecological context is important: do not infer that it is automatically suited to every tropical reef tank or to abrupt salinity change.', 'Pre-update duplicate check: accepted name Nerita albicilla and alternate name Nerita (Theliostyla) albicilla were matched to the existing canonical record za-marine-nerita-albicilla. No new catalogue entry was created. Existing alias Nerita albicilla retained; avoid creating a second species record under Ox-palate/Ox-tongue common-name variants.', 'Pre-update legal screen: checked the AA legal-exclusion register and the official Marine TOPS Notice 476/2017 text for Nerita; no exact Nerita listing was found in the Gazette text. This is not a full legal clearance or proof that all provincial/municipal rules are satisfied. MLRA Regulation 55(1) and the DFFE marine-invertebrate home-possession interpretation remain unresolved; home keeping stays NOT CHECKED YET. Do not collect or trade wild specimens on the strength of this screen.'], reviewedOn: '2026-12-31', researchUpdateBatch: 92, status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-cerithium-citrinum', commonName: 'Forum-listed Cerithium citrinum', scientificName: 'Cerithium citrinum', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?id=216692&p=taxdetails'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'Listed in a South African marine-snail discussion as a small marine gastropod of aquarium interest.', caution: 'Verify species identity, substrate and feeding ecology, habitat, life cycle and aquarium suitability; the forum entry is not a care profile.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Cerithium_citrinum_001.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Cerithium_citrinum_001.jpg", imageCredit: "H. Zell (Llez)", imageLicense: "CC BY-SA 3.0; also offered under GFDL 1.2+", imageNotes: "Commons file identifies Cerithium citrinum and describes a juvenile shell. Retain ShareAlike attribution; final visual suitability review remains pending.", batch: 14, references: ['https://repository.si.edu/server/api/core/bitstreams/d0cec2fc-e168-4d2b-8515-b0594662f592/content#page=51', 'https://www.marinespecies.org/aphia.php?id=216692&p=taxdetails', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['Houbrick\'s Smithsonian monograph recognises Cerithium citrinum Sowerby, 1855 and documents specimens from Durban, South Africa, and other western Indian Ocean localities.', 'The monograph describes it as uncommon, occurring subtidally in lagoons and back reefs among sand and rubble patches associated with marine seagrass beds.', 'Its documented range extends from East Africa, Madagascar and southern India across the Indian Ocean and into the western Pacific.', 'Houbrick notes frequent misidentification as Cerithium columna or C. rostratum; careful shell identification is required before assigning a specimen.', 'The monograph is a taxonomic/ecological source, not an aquarium husbandry guide; no reef-safety or captive-survival claim is made.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-rhinoclavis-sinensis', commonName: 'Obelisk vertagus', scientificName: 'Rhinoclavis sinensis', aliases: ['Rhinoclavis sinensis', 'Obelisk vertagus', 'Obelisk creeper'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.vliz.be/imisdocs/publications/391449.pdf#page=460', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Rhinoclavis+sinensis'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'Listed in a South African marine-snail discussion as a marine gastropod of aquarium interest.', caution: 'Verify taxonomy, distribution, diet, sediment needs and aquarium survival before making husbandry recommendations.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14, references: ['https://www.vliz.be/imisdocs/publications/391449.pdf#page=460', 'https://sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Rhinoclavis&SpeciesName=sinensis&pda=&sps=', 'https://www.conchology.be/?family=CERITHIIDAE&fullspecies=Rhinoclavis+%28Rhinoclavis%29++sinensis&shellID=1447&t=263', 'https://wildsingapore.com/wildfacts/mollusca/gastropoda/cerithiidae/obelisk.htm', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['The FAO Western Central Pacific gastropod guide gives a maximum shell length of 7 cm (commonly to 5 cm) and records the species on reef flats and in lagoons, on sandy and coral-rubble bottoms, from intertidal areas to 23 m.', 'The FAO guide reports a broad Indo-West Pacific range including East and South Africa, Madagascar and the Red Sea; SeaLifeBase classifies it as benthic and marine.', 'SeaLifeBase notes that cerithiid family members are herbivore-deposit feeders; this is family-level context and not a quantified species-specific aquarium diet.', 'The Singapore field account describes individuals burrowing in sand near reefs or among seaweed on coral rubble; it also records predation by other snails and crabs.', 'The South African forum is the discovery lead. Regional range sources make South African occurrence plausible but do not authenticate any particular hobbyist specimen.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-scutus-unguis', commonName: 'Duckbill limpet', scientificName: 'Scutus unguis', aliases: ['Scutus unguis', 'Duckbill limpet', 'Clawed shield limpet', 'Black keyhole limpet'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Scutus'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'A keyhole-limpet relative listed in a South African marine-snail discussion; the contributor reported strong attachment and possible grazing on filamentous algae.', caution: 'The forum observation is unverified. Confirm taxonomy, feeding ecology, handling needs and reef compatibility; do not assume it is a conventional snail.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Scutus_unguis.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Scutus_unguis.jpg", imageCredit: "Philippe Bourjon and Elisabeth Morcel; uploaded by FredD", imageLicense: "CC BY-SA 4.0", imageNotes: "Commons file identifies Scutus unguis; attribution and ShareAlike terms recorded. Final visual suitability review remains pending.", batch: 14, references: ['https://www.nparks.gov.sg/florafaunaweb/fauna/1/8/183', 'https://marinebiodiversity.org.bd/species/scutus-unguis/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Scutus', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['Singapore NParks describes Scutus unguis on intertidal rocky shores and coral reefs, often beneath rocks and stones; it classifies the habitats as marine, rocky shore and coral reef.', 'NParks states that the species-specific diet is unknown. It notes that fissurellids generally may feed on sponges, algae and detritus, but this family-level statement must not be presented as a confirmed diet for S. unguis.', 'The Bangladesh Marine Biodiversity Portal describes the shell as flattened, elongated and shield-like, often concealed by mantle folds; it independently records the species in a marine environment.', 'The South African forum\'s reported strong attachment and possible filamentous-algae grazing are hobbyist observations only; they do not establish aquarium diet or reef safety.', 'Do not recommend as an algae-control animal or label reef-safe without direct species-level evidence.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-nassarius-gaudiosus', commonName: 'Forum-listed Nassarius gaudiosus', scientificName: 'Nassarius gaudiosus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+gaudiosus'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'Listed in a South African marine-snail discussion among marine gastropods.', caution: 'Do not assume it is an algae grazer or detritivore from genus-level expectations. Verify exact diet, predatory behaviour, habitat and current taxonomy.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14, references: ['https://www.conchology.be/?family=NASSARIIDAE&species_science=Nassarius+gaudiosus&t=761', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+gaudiosus'], researchNotes: ['Hardy\'s Internet Guide to Marine Gastropods indexes Nassarius gaudiosus within Nassariidae; the accessible species page provides a taxon record but little species-specific ecological detail.', 'The family account describes nassariids as fast-moving neogastropods, commonly associated with intertidal mudflats or quiet sandy bay bottoms; this is family-level context, not a confirmed habitat description for this species.', 'No reliable species-specific diet, adult size, reproductive biology, geographic range or aquarium-survival evidence was established in the sources reviewed for this batch.', 'The South African forum remains a discovery lead only. Do not infer that this species is an aquarium scavenger or suitable sand-cleaner solely from the genus/family name.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-nassarius-arcularius-plicatus', commonName: 'Forum-listed Nassarius arcularius plicatus', scientificName: 'Nassarius arcularius plicatus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'Listed in a South African marine-snail discussion as a marine gastropod of aquarium interest.', caution: 'Verify subspecies status, current accepted name, feeding ecology, sediment requirements and aquarium suitability.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14, references: ['https://www.ciesm.org/atlas_preview/Nassariusarculariapli.html', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+arcularius+plicatus', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['The CIESM atlas account for Nassarius arcularia plicatus describes an Indo-Pacific sand-dwelling form occurring from the intertidal zone to about 24 m; its ecology is explicitly marked unknown.', 'CIESM notes that nassariids generally scavenge carrion or detritus, but this is family-level context and should not be converted into a definitive species-specific feeding profile.', 'The CIESM account warns that juveniles can be difficult to distinguish from other Nassarius species and says new records should be confirmed using at least one adult specimen.', 'The CIESM account discusses rare Mediterranean records outside the native Indo-Pacific range; these are not evidence of South African distribution or invasive status in South Africa.', 'Retain the candidate name pending current WoRMS subspecies/name reconciliation; no aquarium suitability or stocking advice is established.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-clanculus-atricatena', commonName: 'Forum-listed Clanculus atricatena', scientificName: 'Clanculus atricatena', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.conchology.be/?family=TROCHIDAE+TROCHINAE&fullspecies=Clanculus+atricatena&shellID=11864&t=263'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'A contributor to the South African marine-snail discussion described this taxon as a sponge eater.', caution: 'Potential sponge-feeding behaviour is a reef risk. Do not label it reef-safe or an algae-control snail without independent species-level evidence.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Clanculus_atricatena_002.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Clanculus_atricatena_002.jpg", imageCredit: "Jan Delsing", imageLicense: "Public domain (author-released)", imageNotes: "Commons file page identifies Clanculus atricatena from South Africa; Jan Delsing released the work into the public domain. Original source is BioLib.cz; final visual suitability review remains pending.", batch: 14, references: ['https://gbmolluscatypes.ac.uk/specimens/1074/Clanculus-atricatena', 'https://www.conchology.be/?family=TROCHIDAE+TROCHINAE&fullspecies=Clanculus+atricatena&shellID=11864&t=263', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['The National Museum Wales type catalogue verifies Clanculus atricatena Tomlin, 1921 and records its type locality as Durban, South Africa.', 'Hardy\'s Internet Guide gives a reported shell-size range of 15–20 mm and a locality from the southern Transkei to East Africa; it lists South African shell literature and the original 1921 description.', 'The sources reviewed establish taxonomy, shell size and regional occurrence but do not establish diet, microhabitat, breeding or aquarium survival for this species.', 'The South African forum contributor described it as a sponge eater; this is an unverified hobbyist observation and is not elevated to a confirmed feeding fact.', 'Potential sponge consumption is a reason to withhold reef-safety claims, not proof that every individual will damage aquarium sponges.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-dactylastele-burnupi', commonName: 'Forum-listed Dactylastele burnupi', scientificName: 'Dactylastele burnupi', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Calliostoma'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'A contributor to the South African marine-snail discussion reported damage to zoanthids.', caution: 'Potential zoanthid predation is a significant reef risk. Keep as a cautionary research candidate, not a recommended reef inhabitant.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/41/Adolphe_Millot_mollusques_troque_de_Burch.jpg", imageStatus: 'cleared', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Adolphe_Millot_mollusques_troque_de_Burch.jpg", imageCredit: "Adolphe Millot — historic shell illustration, circa 1900", imageLicense: "Public domain — Creative Commons Public Domain Mark 1.0", imageNotes: "Wikimedia Commons file metadata identifies Dactylastele burnupi as the depicted taxon and records the work as public domain in its country of origin and other countries under the applicable author-life term. This is a historic shell illustration, not a live specimen photograph; 207 × 143 px.", batch: 14, references: ['https://www.conchology.be/?family=CALLIOSTOMATIDAE+CALLIOSTOMATINAE&fullspecies=burnupi&shellID=16189&t=263', 'https://conchology.be/index.php?CODsp=5062000337&Genus=Dactylastele&species=burnupi&t=2204&variety=', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['Hardy\'s Internet Guide records Dactylastele burnupi (Smith, 1899) from KwaZulu-Natal, South Africa, and reports a shell-size range of 8–15 mm.', 'The available conchological records support a South African regional taxon and small adult shell size; they do not establish detailed habitat, diet, reproductive biology or aquarium survivability.', 'The South African forum contributor reported damage to zoanthids. This remains an anecdotal observation and should be treated as a potential caution, not a confirmed species-wide feeding rule.', 'Do not describe this species as reef-safe or recommend it for zoanthid-containing aquaria until its feeding ecology has been independently established.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-hydatina-physis', commonName: 'Rose-petal bubble shell', scientificName: 'Hydatina physis', aliases: ['Hydatina physis', 'Rose-petal bubble shell', 'Striped paper bubble'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://opistobranquis.info/en/guia/acteonimorpha/hydatina-physis/'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'A bubble-shell gastropod listed in the South African discussion; the contributor reported predation on small polychaete worms.', caution: 'Not an algae-control snail. Verify diet and life history; the forum contributor also reported short aquarium survival.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Hydatina_physis.png?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Hydatina_physis.png", imageCredit: "Samuel Chow", imageLicense: "CC BY 2.0", imageNotes: "Commons caption identifies Hydatina physis. Candidate appears to be an individual specimen; final visual suitability review remains pending.", batch: 14, references: ['https://www.surg.org.au/species/hydatina-physis-linnaeus-1758/', 'https://www.sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Hydatina&SpeciesName=physis&pda=&sps=', 'https://mun.ca/osc/media/production/memorial/academic/faculty-of-science/ocean-sciences/media-library/amercier/Pages_from_Hydrobiologia_2006.pdf#page=1', 'https://seashellsofnsw.org.au/Aplustridae/Pages/Hydatina_physis.htm', 'https://opistobranquis.info/en/guia/acteonimorpha/hydatina-physis/'], researchNotes: ['SeaLifeBase classifies Hydatina physis as a benthic marine gastropod, with a reported depth range of 0–20 m and a maximum shell height around 4 cm; it occurs in Indo-Pacific and Western Atlantic tropical/warm-temperate waters.', 'Field accounts describe shallow sand flats, seagrass beds and rock pools; the species is often nocturnal and may burrow superficially in sand or mud.', 'Species-specific feeding evidence is strong: it specialises on cirratulid polychaete worms, probing worm burrows with an eversible muscular oral tube. It is not an algae grazer.', 'A 2006 Hydrobiologia paper notes that the biology of H. physis remains incompletely known despite its broad distribution; reproductive information should therefore be treated cautiously.', 'A South African forum report of short aquarium survival is anecdotal. Its specialised live-worm diet makes routine aquarium feeding uncertain; do not recommend as a general community or cleanup snail.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-nerita-textilis', commonName: 'Forum-listed Nerita textilis', scientificName: 'Nerita textilis', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/imis.php?module=ref&refid=225194'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'Listed in the South African discussion with a report of poor survival in warm aquaria.', caution: 'Possible cool-water limitation; do not recommend for tropical marine aquaria without verified temperature-range evidence.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14, references: ['https://www.marinespecies.org/imis.php?module=ref&refid=225194', 'https://conchsoc.org/sites/default/files/MolluscWorld/MolluscWorld_5.pdf#page=10', 'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-182-02.pdf#page=78', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], researchNotes: ['The South African field account discusses Nerita textilis among neritids occurring on local rocky shores; the associated reference record is retained for the underlying ecological source.', 'The regional freshwater-mollusc guide describes Neritidae as generally thick-shelled, low-spired snails with separate sexes; it notes that some coastal-plain neritids occupy the lowest, often brackish reaches of rivers. These family-level traits are not a complete species profile for N. textilis.', 'The reviewed sources do not establish a reliable species-specific tropical aquarium temperature range, captive diet, reproduction schedule or long-term aquarium survival.', 'The South African forum contributor reported poor survival in warm aquaria. Treat this as an unverified warning rather than a measured thermal limit.', 'Do not recommend this candidate for tropical marine aquaria until species-level thermal and husbandry evidence is available.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-conus-ebraeus', commonName: 'Forum-listed Conus ebraeus', scientificName: 'Conus ebraeus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://sealifebase.org/summary/Conus-ebraeus.html'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'A cone snail listed in the South African marine-snail discussion as a predatory gastropod.', caution: 'HAZARD HOLD: cone snails use venomous harpoons; never handle or recommend collection. Not a routine aquarium candidate. Specialist hazard and legal review required.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/CONEHEBRAIQUE.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:CONEHEBRAIQUE.jpg", imageCredit: "Didier Descouens", imageLicense: "CC BY-SA 3.0", imageNotes: "Commons caption identifies Conus ebraeus. This is a venomous cone snail record and remains hazard-held; image is for identification/reference only, not an aquarium recommendation.", batch: 14, status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-conus-namocanus', commonName: 'Forum-listed Conus namocanus', scientificName: 'Conus namocanus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Conus+namocanus'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'A cone snail listed in the South African marine-snail discussion as a predatory gastropod.', caution: 'HAZARD HOLD: cone snails use venomous harpoons; never handle or recommend collection. Not a routine aquarium candidate. Specialist hazard and legal review required.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Conus_namocanus_1.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Conus_namocanus_1.jpg", imageCredit: "Almed2", imageLicense: "CC BY-SA 3.0", imageNotes: "Commons file page identifies Conus namocanus; author Almed2 and CC BY-SA 3.0 are recorded. Final visual suitability review remains pending. Venomous cone snail hazard hold remains.", batch: 14, status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-conus-biliosus', commonName: 'Forum-listed Conus biliosus', scientificName: 'Conus biliosus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'A cone snail listed in the South African marine-snail discussion as a predatory gastropod.', caution: 'HAZARD HOLD: cone snails use venomous harpoons; never handle or recommend collection. Not a routine aquarium candidate. Specialist hazard and legal review required.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Conus_biliosus_1.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Conus_biliosus_1.jpg", imageCredit: "Almed2", imageLicense: "CC BY-SA 3.0", imageNotes: "Commons file page identifies Conus biliosus; author Almed2 and CC BY-SA 3.0 are recorded. Final visual suitability review remains pending. Venomous cone snail hazard hold remains.", batch: 14, status: 'Research candidate — not verified for stocking advice' },
{"id":"monodactylus-argenteus","commonName":"Silver moony","scientificName":"Monodactylus argenteus","category":"Fish","subcategory":"Scats and monos","waterTypes":["Freshwater","Brackish","Marine"],"summary":"Silver moony, a strongly euryhaline Indo-West Pacific fish that occurs in marine coastal waters, estuaries, mangroves and freshwater tidal reaches. In South Africa it is recorded in estuaries, including juveniles entering freshwater sections; adults leave estuaries and breed at sea.","caution":"FishBase reports up to 27 cm standard length; South African regional literature reports a maximum around 19 cm SL, showing geographic/source variation. Keep a school in a very large aquarium. Juveniles tolerate freshwater and brackish water, but adults do best in full-strength seawater; do not assume permanent freshwater suitability. It is an active omnivore and small tankmates may be eaten.","sourceUrl":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156A&genusname=Monodactylus&speciesname=argenteus", references: ["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156A&genusname=Monodactylus&speciesname=argenteus","https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf","https://ornamentalfish.org/what-we-do/advice-information/care-sheets/brackish-fish/how-to-look-after-monos-scats-archerfish/"], researchNotes: ["Water types: freshwater, brackish and marine; Indo-West Pacific, including South African estuaries.","FishBase maximum 27 cm SL; SA regional monograph reports about 19 cm SL. Adults mature around 13 cm SL and breed at sea.","Strongly euryhaline; juveniles enter estuaries and sometimes freshwater; adults leave freshwater as they mature.","OATA guidance: juveniles may be kept brackish, adults do best in full-strength seawater; use a planned gradual salinity transition.","Schooling species; keep a group of at least five in a large aquarium with open swimming space and strong filtration.","Omnivorous; zooplankton, amphipods, filamentous algae and other plant matter; small fish may be eaten."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"selenotoca-multifasciata","commonName":"Spotbanded scat","scientificName":"Selenotoca multifasciata","category":"Fish","subcategory":"Scats and monos","waterTypes":["Brackish","Marine"],"summary":"Spotbanded or striped scat, an Indo-West Pacific euryhaline fish from Sulawesi to Australia and New Caledonia. Juveniles commonly enter freshwater streams; adults school over sandy estuary and river-mouth areas, mangrove creeks and lower freshwater reaches.","caution":"FishBase reports up to 40 cm standard length, while Australian Museum sources report around 28 cm SL; preserve this size discrepancy. It occurs in freshwater, brackish and marine water and is amphidromous; salinity must be planned by life stage. Venom glands occur at the bases of the fin spines, which can inflict painful wounds. Handle only with suitable tools and care.","sourceUrl":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=598&genusname=Selenotoca&speciesname=multifasciata", references: ["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=598&genusname=Selenotoca&speciesname=multifasciata","https://australian.museum/learn/animals/fishes/striped-scat-selenotoca-multifasciata/","https://fishesofaustralia.net.au/Home/species/2213","https://ornamentalfish.org/what-we-do/advice-information/care-sheets/brackish-fish/how-to-look-after-monos-scats-archerfish/"], researchNotes: ["Water types: freshwater, brackish and marine; amphidromous; Sulawesi to Australia and New Caledonia.","FishBase maximum 40 cm SL; Australian sources report around 28 cm SL. Keep both source figures visible.","Adults school in sandy estuaries and river mouths; juveniles commonly enter freshwater streams; mangrove creeks and lower freshwater reaches.","Omnivorous; small benthic invertebrates and detritus.","Venom glands at bases of fin spines; punctures cause painful wounds. Treat as venomous and do not handle bare-handed.","OATA recommends adults in full marine water; juveniles can be brackish. Plan gradual life-stage transition."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"toxotes-jaculatrix","commonName":"Banded archerfish","scientificName":"Toxotes jaculatrix","category":"Fish","subcategory":"Archerfish","waterTypes":["Brackish","Marine"],"aliases":["Toxotes jaculator"],"summary":"Banded archerfish, an Indo-West Pacific species from India and Southeast Asia to northern Australia and Pacific islands. It inhabits mangrove swamps and estuaries, but also occurs in freshwater rivers, lakes and ponds; its main habitats are brackish mangrove and estuarine systems.","caution":"Can reach about 30 cm standard length and requires a large, tall aquarium (Seriously Fish cites 120 × 60 cm base). It is a strong jumper and needs a tight lid. It shoots jets of water at insects above the surface, so provide surface access and suitable feeding opportunities. It is primarily brackish; do not confuse it with the more freshwater-tolerant T. chatareus or T. microlepis.","sourceUrl":"https://www.seriouslyfish.com/species/toxotes-jaculatrix", references: ["https://www.seriouslyfish.com/species/toxotes-jaculatrix","https://www.denverzoo.org/wp-content/uploads/2018/09/Archerfish.pdf"], researchNotes: ["Water types: freshwater, brackish and marine records; primary habitat mangroves and estuaries.","Maximum 30 cm standard length; base 120 × 60 cm; large/tall aquarium required.","Primary habitats are brackish mangrove swamps and estuaries; also occurs in freshwater rivers, lakes and ponds.","Shoots jets of water to dislodge insects above water; needs surface access and appropriate live/insect foods.","Powerful jumper; tight-fitting lid essential. Slow flow and mangrove roots/salt-tolerant plants suit a brackish setup.","Distinguish from T. chatareus and T. microlepis, which are more readily maintained in freshwater."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"toxotes-microlepis","commonName":"Smallscale archerfish","scientificName":"Toxotes microlepis","category":"Fish","subcategory":"Archerfish","waterTypes":["Freshwater","Brackish"],"summary":"Smallscale archerfish, a freshwater/brackish Indo-Mekong species from the Mekong and Chao Phraya basins, Malay Peninsula, Sumatra and Borneo. Unlike the banded archerfish, it occurs well upstream from estuaries and is more commonly found along freshwater river margins with overhanging vegetation.","caution":"FishBase reports up to 15 cm standard length. It is a surface-oriented predator of terrestrial insects, zooplankton, crustaceans and aquatic insect larvae. Provide a long, well-covered aquarium with open swimming space; it can jump and small tankmates may be eaten. Do not assume full-strength brackish water is required simply because it is an archerfish.","sourceUrl":"https://www.fishbase.se/summary/Toxotes-microlepis", references: ["https://www.fishbase.se/summary/Toxotes-microlepis"], researchNotes: ["Water types: freshwater and brackish; Mekong and Chao Phraya basins, Malay Peninsula, Sumatra and Borneo.","Maximum 15 cm standard length; more common upstream from estuary than other archerfish.","Found along flowing and standing waters with overhanging vegetation; large rivers and freshwater margins.","Feeds on terrestrial insects, zooplankton, crustaceans and aquatic insect larvae.","Surface predator; secure lid and appropriate feeding area required; small fish may be prey.","Do not transfer T. jaculatrix brackish requirements to this more freshwater-tolerant species."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"toxotes-chatareus","commonName":"Spotted archerfish (seven-spot archerfish)","scientificName":"Toxotes chatareus","category":"Fish","subcategory":"Archerfish","waterTypes":["Freshwater","Brackish","Marine"],"summary":"Spotted or seven-spot archerfish, an Indo-West Pacific species with a very broad range from South Asia to northern Australia. It inhabits freshwater rivers, streams, lakes and ponds as well as brackish mangroves and estuaries; unlike T. jaculatrix it adapts readily to freshwater aquaria.","caution":"Can reach about 40 cm total length and requires a large aquarium (Seriously Fish cites 120 × 60 cm base for an adult). It is a powerful jumper and predator; small tankmates may be eaten. Avoid soft, acidic water: specialist reports associate long-term maintenance in such conditions with kidney problems. It can be kept in freshwater; do not force brackish salinity without a reason.","sourceUrl":"https://www.seriouslyfish.com/species/toxotes-chatareus", references: ["https://www.seriouslyfish.com/species/toxotes-chatareus","https://www.australian.museum/learn/animals/fishes/sevenspot-archerfish-toxotes-chatareus/","https://www.rainbowfish.angfa.org.au/archerfishes/toxotes_chatareus.html"], researchNotes: ["Water types: freshwater, brackish and marine records; Indo-West Pacific.","Seriously Fish reports 40 cm standard length and 120 × 60 cm base; Australian Museum reports about 40 cm total length—source measurements differ.","Freshwater rivers, streams, lakes and ponds as well as mangroves/estuaries; freshwater aquarium is possible.","Avoid soft, acidic water; ANGFA reports kidney problems after long-term maintenance in acidic conditions.","Powerful jumper; tight lid essential. Small tankmates may be prey; keep singly or with similarly sized archerfish.","Do not confuse with T. jaculatrix, which is primarily mangrove/brackish."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"brachygobius-doriae","commonName":"Bumblebee goby","scientificName":"Brachygobius doriae","category":"Fish","subcategory":"Gobies","waterTypes":["Brackish"],"summary":"Small Southeast Asian goby associated with coastal and estuarine habitats; aquarium trade identity is sometimes confused with other striped Brachygobius species.","caution":"Confirm the species rather than relying on the common name. Many individuals are reluctant to accept dry foods and may be outcompeted; salinity and feeding guidance should be species-specific.","sourceUrl":"https://www.fishbase.se/summary/Brachygobius-doriae.html", reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"stigmatogobius-sadanundio","commonName":"Knight goby","scientificName":"Stigmatogobius sadanundio","category":"Fish","subcategory":"Gobies","waterTypes":["Freshwater","Brackish"],"summary":"Knight goby, a small freshwater/brackish goby recorded from South and Southeast Asia to Fiji. It inhabits estuaries but is more often found in freshwater; aquarium sources report it may be more active in mildly brackish water, while successful hard alkaline freshwater maintenance is also documented.","caution":"Can reach about 9 cm standard length. It is territorial, especially around the bottom, and may eat small fish or nip long fins. A base around 75 × 30 cm is cited; provide soft sand, caves and hiding places. Salinity reports conflict: some sources recommend SG around 1.005, while others report good results in hard alkaline freshwater. Do not make brackish water an absolute requirement.","sourceUrl":"https://www.seriouslyfish.com/species/stigmatogobius-sadanundio", references: ["https://www.seriouslyfish.com/species/stigmatogobius-sadanundio"], researchNotes: ["Water types: freshwater and brackish; Pakistan, India, Bangladesh, Sri Lanka, Thailand, Cambodia, Malaysia, Singapore, Indonesia and Fiji.","Maximum 9 cm standard length; base 75 × 30 cm.","More often found in freshwater than brackish estuaries; aquarium sources disagree on salinity preference. Some recommend SG ~1.005; others report successful hard alkaline freshwater.","Soft sand, caves and crevices; territorial bottom-dweller, may eat small fish and nip slow/long fins.","Can be kept in groups with ample hiding places but conspecific territoriality remains.","Avoid pairing with other territorial bottom fish; choose hardy tankmates occupying different levels."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"dichotomyctere-ocellatus","commonName":"Figure-eight puffer","scientificName":"Dichotomyctere ocellatus","category":"Fish","subcategory":"Puffers","waterTypes":["Freshwater","Brackish"],"aliases":["Tetraodon biocellatus"],"summary":"Figure-eight puffer, a small freshwater/brackish puffer from Cambodia, Malaysia and Indonesia. It occurs in rivers and coastal waters, most often in freshwater but also frequently in brackish conditions; it is not a marine puffer.","caution":"Reaches about 8 cm standard length and needs a mature, clean aquarium (base around 75 × 30 cm). It is sensitive to deteriorating water quality and nips fins of slow or long-finned fish. Single specimens usually live longer in captivity than groups. It eats shellfish, snails, worms and other invertebrates; provide hard-shelled foods to wear down continuously growing teeth. Some aquarium sources report longer lifespan around SG 1.005, but freshwater maintenance is also possible.","sourceUrl":"https://www.seriouslyfish.com/species/dichotomyctere-ocellatus/", references: ["https://www.seriouslyfish.com/species/dichotomyctere-ocellatus/"], researchNotes: ["Water types: freshwater and brackish; Cambodia, Malaysia and Indonesia; rivers and coastal waters.","Maximum 80 mm standard length; base 75 × 30 cm; 22–26 °C, pH 6.5–7.5, hardness 5–12 dGH.","Most often freshwater but frequent brackish occurrence; can be maintained in freshwater, though SG ~1.005 is reported to improve longevity in captivity.","Active puffer; sandy substrate, plants, roots, branches and open swimming space; very sensitive to poor water quality.","Diet includes shellfish, snails, worms and frozen/live invertebrates; hard foods help wear down teeth.","Fin-nips slow/long-finned fish; single fish often outlive groups. Former trade name Tetraodon biocellatus."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"gobioides-broussonnetii","commonName":"Violet goby (dragon goby)","scientificName":"Gobioides broussonnetii","category":"Fish","subcategory":"Gobies","waterTypes":["Brackish","Marine"],"summary":"Violet goby or dragon goby, a large eel-like goby from estuaries and coastal rivers around the southern United States, Central America, Caribbean and northeastern South America. It is often found over muddy substrates and may also enter freshwater and offshore waters near estuaries.","caution":"Can reach 62.5 cm standard length; even a 120 × 60 cm aquarium may be inadequate for a full-grown specimen. Seriously Fish recommends brackish water at least one-quarter marine strength, preferably SG 1.005–1.015. It is peaceful but not suitable for a general community tank; it is easily outcompeted for food and can be territorial toward conspecifics. Feed a varied diet including vegetable matter as well as live/frozen foods.","sourceUrl":"https://www.seriouslyfish.com/species/gobioides-broussonnetii/", references: ["https://www.seriouslyfish.com/species/gobioides-broussonnetii/"], researchNotes: ["Water types: brackish primary; records in estuaries, freshwater and open water off estuaries. Range southern USA, Central America, Caribbean and NE South America.","Maximum 62.5 cm standard length; Seriously Fish says 120 × 60 cm is a minimum but may still be inadequate for a full adult.","Estuarine, muddy substrates; burrowing and benthic feeding.","Brackish water at least 1/4 marine strength, preferably SG 1.005–1.015; high oxygen and clean water required.","Peaceful but not a general community fish; easily outcompeted at feeding time and somewhat belligerent toward conspecifics.","Diet: frozen/live bloodworm, brine shrimp, tubifex plus algae wafers, nori or spirulina; vegetable matter essential long term."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"lysmata-amboinensis","commonName":"Pacific cleaner shrimp","scientificName":"Lysmata amboinensis","category":"Crustaceans","subcategory":"Cleaner shrimp","waterTypes":["Marine"],"aliases":['Skunk cleaner shrimp', 'Scarlet cleaner shrimp'],"summary":"Indo-Pacific reef shrimp that establishes cleaning stations and removes ectoparasites and dead tissue from visiting fishes; a commonly traded marine ornamental.","caution":"Cleaner behaviour does not guarantee parasite control or replace fish quarantine. Most aquarium-traded specimens have historically been wild collected; verify sourcing and compatibility with predatory fish.","sourceUrl":"https://www.aquariumofpacific.org/onlinelearningcenter/species/pacific_cleaner_shrimp","batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"lysmata-debelius","commonName":"Fire / blood shrimp","scientificName":"Lysmata debelius","category":"Crustaceans","subcategory":"Other marine shrimp","waterTypes":["Marine"],"aliases":['Blood red fire shrimp', 'Blood-red fire shrimp'],"summary":"Accepted Indo-Pacific marine shrimp species in the genus Lysmata; recognised in the ornamental trade as a strongly coloured reef-associated shrimp.","caution":"Taxonomic identity is supported by WoRMS, but detailed aquarium care, social behaviour, diet and collection pressure need dedicated species-level research. Do not infer identical behaviour to L. amboinensis.","sourceUrl":"https://www.marinespecies.org/aphia.php?id=515365&p=taxdetails","batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"stenopus-hispidus","commonName":"Banded coral shrimp","scientificName":"Stenopus hispidus","category":"Crustaceans","subcategory":'Boxer shrimp',"waterTypes":["Marine"],"aliases":["Banded boxing shrimp","Banded cleaner shrimp"],"summary":"Accepted marine stenopodidean shrimp found on reef-associated hard bottoms; known for conspicuous banding and cleaning-station behaviour.","caution":"Can be territorial and aggressive toward other shrimp, especially in confined aquaria. Do not assume it is compatible with small ornamental shrimp or peaceful group housing.","sourceUrl":"https://www.marinespecies.org/aphia.php?id=210370&p=taxdetails","batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"thor-amboinensis","commonName":"Sexy shrimp","scientificName":"Thor amboinensis","category":"Crustaceans","subcategory":"Other marine shrimp","waterTypes":["Marine"],"summary":"Tiny marine shrimp often associated with corals and anemones; known for its characteristic raised-tail swaying behaviour and captive breeding at public aquaria.","caution":"Small size makes it vulnerable to predation and strong-flow intakes. Host associations and safe coral/anemone pairings need species- and system-specific evidence.","sourceUrl":"https://www.aquariumofpacific.org/exhibits/coralreefs/coral_animals","batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"lysmata-wurdemanni","commonName":"Peppermint shrimp","scientificName":"Lysmata wurdemanni","category":"Crustaceans","subcategory":'Peppermint shrimp',"waterTypes":["Marine"],"aliases":["Hippolyte wurdemanni","Hippolysmata wurdemanni"],"summary":"Accepted western Atlantic Lysmata species; the name peppermint shrimp is also applied loosely to other similar Lysmata species in the aquarium trade.","caution":"Verify species identity: the peppermint-shrimp trade includes a species complex and lookalikes. Aiptasia consumption is not guaranteed and feeding behaviour varies; do not promise pest control.","sourceUrl":"https://www.marinespecies.org/aphia.php?id=158365&p=taxdetails","batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"ancylocaris-brevicarpalis","commonName":"Eggshell shrimp","scientificName":"Ancylocaris brevicarpalis","category":"Crustaceans","subcategory":"Other marine shrimp","waterTypes":["Marine"],"aliases":['Periclimenes brevicarpalis', 'Periclimenes hermitensis', 'Palaemonella aberrans', 'Palaemonella amboinensis', 'Harpilius latirostris', 'Ancylocaris hermitensis', 'Periclimenes potina', 'Anemone shrimp', 'Glass anemone shrimp', 'White-patched anemone shrimp'],"summary":"Marine palaemonid shrimp with an accepted current combination Ancylocaris brevicarpalis; older aquarium and taxonomic references may use Periclimenes brevicarpalis.","caution":"Host association, adult size, diet and reef compatibility require focused research. Keep the older combination as a searchable synonym, not a duplicate species record.","sourceUrl":"https://www.marinespecies.org/aphia.php?id=210601&p=taxdetails","batch":15,"status":"Research candidate — not verified for stocking advice"},
{
  id: "amatolacypris-trevelyani",
  commonName: "Border barb",
  scientificName: "Amatolacypris trevelyani",
  category: 'Fish',
  subcategory: "Barbs",
  waterTypes: ['Freshwater'],
  caution: "EASTERN CAPE — POSSESSION PERMIT REQUIRED: Amatolacypris trevelyani is listed in Schedule 1 of the Eastern Cape Environmental Conservation Act 13 of 2003 under the former name Barbus trevelyani. Section 103 requires a permit to catch or possess this listed fish; sections 108 and 109 control sale/buying and import/transport/export of live indigenous fish. WESTERN CAPE — POSSESSION AND TRADE PERMIT REQUIRED: it is listed in Schedule 1 of the Western Cape Nature Conservation Ordinance 19 of 1974 under Barbus trevelyani; sections 52(a), 57(a) and 58(b) require permits for possession/capture, sale/purchase and import/export/transport. NORTHERN CAPE — LIVE FISH POSSESSION PERMIT: section 43(1) of the Northern Cape Nature Conservation Act 9 of 2009 requires a permit to possess, import, export or transport live fish; this taxon is not a Schedule 6 exemption. Keep with these regional warnings; check the province where the aquarium is kept.",
  batch: 16,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: "enteromius-fasciolatus",
  commonName: "African banded barb",
  scientificName: "Enteromius fasciolatus",
  category: 'Fish',
  subcategory: "Barbs",
  waterTypes: ['Freshwater'],
  batch: 16,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: "enteromius-unitaeniatus",
  commonName: "Slender barb",
  scientificName: "Enteromius unitaeniatus",
  category: 'Fish',
  subcategory: "Barbs",
  waterTypes: ['Freshwater'],
  batch: 16,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: "lacustricola-myaposae",
  commonName: "Natal topminnow",
  scientificName: "Lacustricola myaposae",
  category: 'Fish',
  subcategory: "Killifish",
  waterTypes: ['Freshwater'],
  batch: 16,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: "nothobranchius-rachovii",
  commonName: "Bluefin notho",
  scientificName: "Nothobranchius rachovii",
  category: 'Fish',
  subcategory: "Killifish",
  waterTypes: ['Freshwater'],
  caution: "NORTHERN CAPE — LIVE FISH POSSESSION PERMIT: Nothobranchius rachovii is listed in Schedule 3 of the Northern Cape Nature Conservation Act 9 of 2009 as a common indigenous fish. Section 43(1) requires a permit to possess, import, export or transport any live fish or spawn unless the taxon is listed in Schedule 6; this species is not a Schedule 6 exemption. Keep with this regional permit warning; check the permit before keeping or moving it in the Northern Cape.",
  batch: 16,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: "pseudocrenilabrus-philander",
  commonName: "Southern mouthbrooder",
  scientificName: "Pseudocrenilabrus philander",
  category: 'Fish',
  subcategory: "Cichlids",
  waterTypes: ['Freshwater'],
  caution: "NORTHERN CAPE — LIVE FISH POSSESSION PERMIT: Pseudocrenilabrus philander is listed in Schedule 3 of the Northern Cape Nature Conservation Act 9 of 2009 as a common indigenous fish. Section 43(1) requires a permit to possess, import, export or transport any live fish or spawn unless the taxon is listed in Schedule 6; this species is not a Schedule 6 exemption. Keep with this regional permit warning; check the permit before keeping or moving it in the Northern Cape.",
  batch: 16,
  status: 'Research candidate — not verified for stocking advice'},
{
  id: "sandelia-capensis",
  commonName: "Cape kurper",
  scientificName: "Sandelia capensis",
  category: 'Fish',
  subcategory: "Other freshwater fish",
  waterTypes: ['Freshwater'],
  caution: "EASTERN CAPE — POSSESSION PERMIT REQUIRED: Sandelia capensis is listed in Schedule 1 of the Eastern Cape Environmental Conservation Act 13 of 2003. Section 103 requires a permit to catch or possess this listed fish; sections 108 and 109 control sale/buying and import/transport/export of live indigenous fish. WESTERN CAPE — POSSESSION AND TRADE PERMIT REQUIRED: it is listed in Schedule 1 of the Western Cape Nature Conservation Ordinance 19 of 1974; sections 52(a), 57(a) and 58(b) require permits for possession/capture, sale/purchase and import/export/transport. NORTHERN CAPE — SPECIALLY PROTECTED FISH: Schedule 1 lists *Sandelia capensis* as a specially protected fish. Section 32 requires a permit to keep, possess, import, export, transport, breed or trade it. Section 43(1) also requires a permit to possess live fish; it is not a Schedule 6 exemption. Keep with these regional warnings; check the province where the aquarium is kept.",
  batch: 16,
  status: 'Research candidate — not verified for stocking advice'},

{
  id: 'allenbatrachus-grunniens',
  commonName: 'Grunting Toadfish',
  scientificName: 'Allenbatrachus grunniens',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Brackish', 'Marine'],
  aliases: ['Grunting Frogfish', 'Cottus grunniens'],
  summary: 'A venomous-spined, bottom-dwelling toadfish from muddy estuaries and coastal waters of the Indo-West Pacific; reaches about 30 cm total length.',
  caution: 'Research-incomplete specialist predator. Small fish are prey and dorsal/opercular spines can cause painful venomous injuries. Long-term salinity and captive husbandry require further confirmation.',
  references: ['https://www.fishbase.org/summary/Allenbatrachus-grunniens.html','https://www.aquaristatlas.com/oddballs/allenbatrachus-grunniens/','https://www.aquariumglaser.de/en/16-toadfishes/allenbatrachus-grunniens-2/'],
  researchNotes: ['FishBase records brackish and marine habitats, estuarine muddy bottoms and euryhalinity; maximum length about 30 cm TL.','Aquarium specialist guidance recommends some salt for long-term keeping, but the quoted 5–15 g/L is source-specific and not a universal target.','Predatory; keep only with fish too large to swallow. Dorsal and likely opercular spines are venomous.','Captive breeding, lifespan, exact long-term salinity and South African legal status remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 55,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified reusable licence has been assigned.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: "sandelia-bainsii",
  commonName: "Eastern Cape rocky",
  scientificName: "Sandelia bainsii",
  category: 'Fish',
  subcategory: "Other freshwater fish",
  waterTypes: ['Freshwater'],
  aliases: ['Rocky kurper', 'Eastern Province rocky', 'Oos-kaapse kurper'],
  caution: "EASTERN CAPE — POSSESSION PERMIT REQUIRED: Schedule 1 of the Eastern Cape Environmental Conservation Act 13 of 2003 lists *Sandelia bainsii* as an endangered wild animal; section 103(a) requires a permit to catch or possess it. WESTERN CAPE — POSSESSION PERMIT REQUIRED: Schedule 1 of the Western Cape Nature and Environmental Conservation Ordinance 19 of 1974 lists it as an endangered fish; section 52(a) requires a permit to catch or possess it. NORTHERN CAPE — SPECIALLY PROTECTED FISH: Schedule 1 lists *Sandelia bainsii* as a specially protected fish. Section 32 requires a permit to keep, possess, import, export, transport, breed or trade it. Section 43(1) also requires a permit to possess live fish; it is not a Schedule 6 exemption. The 2013 national TOPS revision was a proposal for public comment and did not come into force; the 2023 freshwater TOPS list was withdrawn, and the operative 2007 national TOPS list does not list this species. Keep for identification and care with these provincial permit warnings; do not imply permit-free possession or movement.",
  batch: 16,
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'monodactylus-kottelati',
  commonName: "Kottelat's Moony",
  scientificName: 'Monodactylus kottelati',
  category: 'Fish',
  subcategory: 'Monos & moonyfish',
  waterTypes: ['Brackish', 'Marine'],
  aliases: ['Kottelat’s Moony', 'Angle Mono'],
  summary: 'A small coastal moony from Sri Lanka and eastern India, reaching about 7.8 cm standard length and recorded in brackish and marine habitats.',
  caution: 'Species-specific captive care remains poorly documented. Freshwater occurrence is reported by one specialist source but is not corroborated by the FishBase habitat summary reviewed.',
  references: ['https://www.fishbase.my/FieldGuide/FieldGuideSummary.php?GenusName=Monodactylus&SpeciesName=kottelati','https://www.aquaristatlas.com/oddballs/monodactylus-kottelati/'],
  researchNotes: ['FishBase records brackish and marine habitat and distribution in Sri Lanka; maximum size about 7.8 cm SL.','The type locality is Puttalam Lagoon, Sri Lanka. A specialist atlas reports marine, brackish and freshwater occurrence, while FishBase records only brackish and marine.','Do not copy water parameters or group-size guidance from larger moony species. Species-specific diet, captive breeding, lifespan and legal status remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 55,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified reusable licence has been assigned.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'cynoglossus-puncticeps',
  commonName: 'Speckled Tonguesole',
  scientificName: 'Cynoglossus puncticeps',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Cynoglossus brevis', 'Plagusia puncticeps'],
  summary: 'A large demersal tonguefish from sandy and muddy continental-shelf bottoms, lower rivers and estuaries of the Indo-West Pacific; reaches about 35 cm standard length.',
  caution: 'Research-incomplete and not recommended for ordinary home community aquariums. Requires a specialist soft-bottom system; captive care details are sparse.',
  references: ['https://www.fishbase.org/summary/4807','https://www.aquaristatlas.com/oddballs/cynoglossus-puncticeps/'],
  researchNotes: ['FishBase records freshwater, brackish and marine environments; lower flowing rivers, estuaries and continental-shelf sand/mud bottoms.','Maximum size about 35 cm SL; feeds mainly on benthic invertebrates.','Species-specific aquarium diet, salinity target, breeding, lifespan and legal status remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 55,
  imageStatus: 'no_match_found',
  imageNotes: 'An exact species photo is shown on the Atlas under CC BY 4.0 attribution to the photographer; verify the original iNaturalist licence and source file before assigning it to AA.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'datnioides-polota',
  commonName: 'Four-barred Tigerfish',
  scientificName: 'Datnioides polota',
  category: 'Fish',
  subcategory: 'Tigerfish & datnoids',
  waterTypes: ['Freshwater', 'Brackish'],
  aliases: ['Indian Tigerfish', 'Datnoid', 'Silver Tiger Perch', 'Coius polota', 'Datnioides polata'],
  summary: 'A large predatory tiger perch from India to Indonesia and New Guinea, occurring in brackish river mouths and coastal lagoons as well as freshwater above tidal influence.',
  caution: 'Research-incomplete specialist fish. Adult maximum is about 30 cm standard length; specialist guidance gives a 180 × 60 cm aquarium base. Predatory and unsuitable for small community tanks.',
  references: ['https://www.fishbase.se/summary/Datnioides-polota.html','https://www.aquaristatlas.com/oddballs/datnioides-polota/','https://www.seriouslyfish.com/species/datnioides-polota/'],
  researchNotes: ['FishBase records freshwater and brackish environments; lives in brackish large-river mouths/coastal lagoons and freshwater lakes/rivers above tidal influence.','Maximum size about 30 cm SL; natural diet includes fish, prawns, crabs and insect larvae.','Specialist aquarium guidance recommends a 180 × 60 cm minimum base and brackish conditions; the exact SG/ppt target is not specified.','Captive breeding, lifespan, social needs and South African legal status remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 55,
  imageStatus: 'no_match_found',
  imageNotes: 'Atlas photographs are copyrighted and used with permission; no separate AA reuse licence has been verified.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'polynemus-paradiseus',
  commonName: 'Paradise Threadfin',
  scientificName: 'Polynemus paradiseus',
  category: 'Fish',
  subcategory: 'Threadfins',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Paradise Fish', 'Polynemus aureus', 'Polynemus longifilis', 'Polynemus risua', 'Polynemus toposui'],
  summary: 'An estuarine threadfin from the eastern Indian Ocean and western Pacific that regularly enters freshwater during breeding season; feeds on crustaceans, small fish and benthic organisms.',
  caution: 'Research-incomplete large specialist fish. Reported maximum is around 30 cm, but the source length notation needs confirmation. Do not confuse the common name Paradise Fish with Macropodus opercularis.',
  references: ['https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Polynemus&SpeciesName=paradiseus','https://www.aquaristatlas.com/oddballs/polynemus-paradiseus/'],
  researchNotes: ['FishBase records freshwater, brackish and marine environments and describes the species as amphidromous; it regularly enters freshwater during breeding season.','Lives over sandy bottoms; natural diet includes crustaceans, small fish and benthic organisms.','Captive salinity schedule, group size, breeding details, lifespan and South African legal status remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 55,
  imageStatus: 'no_match_found',
  imageNotes: 'Atlas photographs are copyrighted and used with permission; no separate AA reuse licence has been verified.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'platystacus-cotylephorus',
  commonName: 'Banded Banjo Catfish',
  scientificName: 'Platystacus cotylephorus',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish'],
  aliases: ['Banded Banjo', 'Guitarrita'],
  summary: 'A secretive, nocturnal banjo catfish from northern South American estuaries, occurring mainly in brackish water but also recorded in freshwater.',
  caution: 'Research-incomplete specialist fish reaching about 31.8 cm standard length. Needs soft sand and calm shelter; small fish and shrimp may be eaten. Salt is not essential in captivity, and no universal salinity target is established.',
  references: ['https://www.fishbase.se/summary/Platystacus-cotylephorus.html','https://www.seriouslyfish.com/species/platystacus-cotylephorus/','https://www.sheddaquarium.org/animals/banded-banjo','https://www.aquariumglaser.de/en/10-catfishes/platystacus-cotylephorus-3/'],
  researchNotes: ['Occurs mainly in brackish estuarine and coastal waters, on soft bottoms near river mouths; freshwater records and movement into freshwater are also reported.','Maximum recorded size is approximately 31.8 cm SL. Specialist aquarium guidance gives a 120 × 30 cm base; treat this as a recommendation rather than a validated minimum.','Use soft sand, subdued light, leaf litter and smooth shelters. It is secretive by day and more active after dark.','Aquarium foods reported include bloodworm, earthworms, frozen meaty foods and sinking prepared foods. Small fish and shrimp may be eaten.','Females carry eggs attached to ventral cotylephores until hatching. Spawning is thought to occur in brackish water; captive breeding is not reliably established.','Captive lifespan, precise salinity target, medication sensitivities and South African legal status remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 56,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified reusable licence has been assigned.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'pseudomugil-cyanodorsalis',
  commonName: 'Neon Blue-eye',
  scientificName: 'Pseudomugil cyanodorsalis',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Blueback Blue-eye'],
  summary: 'A tiny shoaling blue-eye from northern Australian coastal mangroves and estuaries, naturally recorded from freshwater through marine and hypersaline conditions.',
  caution: 'Research-incomplete and easily outcompeted. Keep in a mature, stable, covered aquarium with small foods and carefully matched salinity; no single mandatory SG is established.',
  references: ['https://www.seriouslyfish.com/species/pseudomugil-cyanodorsalis/','https://www.fao.org/4/x2400e/x2400e05.pdf','https://aquainfo.nl/en/article/pseudomugil-cyanodorsalis-neon-blue-eye/','https://www.rainbowfish.angfa.org.au/keeping_and_caring/aquatic_plants.html'],
  researchNotes: ['Naturally associated with coastal mangrove creeks, swamps and estuaries; records range from pure freshwater to full marine and hypersaline waters. Some FAO records report 28–40‰.','Maximum recorded size is approximately 3.5 cm SL. A specialist aquarium source recommends a 45 × 30 cm base for a group.','One specialist captive-care source gives 21–31°C, pH 7.0–8.5, 10–25 dGH and SG 1.001–1.010; these are source-specific aquarium recommendations, not a universal wild or mandatory target.','Peaceful, timid and easily outcompeted; keep in a group of at least 8–10 and avoid large or boisterous tankmates. A tight lid is needed because it jumps.','A small planktivore taking zooplankton and tiny invertebrates. Offer suitably small live/frozen foods and finely crushed prepared foods.','Egg-scattering species; specialist guidance reports 14–21 day incubation and fry accepting Artemia nauplii and micro-worms. Adults may eat eggs and fry.','Captive lifespan and South African legal status remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 56,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified reusable licence has been assigned.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'pseudomugil-inconspicuus',
  commonName: 'Inconspicuous Blue-eye',
  scientificName: 'Pseudomugil inconspicuus',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Inconspicuous Blue Eye'],
  summary: 'A very small planktivorous blue-eye found in mangrove swamps and saline creeks, with freshwater adaptation also documented.',
  caution: 'Research-incomplete; rare in the aquarium hobby, delicate after collection and difficult to maintain. Not recommended for routine community stocking; exact captive water parameters and breeding protocol are unknown.',
  references: ['https://www.fishbase.se/summary/Pseudomugil-inconspicuus','https://www.fao.org/4/x2400e/x2400e05.pdf','https://www.rainbowfish.angfa.org.au/blue_eye_species/pseudomugil_inconspicuus.html','https://aquainfo.nl/en/article/pseudomugil-inconspicuus-inconspicuous-blue-eye/'],
  researchNotes: ['Found in mangrove swamps and saline creeks, including brackish and marine coastal waters; it adapts well to freshwater and may occur in large schools.','Usually no longer than approximately 3.5 cm.','A planktivorous species that is rare in the aquarium hobby and has proved delicate to maintain; captive breeding has not been reliably achieved.','No species-specific captive SG/ppt, temperature, pH, hardness, aquarium footprint or feeding schedule is verified. Do not copy Neon Blue-eye parameters.','Natural spawning is reported around the early wet season in its region, but detailed captive egg and fry care remains unresolved.','Not recommended as a routine home-aquarium community fish pending reliable captive husbandry evidence. South African legal status remains unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 56,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified reusable licence has been assigned.',
  status: 'Research candidate — not verified for stocking advice'
},

{
  id: 'ariopsis-seemanni',
  commonName: 'Colombian Shark Catfish',
  scientificName: 'Ariopsis seemanni',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Colombian Shark', 'Tete Sea Catfish', 'Silver-Tipped Shark', 'West American Cat Shark'],
  summary: 'A large eastern Pacific sea catfish associated with coastal estuaries and river mouths, with freshwater juvenile migration and marine adult habitat.',
  caution: 'Educational identification only, not a home-aquarium stocking suggestion. Adults reach about 44.4 cm TL, need exceptionally large facilities and marine conditions; juveniles use freshwater. Venomous fin spines pose a handling hazard.',
  references: ['https://www.fishbase.org/summary/13480','https://www.seriouslyfish.com/species/ariopsis-seemanni','https://www.scotcat.com/factsheets/ariopsis_seemanni.htm','https://fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Ariopsis&SpeciesName=seemanni&pda=1&sps='],
  researchNotes: ['Occurs around Pacific river mouths and coastal brackish/marine waters and also enters medium and large rivers. Juveniles move upstream into freshwater after male mouthbrooding; adults return toward coastal marine habitat.','Maximum published size is approximately 44.4 cm TL; specialist aquarium guidance describes adults around 35 cm SL and recommends a 240 × 60 cm base (~864 L).','Published environmental records include 22–26°C, pH 6.8–8.0 and 8–30 dH; these are not a single captive target. Adult marine conditions and juvenile freshwater use must be distinguished.','Large, active catfish requiring exceptional swimming space, strong filtration and oxygenation. Not suitable for ordinary community aquariums.','Males mouthbrood and carry young upstream into freshwater rivers. Captive breeding and fry-rearing protocols are not established.','Dorsal and pectoral spines are venomous and can cause painful injuries. Captive lifespan and South African legal status remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 57,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified reusable licence has been assigned.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'polynemus-multifilis',
  commonName: 'Elegant Paradise Fish',
  scientificName: 'Polynemus multifilis',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish'],
  aliases: ['Many-threadfin Paradise Fish'],
  summary: 'A large threadfin recorded from middle and lower river reaches and estuaries in Thailand and Indonesia.',
  caution: 'Educational research record only, not a home-aquarium stocking suggestion. Reaches about 28 cm SL, eats crustaceans and small fishes, and lacks reliable species-specific captive water and tank-size guidance.',
  references: ['https://www.fishbase.org/summary/14508','https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Polynemus&SpeciesName=multifilis&print=&sps='],
  researchNotes: ['Found in middle and lower reaches of larger rivers and in estuaries over sandy or muddy bottoms. Species records list freshwater and brackish environments.','Maximum published size is approximately 28 cm SL. A defensible aquarium footprint has not been established.','Wild diet includes crustaceans, small fishes and benthic organisms. Captive feeding method, frequency and nutritional balance are not established.','No dependable species-specific captive temperature, pH, hardness, salinity, flow, substrate or social requirements were found. Do not borrow data from other threadfin species.','Do not confuse this species with Paradise Threadfin (Polynemus paradiseus), which is a separate catalogue entry.','Captive lifespan, breeding details and South African legal status remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 57,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified reusable licence has been assigned.',
  status: 'Research candidate — not verified for stocking advice'
},

{
  id: 'bostrychus-sinensis',
  commonName: 'Four-eyed Sleeper',
  scientificName: 'Bostrychus sinensis',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Four Eyed Sleeper'],
  summary: 'A demersal Indo-Pacific sleeper found in inshore and estuarine waters, sometimes entering freshwater; reaches about 22 cm standard length.',
  caution: 'Research-incomplete predatory sleeper. Captive water targets, tank footprint, social behaviour and long-term care are not adequately established; not recommended for routine community stocking.',
  references: ['https://www.fishbase.org/summary/14480','https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156&genusname=Bostrychus&speciesname=sinensis','https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Four-eyed-Sleeper.pdf'],
  researchNotes: ['FishBase lists marine, brackish and freshwater environments and an amphidromous life history; it inhabits inshore waters and sometimes enters freshwater.','Maximum published size is approximately 22 cm SL.','Wild diet includes crustaceans and small fishes. Captive feeding method, frequency and prepared-food acceptance remain unresolved.','Species-specific captive temperature, pH, hardness, salinity, aquarium footprint, social behaviour and breeding protocol have not been verified.','Not recommended for routine community stocking because it is a substantial predator and lifelong captive-care evidence is sparse. South African legal status remains unverified.'],
  reviewedOn: '2026-12-27',
  batch: 58,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified reusable licence has been assigned.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'butis-butis',
  commonName: 'Duckbill Sleeper',
  scientificName: 'Butis butis',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish'],
  aliases: ['Crazy Fish', 'Crocodile Fish', 'Upside-down Sleeper'],
  summary: 'A nocturnal, territorial ambush predator of Indo-Pacific estuaries, lagoons and mangroves that also enters tidal freshwater rivers.',
  caution: 'Specialist brackish predator best kept singly. Small fish and invertebrates are prey; only consider robust, non-territorial tankmates too large to swallow.',
  references: ['https://www.seriouslyfish.com/species/butis-butis/'],
  researchNotes: ['Naturally inhabits coastal brackish estuaries, lagoons and mangroves and can enter tidal freshwater rivers.','Maximum published size is approximately 12 cm SL. Specialist aquarium guidance gives a 75 × 30 cm base for one specimen.','Published aquarium guidance: 22–27°C, pH 7.0–8.5 and 10–20 dGH. Brackish water is preferred; no mandatory exact SG target is established.','Nocturnal ambush predator, territorial and generally best kept singly. Small fish and invertebrates are prey.','Aquarium foods include prawn, mussel, squid, chironomid larvae, Artemia and Mysis. Avoid mammal/bird meat and feeder fish.','Aquarium breeding is not thought to have occurred; captive lifespan and South African legal status remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 58,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified reusable licence has been assigned.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'eleotris-fusca',
  commonName: 'Dusky Sleeper',
  scientificName: 'Eleotris fusca',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Batingulo', 'Mulug'],
  summary: 'A large Indo-West Pacific sleeper whose adults inhabit freshwater, lagoons and estuaries, while juveniles use more saline mangrove areas and larvae disperse through marine waters.',
  caution: 'Research-incomplete carnivorous sleeper reaching about 26 cm total length. No reliable captive tank footprint or numeric water targets are established; not recommended for routine community stocking.',
  references: ['https://www.fishbase.org/summary/Eleotris-fusca','https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=540&genusname=Eleotris&speciesname=fusca'],
  researchNotes: ['Adults inhabit lagoons, estuaries and freshwater lower streams, usually over mud; juveniles are mainly found among mangrove roots in more saline lagoon and estuary areas. Larvae have a marine dispersal phase.','Maximum published size is approximately 26 cm TL. Distribution extends through the Indo-West Pacific, with east African coastal records south to the Transkei.','Carnivorous; captive diet and feeding schedule are not established.','Wild spawning occurs on submerged plants with small leaves. Females tend and fan eggs until hatching and loosely guard fry for a few days; captive breeding protocol remains unknown.','Species-specific captive water parameters, adult footprint, social behaviour, lifespan and South African legal/collection status remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 58,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified reusable licence has been assigned.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'mugilogobius-tigrinus',
  commonName: 'Tiger Dwarf Goby',
  scientificName: 'Mugilogobius tigrinus',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Brackish'],
  aliases: ['Tiger Goby'],
  summary: 'A tiny goby from shallow mangrove creeks and pools in Southeast Asia, naturally associated with brackish water.',
  caution: 'Research-incomplete. Captive breeding has been achieved, but long-term salinity targets, minimum footprint and full feeding protocol need more independent verification.',
  references: ['https://www.fishbase.se/summary/Mugilogobius-tigrinus','https://www.ciba.res.in/events/icar-ciba-has-developed-breeding-and-seed-production-protocols-for-two-high-value-brackishwater-ornamental-fish-species-tiger-dwarf-goby-and-chiseltooth-goby-under-captivity/','https://mcmerwe.co.za/shop/tiger-goby-mugilogobius-tigrinus/','https://eng.reeflex.net/tiere/5234_Mugilogobius_tigrinus.htm'],
  researchNotes: ['FishBase reports approximately 2.25 cm SL and a natural range including peninsular Thailand, Malaysia and Singapore; shallow small mangrove creeks and pools are recorded habitat.','A South African specialist retailer reports approximately 2.5 cm and captive maintenance in hard alkaline freshwater or low brackish water; this is captive tolerance, not evidence of a natural freshwater population or universal SG target.','A captive hatchery programme achieved maturation, substrate spawning and seed production; parental care and approximately 500–750 eggs per spawning are reported.','Small live/frozen foods such as newly hatched brine shrimp and tiny zooplankton are appropriate trial foods; exact long-term diet and prepared-food acceptance need verification.','No exact-identity reusable image has been cleared. South African legal/import status remains unverified.'],
  reviewedOn: '2026-12-27',
  batch: 59,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified AA reuse licence has been cleared.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'mangarinus-waterousi',
  commonName: 'Chiseltooth Goby',
  scientificName: 'Mangarinus waterousi',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Bia'],
  summary: 'A small amphidromous goby associated with mangroves and coastal waters of the western Pacific.',
  caution: 'Research-incomplete. Hatchery breeding has been achieved, but home-aquarium water targets, feeding and social requirements remain poorly documented.',
  references: ['https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=608&genusname=Mangarinus&print=1&speciesname=waterousi','https://www.ciba.res.in/events/icar-ciba-has-developed-breeding-and-seed-production-protocols-for-two-high-value-brackishwater-ornamental-fish-species-tiger-dwarf-goby-and-chiseltooth-goby-under-captivity/'],
  researchNotes: ['FishBase reports about 4.8 cm SL and records freshwater, brackish and marine environments; the type locality is a mangrove swamp and the life history is listed as amphidromous.','Hatchery maturation, breeding and seed production have been achieved. It is a substrate spawner with parental care; reported fecundity is approximately 800–1,000 eggs per spawning.','Species-specific captive temperature, pH, hardness, salinity, feeding and social requirements are not established. Do not copy Tiger Dwarf Goby values.','No exact-identity reusable image has been cleared. South African legal/import status remains unverified.'],
  reviewedOn: '2026-12-27',
  batch: 59,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified AA reuse licence has been cleared.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'butis-koilomatodon',
  commonName: 'Mud Sleeper',
  scientificName: 'Butis koilomatodon',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Mud Gudgeon'],
  summary: 'A small predatory sleeper of Indo-Pacific tidal estuaries, with records across fresh, brackish and marine environments.',
  caution: 'Research-incomplete specialist predator. It may consume small fish and shrimp and can be quarrelsome toward conspecifics; no universal captive salinity target is established.',
  references: ['https://www.fishbase.org/summary/Butis-koilomatodon.html','https://www.aquariumglaser.de/en/25-perchlike-fishes/25f-perchlike-fishes-6-gobies/butis_koilomatodon_en/','https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/eleotridae/02.html'],
  researchNotes: ['FishBase reports a maximum of about 10.7 cm TL; a museum account records 7.5 cm. It occurs in tidal estuaries and has freshwater, brackish and marine records.','A specialist aquarium source reports about 8 cm, quarrelsome behaviour toward conspecifics and predation on small fish and shrimp. It accepts frozen Artemia and bloodworm.','The same aquarium source suggests 5–10 g/L salt for long-term care; this is source-specific advice, not a verified universal requirement.','Captive breeding, lifespan and species-specific temperature, pH, hardness and minimum aquarium footprint remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 59,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified AA reuse licence has been cleared.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'pseudogobius-javanicus',
  commonName: 'Java Fat-nose Goby',
  scientificName: 'Pseudogobius javanicus',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Brackish'],
  aliases: ['Javanese Fat-nose Goby'],
  summary: 'A small goby commonly observed in mangroves and tidal estuaries over sandy-mud bottoms.',
  caution: 'Research-incomplete. Captive salinity, group size, diet and breeding are not established; do not borrow husbandry values from other Pseudogobius species.',
  references: ['https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/gobiidae/84.html','https://www.wildsingapore.com/wildfacts/vertebrates/fish/gobiidae/javanicus.htm'],
  researchNotes: ['A museum account reports about 3.4 cm SL and records the species in tidal estuaries, especially mangrove areas with sandy-mud bottoms.','Field observations report adults in sea, estuaries and rivers and lengths up to about 6 cm; length conventions and sources differ.','Wild diet includes small fishes and invertebrates. Species-specific captive feeding, water targets, social behaviour and breeding remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 59,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified AA reuse licence has been cleared.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'ambassis-gymnocephalus',
  commonName: 'Bald Glassy',
  scientificName: 'Ambassis gymnocephalus',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Bald Glassy Perchlet'],
  summary: 'A coastal glassfish found in shallow waters, estuaries and tidal creeks across the Indo-West Pacific, including South Africa.',
  caution: 'Research-incomplete. Reaches about 16 cm TL and feeds on crustaceans and small fish; not a nano or routine small-community species.',
  references: ['https://www.fishbase.org/summary/Ambassis-gymnocephalus.html','https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/chandidae/01.html'],
  researchNotes: ['FishBase reports a maximum of about 16 cm TL, freshwater/brackish/marine occurrence and an African distribution extending south to Algoa Bay.','Occurs in shallow water and estuaries and may enter lower river reaches. Freshwater tolerance is reported only within a narrow temperature range around 23–26°C.','Feeds mainly at night on crustaceans and also takes small fishes, eggs and larvae in estuaries.','No reliable aquarium footprint, group size, prepared-food acceptance, captive breeding or complete water-parameter profile was found.'],
  reviewedOn: '2026-12-27',
  batch: 59,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified AA reuse licence has been cleared.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'ambassis-nalua',
  commonName: 'Scalloped Perchlet',
  scientificName: 'Ambassis nalua',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Scalloped Glassfish'],
  summary: 'An amphidromous glassfish usually found in brackish bays and estuaries, entering freshwater and mangrove-lined tidal creeks.',
  caution: 'Research-incomplete. Natural habitat is documented, but captive water targets, group behaviour, diet and breeding need species-specific research.',
  references: ['https://www.fishbase.org/summary/Ambassis-nalua.html','https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Ambassis&SpeciesName=nalua&print=&sps='],
  researchNotes: ['FishBase reports a maximum of about 12.5 cm TL and a distribution from India to New Guinea and Australia.','Usually found in brackish bays and estuaries, entering freshwater and mangrove-lined tidal creeks; freshwater, brackish and marine environments are recorded.','No dependable species-specific captive temperature, pH, hardness, salinity, diet, group size or breeding protocol was found.'],
  reviewedOn: '2026-12-27',
  batch: 59,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified AA reuse licence has been cleared.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'ambassis-macracanthus',
  commonName: 'Estuarine Glass Perchlet',
  scientificName: 'Ambassis macracanthus',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Estuarine Glassfish'],
  summary: 'A coastal glass perchlet of brackish estuaries and lower freshwater streams in Southeast Asia and nearby regions.',
  caution: 'Research-incomplete. Maximum published size is about 10.5 cm SL; captive water targets, feeding and social requirements are not established.',
  references: ['https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Ambassis&SpeciesName=macracanthus&print=&sps=','https://www.fishbase.se/summary/Ambassis-macracanthus'],
  researchNotes: ['FishBase reports a maximum of about 10.5 cm SL and records freshwater, brackish and marine environments.','Inhabits brackish estuaries and lower reaches of freshwater streams, usually within about 10 km of the sea. Distribution includes Indonesia to Papua New Guinea, with additional reports from India and the Philippines.','Species-specific aquarium temperature, pH, hardness, salinity, group behaviour, diet and breeding remain unresolved.'],
  reviewedOn: '2026-12-27',
  batch: 59,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified AA reuse licence has been cleared.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'acentrogobius-viridipunctatus',
  commonName: 'Spotted Green Goby',
  scientificName: 'Acentrogobius viridipunctatus',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Palo'],
  summary: 'A coastal goby of estuaries, lagoons and tidal waters, especially brackish Mekong delta habitats.',
  caution: 'Research-incomplete. Reaches about 16.5 cm TL and has little verified aquarium husbandry information; not recommended for routine community stocking.',
  references: ['https://www.fishbase.org/summary/15776','https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Acentrogobius&pda=1&print=&speciesname=viridipunctatus','https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/gobiidae/05.html'],
  researchNotes: ['FishBase reports a maximum of about 16.5 cm TL and an Indo-West Pacific distribution from East Africa to Japan and New Guinea.','Occurs primarily in brackish tidal waters of the Mekong delta and in coastal estuaries, lagoons and bays with sandy-mud bottoms; freshwater records and an amphidromous life history are reported.','A museum account reports about 12 cm SL. Captive diet, minimum footprint, water targets, social behaviour and breeding are not established.'],
  reviewedOn: '2026-12-27',
  batch: 59,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified AA reuse licence has been cleared.',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'ambassis-natalensis',
  commonName: 'Slender Glassy',
  scientificName: 'Ambassis natalensis',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Freshwater', 'Brackish', 'Marine'],
  aliases: ['Natal Glassy'],
  summary: 'A southern African coastal glassfish recorded along the east coast from KwaZulu-Natal south to Algoa Bay.',
  caution: 'Research-incomplete. Freshwater, brackish and marine records exist, but species-specific captive husbandry and local collection permissions have not been established.',
  references: ['https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Ambassis&SpeciesName=natalensis&print=&sps=','https://www.fishbase.org/summary/Ambassis-natalensis'],
  researchNotes: ['FishBase reports a maximum of about 10 cm SL and a South African east-coast distribution from KwaZulu-Natal south to Algoa Bay.','Freshwater, brackish and marine environments are recorded; habitat and salinity use by life stage and locality need further review.','Species-specific captive temperature, pH, hardness, salinity, diet, group behaviour, aquarium footprint and breeding are not established.','South African occurrence does not grant collection permission; local collection, possession and transport rules must be checked.'],
  reviewedOn: '2026-12-27',
  batch: 59,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified AA reuse licence has been cleared.',
  status: 'Research candidate — not verified for stocking advice'
},


{
  id: 'neovespicula-depressifrons',
  commonName: 'Leaf Goblinfish',
  scientificName: 'Neovespicula depressifrons',
  category: 'Fish',
  subcategory: 'Other brackish fish',
  waterTypes: ['Brackish', 'Marine'],
  aliases: ['Freshwater Waspfish', 'Butterfly Goby', 'Freshwater Lionfish'],
  summary: 'A small coastal waspfish from Indo-West Pacific brackish and marine habitats; juveniles have also been recorded in freshwater.',
  caution: 'Research-incomplete venomous-spined ambush predator. Long-term salinity, minimum footprint and captive husbandry remain unresolved; not suitable for routine community stocking.',
  references: ['https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=42557','https://www.fishbase.se/summary/Neovespicula-depressifrons','https://www.practicalfishkeeping.co.uk/features/leaf-goblinfish-neovespicula-depressifrons/','https://www.aquariumglaser.de/en/fisharchive/neovespicula-depressifrons-4/'],
  researchNotes: ['Accepted identity is Neovespicula depressifrons (Richardson, 1848), family Tetrarogidae; it is a waspfish, not a true goby or lionfish.','Natural range includes Indonesia, New Guinea and the Philippines. Coastal brackish and marine habitats are documented; freshwater records are associated with juveniles and do not establish long-term freshwater suitability.','Maximum published size is about 10 cm TL. One aquarium account reports 1–2 ppt for its specimens, while another specialist source recommends brackish or marine water; no universal salinity target is established.','Demersal ambush predator that may eat small fish. Venom glands occur at the bases of some spines; handling and netting require care.','No exact-identity reusable image has been cleared. South African legal/import status remains unverified.'],
  reviewedOn: '2026-12-27',
  batch: 58,
  imageStatus: 'no_match_found',
  imageNotes: 'No exact-identity image with a verified AA reuse licence has been cleared.',
  status: 'Research candidate — not verified for stocking advice'
},

{
  id: 'clibanarius-tricolor',
  commonName: 'Blue-legged hermit crab',
  scientificName: 'Clibanarius tricolor',
  category: 'Crustaceans',
  subcategory: 'Hermit crabs',
  waterTypes: ['Marine'],
  aliases: ['Tricolor hermit crab', 'Blue-leg hermit crab', 'Blue-knee hermit crab'],
  summary: 'Small western Atlantic hermit crab that scavenges algae and detritus on shallow reefs and rocky habitats.',
  caution: 'Requires suitable empty shells as it grows. Hermit crabs may kill or displace snails to obtain shells; do not label universally reef-safe or harmless to other small invertebrates.',
  sourceUrl: 'https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23',
  batch: 60,
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'paguristes-cadenati',
  commonName: 'Scarlet reef hermit crab',
  scientificName: 'Paguristes cadenati',
  category: 'Crustaceans',
  subcategory: 'Hermit crabs',
  waterTypes: ['Marine'],
  aliases: ['Scarlet leg hermit crab', 'Red-legged hermit crab', 'Red reef hermit crab'],
  summary: 'Small western Atlantic reef hermit crab and scavenger that feeds on detritus and algae.',
  caution: 'Needs a range of appropriately sized empty shells. Some aquarium sources report attacks on snails or other hermits for shells; compatibility varies and should not be assumed.',
  sourceUrl: 'https://www.aquarium.org/animals/red-reef-hermit-crab/',
  batch: 60,
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'ciliopagurus-strigatus',
  commonName: 'Halloween hermit crab',
  scientificName: 'Ciliopagurus strigatus',
  category: 'Crustaceans',
  subcategory: 'Hermit crabs',
  waterTypes: ['Marine'],
  aliases: ['Striped hermit crab', 'Orange-legged hermit crab', 'Trizopagurus strigatus', 'Triptopagurus strigatus'],
  summary: 'Tropical Indo-Pacific hermit crab associated with reef and coral-rubble habitats; recognised by strong red and yellow banding.',
  caution: 'Provide suitable empty shells with narrow apertures and more than one size. A taxonomic species-complex has been described; confirm identity from diagnostic features rather than colour alone.',
  sourceUrl: 'https://www.surg.org.au/species/ciliopagurus-strigatus-herbst-1804/',
  batch: 60,
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'mithraculus-sculptus',
  commonName: 'Emerald crab',
  scientificName: 'Mithraculus sculptus',
  category: 'Crustaceans',
  subcategory: 'Marine crabs',
  waterTypes: ['Marine'],
  aliases: ['Green clinging crab', 'Mithrax crab', 'Jade crab'],
  summary: 'Western Atlantic crab found on algae-covered rock and rubble; consumes algae but is omnivorous.',
  caution: 'Not reliably herbivorous or universally reef-safe. Larger individuals may prey on small fish or other aquarium animals, especially when natural food is scarce.',
  sourceUrl: 'https://www.tfhmagazine.com/articles/saltwater/mithraculus-mithrax-sculptus',
  batch: 60,
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'lybia-tessellata',
  commonName: 'Boxer crab',
  scientificName: 'Lybia tessellata',
  category: 'Crustaceans',
  subcategory: 'Marine crabs',
  waterTypes: ['Marine'],
  aliases: ['Mosaic boxer crab', 'Pom-pom crab'],
  summary: 'Small tropical Indo-Pacific crab that carries small sea anemones in its claws and uses them while foraging and defending itself.',
  caution: 'Its anemone association is central to its natural behaviour. Do not assume it can be kept without suitable host access or that an arbitrary anemone species is interchangeable.',
  sourceUrl: 'https://www.surg.org.au/species/lybia-tessellata-latreille-1812/',
  batch: 60,
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'stenorhynchus-seticornis',
  commonName: 'Yellowline arrow crab',
  scientificName: 'Stenorhynchus seticornis',
  category: 'Crustaceans',
  subcategory: 'Marine crabs',
  waterTypes: ['Marine'],
  aliases: ['Arrow crab', 'Yellowline arrow crab'],
  summary: 'Caribbean reef crab with a narrow triangular body and very long, slender legs.',
  caution: 'Predatory behaviour and compatibility with small shrimp, worms and other invertebrates need species-specific verification. Do not describe it as a harmless clean-up crab.',
  sourceUrl: 'https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?epi=7&id=6440',
  batch: 60,
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'neopetrolisthes-maculatus',
  commonName: 'Anemone porcelain crab',
  scientificName: 'Neopetrolisthes maculatus',
  category: 'Crustaceans',
  subcategory: 'Porcelain crabs',
  waterTypes: ['Marine'],
  aliases: ['Spotted porcelain crab', 'Anemone crab', 'Neopetrolisthes ohshimai', 'Porcelain anemone crab', 'Spotted anemone crab'],
  summary: 'Porcelain crab that lives on or around large sea anemones and filter-feeds by sweeping suspended particles from the water.',
  caution: 'Host-anemone association and territorial behaviour are important. A source reports a single pair per host; do not assume it can be maintained as a free-living scavenger or in groups.',
  sourceUrl: 'https://museum.wa.gov.au/explore/blogs/andrew-hosie/creature-feature-neopetrolisthes-maculatus/index.html',
  batch: 60,
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'alpheus-bellulus',
  commonName: 'Tiger pistol shrimp',
  scientificName: 'Alpheus bellulus',
  category: 'Crustaceans',
  subcategory: 'Pistol shrimp',
  waterTypes: ['Marine'],
  aliases: ['Tiger snapping shrimp', 'Pretty snapping shrimp'],
  summary: 'Indo-Pacific burrowing snapping shrimp that forms associations with certain gobies; documented from Sodwana Bay, South Africa.',
  caution: 'Gobies are not interchangeable partners: pairing is species-specific and not guaranteed. Provide a secure burrowing substrate and avoid assuming every Alpheus species is goby-symbiotic.',
  sourceUrl: 'https://www.tfhmagazine.com/articles/saltwater/pistol-shrimps-and-gobies-perfect-partners-full-article',
  batch: 60,
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'alpheus-randalli',
  commonName: "Randall's pistol shrimp",
  scientificName: 'Alpheus randalli',
  category: 'Crustaceans',
  subcategory: 'Pistol shrimp',
  waterTypes: ['Marine'],
  aliases: ['Randall pistol shrimp', 'Red-banded pistol shrimp'],
  summary: 'Small Indo-Pacific snapping shrimp known for burrow-sharing associations with selected watchman and shrimp-goby species.',
  caution: 'Do not assume it will pair with every goby. Research the exact goby species and provide a stable burrowing area; some Alpheus species are not fish symbionts.',
  sourceUrl: 'https://www.practicalfishkeeping.co.uk/features/special-relationships-keeping-pistol-shrimps-and-gobies/',
  batch: 60,
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'odontodactylus-scyllarus',
  commonName: 'Peacock mantis shrimp',
  scientificName: 'Odontodactylus scyllarus',
  category: 'Crustaceans',
  subcategory: 'Mantis shrimp',
  waterTypes: ['Marine'],
  aliases: ['Harlequin mantis shrimp', 'Peacock mantis'],
  summary: 'Large Indo-Pacific reef-associated stomatopod that excavates a burrow and hunts hard-shelled prey.',
  caution: 'Solitary, territorial predator that can kill fish and invertebrates. Requires a dedicated, secure species-specific system; do not recommend mixed community stocking. Use caution during tank maintenance.',
  sourceUrl: 'https://www.montereybayaquarium.org/animals/the-ocean/animals-a-to-z/peacock-mantis-shrimp',
  batch: 60,
  status: 'Research candidate — not verified for stocking advice'
},


  {
    id: 'calcinus-elegans',
    commonName: 'Electric blue hermit crab',
    scientificName: 'Calcinus elegans',
    category: 'Crustaceans',
    subcategory: 'Hermit crabs',
    waterTypes: ['Marine'],
    aliases: ['Blue knuckle hermit crab', 'Blue-kneed hermit crab', 'Electric blue hermit'],
    summary: 'Indo-Pacific hermit crab recognised by its vivid blue legs and orange antennae; grazes algae and scavenges on reef-associated substrates.',
    caution: 'Needs appropriately sized spare shells as it grows. It may kill snails or other hermits for shells and can take coral tissue or small animals when food is scarce; do not call it universally reef-safe.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=208679&p=taxdetails',
    batch: 61,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'enoplometopus-debelius',
    commonName: "Debelius' reef lobster",
    scientificName: 'Enoplometopus debelius',
    category: 'Crustaceans',
    subcategory: 'Reef lobsters',
    waterTypes: ['Marine'],
    aliases: ['Polka-dot reef lobster', 'Pink-spotted reef lobster', 'Violet-spotted reef lobster'],
    summary: 'Indo-West Pacific reef lobster that shelters in rocky reef crevices and hunts or scavenges mainly after dark.',
    caution: 'A territorial carnivore, not a community clean-up animal. It may take small fish and invertebrates; keep singly unless a genuine compatible pair is established and provide a secure cave.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=382834&p=taxdetails',
    batch: 61,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'enoplometopus-occidentalis',
    commonName: 'Red Hawaiian reef lobster',
    scientificName: 'Enoplometopus occidentalis',
    category: 'Crustaceans',
    subcategory: 'Reef lobsters',
    waterTypes: ['Marine'],
    aliases: ['Hairy reef lobster', 'Hawaiian reef lobster', 'Red reef lobster'],
    summary: 'Indo-Pacific reef lobster that uses caves and rocky shelter and is largely nocturnal.',
    caution: 'May prey on small fish and invertebrates and is territorial toward other reef lobsters. Do not treat it as a peaceful community species; confirm exact identity because reef-lobster trade labels can be broad.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=210068&p=taxdetails',
    batch: 61,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'lysmata-grabhami',
    commonName: 'Atlantic cleaner shrimp',
    scientificName: 'Lysmata grabhami',
    category: 'Crustaceans',
    subcategory: 'Cleaner shrimp',
    waterTypes: ['Marine'],
    aliases: ['Candy cane cleaner shrimp', 'Atlantic white-striped cleaner shrimp', 'Red-backed cleaner shrimp'],
    summary: 'Atlantic reef shrimp that establishes cleaning stations and removes material from visiting fish; closely resembles some other cleaner shrimp in the aquarium trade.',
    caution: 'Do not confuse it with Lysmata amboinensis or assume identical social behaviour. Cleaning activity does not replace quarantine or disease treatment; exact group size and captive-bred availability remain unverified.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=107524&p=taxdetails',
    batch: 61,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'lysmata-kuekenthali',
    commonName: "Kuekenthal's cleaner shrimp",
    scientificName: 'Lysmata kuekenthali',
    category: 'Crustaceans',
    subcategory: 'Cleaner shrimp',
    waterTypes: ['Marine'],
    aliases: ["Kuekenthal's peppermint shrimp", 'Striped cleaner shrimp', 'Red-striped shrimp'],
    summary: 'Indo-Pacific red-striped cleaner shrimp that scavenges and is reported to consume some Aiptasia anemones.',
    caution: 'Aiptasia consumption is not guaranteed and should not be promised as pest control. Distinguish it from Lysmata wurdemanni and other peppermint-shrimp trade lookalikes before assigning care or compatibility advice.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=515372&p=taxdetails',
    batch: 61,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'ancylomenes-pedersoni',
    commonName: "Pederson's cleaner shrimp",
    scientificName: 'Ancylomenes pedersoni',
    category: 'Crustaceans',
    subcategory: 'Cleaner shrimp',
    waterTypes: ['Marine'],
    aliases: ['Pederson anemone shrimp', 'Pederson cleaning shrimp', 'Periclimenes pedersoni', 'Periclimenes anthophilus'],
    summary: 'Small western Atlantic cleaner shrimp that lives in close association with sea anemones, especially the corkscrew anemone, and services visiting fish.',
    caution: 'Its anemone relationship is an important part of its natural history. Confirm a suitable host and do not treat its cleaning behaviour as a replacement for fish quarantine or disease treatment.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=514493&p=taxdetails',
    batch: 61,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'hymenocera-picta',
    commonName: 'Harlequin shrimp',
    scientificName: 'Hymenocera picta',
    category: 'Crustaceans',
    subcategory: 'Other marine shrimp',
    waterTypes: ['Marine'],
    aliases: ['Painted harlequin shrimp', 'Harlequin prawn', 'Hymenocera elegans'],
    summary: 'Indo-Pacific ornamental shrimp with a highly specialised diet of sea stars; it is a predator, not a general reef scavenger.',
    caution: 'Do not add to a mixed reef or community tank without a sustainable, appropriate sea-star food source. It can kill its prey and quickly exhaust a limited supply; long-term feeding needs careful planning.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=210554&p=taxdetails',
    batch: 61,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'rhynchocinetes-durbanensis',
    commonName: 'Durban dancing shrimp',
    scientificName: 'Rhynchocinetes durbanensis',
    category: 'Crustaceans',
    subcategory: 'Other marine shrimp',
    waterTypes: ['Marine'],
    aliases: ['Durban hinge-beak shrimp', 'Durban shrimp', 'Camelback shrimp', 'Dancing shrimp'],
    summary: 'Marine shrimp recorded from Southeast Africa through the Indo-Pacific; nocturnal and commonly shelters in rocky crevices and reef overhangs.',
    caution: 'Aquarium references report feeding on coral polyps, so it is not a dependable reef-safe cleaner. Verify the individual’s identity and monitor coral and other invertebrates closely.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=212926&p=taxdetails',
    batch: 61,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'saron-marmoratus',
    commonName: 'Common marble shrimp',
    scientificName: 'Saron marmoratus',
    category: 'Crustaceans',
    subcategory: 'Other marine shrimp',
    waterTypes: ['Marine'],
    aliases: ['Marble shrimp', 'Common marbled shrimp'],
    summary: 'Nocturnal Indo-Pacific shrimp that shelters in coral rubble and rocky reef holes and emerges after dark to forage.',
    caution: 'WoRMS notes a species-complex issue around this name. Aquarium references report coral-polyps in its diet, so it should not be labelled reef-safe; confirm identification and feed appropriately.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=210450&p=taxdetails',
    batch: 61,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'stenopus-tenuirostris',
    commonName: 'Blue boxer shrimp',
    scientificName: 'Stenopus tenuirostris',
    category: 'Crustaceans',
    subcategory: 'Boxer shrimp',
    waterTypes: ['Marine'],
    aliases: ['Blue-banded boxer shrimp', 'Blue-banded coral shrimp'],
    summary: 'Small Indo-Pacific boxer shrimp with distinctive blue-violet colouring and banded markings; a less frequently encountered relative of the banded coral shrimp.',
    caution: 'Species-specific aquarium evidence is limited. Do not copy all Stenopus hispidus care assumptions; monitor aggression toward other Stenopus and small shrimp, and verify identification from diagnostic features.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=210368&p=taxdetails',
    batch: 61,
    status: 'Research candidate — not verified for stocking advice'
  },

{
  id: 'stenopus-scutellatus',
  commonName: 'Golden coral shrimp',
  scientificName: 'Stenopus scutellatus',
  category: 'Crustaceans',
  subcategory: 'Boxer shrimp',
  waterTypes: ['Marine'],
  aliases: ['Yellowbanded coral shrimp', 'Caribbean boxer shrimp'],
  summary: 'Small western Atlantic cleaner shrimp that shelters in reef crevices and advertises cleaning services with long antennae.',
  caution: 'Do not transfer all care details from Stenopus hispidus. Long-term captive husbandry evidence is limited and sources differ on its suitability for home aquaria.',
  sourceUrl: 'https://doris.ffessm.fr/Especes/Stenopus-scutellatus-Crevette-doree-2929',
  batch: 61,
  status: 'Research candidate — not verified for stocking advice'
},


  {
    id: 'calcinus-tibicen',
    commonName: 'Orange-claw hermit crab',
    scientificName: 'Calcinus tibicen',
    category: 'Crustaceans',
    subcategory: 'Hermit crabs',
    waterTypes: ['Marine'],
    aliases: ['Orange claw hermit crab', 'Orange-clawed hermit crab', 'Calcinus formosus', 'Calcinus sulcatus', 'Cancer tibicen', 'Pagurus sulcatus'],
    summary: 'Western Atlantic reef hermit crab with orange antennae and claws; grazes microalgae, macroalgae and decomposing material.',
    caution: 'Needs spare shells in several suitable sizes. It may fight other hermits for shells and can injure snails; do not assume all clean-up-crew hermits are harmless.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=367457&p=taxdetails',
    batch: 62,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'enoplometopus-daumi',
    commonName: "Daum's reef lobster",
    scientificName: 'Enoplometopus daumi',
    category: 'Crustaceans',
    subcategory: 'Reef lobsters',
    waterTypes: ['Marine'],
    aliases: ["Daum's reef lobster", 'Purple reef lobster'],
    summary: 'Indo-Pacific reef lobster that shelters in rock cavities and is mainly active after dark; a documented marine-aquarium species.',
    caution: 'Carnivorous and territorial. It may bother small invertebrates and needs a secure hiding place during moulting; copper-based medications are unsafe for crustaceans.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=382833&p=taxdetails',
    batch: 62,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'stenopus-pyrsonotus',
    commonName: 'Ghost boxer shrimp',
    scientificName: 'Stenopus pyrsonotus',
    category: 'Crustaceans',
    subcategory: 'Boxer shrimp',
    waterTypes: ['Marine'],
    aliases: ['Ghost boxing shrimp', 'Cave shrimp'],
    summary: 'Shy Indo-West Pacific boxer shrimp with pale arms, usually found in deeper reef caves and rock crevices; occasionally encountered in the aquarium trade.',
    caution: 'Can be aggressive toward other shrimp and small crustaceans, including hermits. Keep singly or as a confirmed compatible pair; provide secure cave shelter and do not assume it will tolerate cleaner shrimp.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=210367&p=taxdetails',
    batch: 62,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'stenopus-cyanoscelis',
    commonName: 'Yellow-banded coral shrimp',
    scientificName: 'Stenopus cyanoscelis',
    category: 'Crustaceans',
    subcategory: 'Boxer shrimp',
    waterTypes: ['Marine'],
    aliases: ['Blue-leg gold-banded coral shrimp', 'Yellow banded boxer shrimp'],
    summary: 'Small, shy Indo-West Pacific boxer shrimp that shelters in caves and deeper rock crevices; occasionally seen in the aquarium trade.',
    caution: 'Aquarium sources warn of aggression toward other ornamental shrimp and hermit crabs. Keep singly or in a genuine mated pair and provide meaty foods; do not mix casually with other shrimp.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=210365&p=taxdetails',
    batch: 62,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'lysmata-boggessi',
    commonName: 'Florida peppermint shrimp',
    scientificName: 'Lysmata boggessi',
    category: 'Crustaceans',
    subcategory: 'Peppermint shrimp',
    waterTypes: ['Marine'],
    aliases: ['Peppermint shrimp', 'Caribbean peppermint shrimp'],
    summary: 'Western Atlantic peppermint shrimp and a major species in the ornamental trade; it is often confused with Lysmata wurdemanni and other similar shrimp.',
    caution: 'A peer-reviewed market study found substantial species misidentification. Confirm identity before assigning care. Aiptasia consumption is reported but should not be guaranteed, and it does not replace normal feeding or fish quarantine.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=421779&p=taxdetails',
    batch: 62,
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'lysmata-seticaudata',
    commonName: 'Mediterranean cleaner shrimp',
    scientificName: 'Lysmata seticaudata',
    category: 'Crustaceans',
    subcategory: 'Cleaner shrimp',
    waterTypes: ['Marine'],
    aliases: ['Monaco cleaner shrimp', 'Monaco shrimp', 'Mediterranean rock shrimp', 'Lysmata aberrans'],
    summary: 'Mediterranean and eastern Atlantic cleaner shrimp that scavenges and is reported to consume Aiptasia; it has been captive-cultured for the ornamental trade.',
    caution: 'Do not assume tropical cleaner-shrimp temperature requirements. Its Mediterranean origin means temperature suitability needs species-specific confirmation; captive production and availability vary, and Aiptasia control is not guaranteed.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=107528&p=taxdetails',
    batch: 62,
    status: 'Research candidate — not verified for stocking advice'
  },

  
  
  
  
  
  {
    id: 'gnathophyllum-americanum', commonName: "Bumblebee shrimp", scientificName: 'Gnathophyllum americanum',
    category: 'Crustaceans', subcategory: 'Other marine shrimp', waterTypes: ['Marine'],
    aliases: ["Striped bumblebee shrimp"], summary: "Small marine shrimp included in specialist marine-aquarium invertebrate selections.", caution: "Species-specific long-term diet and captive-care evidence is limited. Do not assign generic cleaner-shrimp feeding or reef-safety claims.",
    sourceUrl: "https://www.tropicalmarinecentre.com/de/downloads/files/instructions/The%20Next%20Wave%2060/NW_60_85_INSTRUCTION_WEB_V07.pdf", batch: 63, references: ["https://www.tropicalmarinecentre.com/de/downloads/files/instructions/The%20Next%20Wave%2060/NW_60_85_INSTRUCTION_WEB_V07.pdf"],
    researchNotes: ['Pre-add screen compared this taxon against the AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10 and current CITES/TOPS taxon schedules. No exact listed-taxon match was identified. This is not legal clearance for collection, import, possession, trade or transport.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'urocaridella-antonbruunii', commonName: 'Bruun\'s cleaner shrimp', scientificName: 'Urocaridella antonbruunii',
    category: 'Crustaceans', subcategory: 'Cleaner shrimp', waterTypes: ['Marine'],
    aliases: ["Glass shrimp"], summary: "Small commensal marine shrimp associated with reef invertebrates and encountered in specialist ornamental selections.", caution: "Exact host association and species-level aquarium husbandry require further verification; do not copy care data from unrelated Urocaridella species.",
    sourceUrl: "https://www.tropicalmarinecentre.com/de/downloads/files/instructions/The%20Next%20Wave%2060/NW_60_85_INSTRUCTION_WEB_V07.pdf", batch: 63, references: ["https://www.tropicalmarinecentre.com/de/downloads/files/instructions/The%20Next%20Wave%2060/NW_60_85_INSTRUCTION_WEB_V07.pdf"],
    researchNotes: ['Pre-add screen compared this taxon against the AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10 and current CITES/TOPS taxon schedules. No exact listed-taxon match was identified. This is not legal clearance for collection, import, possession, trade or transport.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'alpheus-armatus', commonName: "Anemone pistol shrimp", scientificName: 'Alpheus armatus',
    category: 'Crustaceans', subcategory: 'Pistol shrimp', waterTypes: ['Marine'],
    aliases: ["Curlycue pistol shrimp"], summary: "Western Atlantic snapping shrimp associated with the curlycue sea anemone Bartholomea annulata.", caution: "Its anemone association is species-specific. Do not assume it will pair with an arbitrary goby or thrive without its documented host relationship.",
    sourceUrl: "https://www.liveaquaria.com/blogs/stocking-your-aquarium/marine-shrimps-an-introduction", batch: 63, references: ["https://www.liveaquaria.com/blogs/stocking-your-aquarium/marine-shrimps-an-introduction"],
    researchNotes: ['Pre-add screen compared this taxon against the AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10 and current CITES/TOPS taxon schedules. No exact listed-taxon match was identified. This is not legal clearance for collection, import, possession, trade or transport.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'alpheus-soror', commonName: 'Bullseye pistol shrimp', scientificName: 'Alpheus soror',
    category: 'Crustaceans', subcategory: 'Pistol shrimp', waterTypes: ['Marine'],
    aliases: ["Bullseye snapping shrimp"], summary: "Marine snapping shrimp recognised in specialist aquarium references as an ornamental Alpheus species.", caution: "Species-specific host and feeding requirements need further study. Do not label it a goby partner without evidence for the exact pairing.",
    sourceUrl: "https://www.saltcorner.com/AquariumLibrary/browsegroupspecies.php?GroupID=151&filter=0", batch: 63, references: ["https://www.saltcorner.com/AquariumLibrary/browsegroupspecies.php?GroupID=151&filter=0"],
    researchNotes: ['Pre-add screen compared this taxon against the AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10 and current CITES/TOPS taxon schedules. No exact listed-taxon match was identified. This is not legal clearance for collection, import, possession, trade or transport.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  
  
  {
    id: 'alpheus-immaculatus', commonName: 'Spotless snapping shrimp', scientificName: 'Alpheus immaculatus',
    category: 'Crustaceans', subcategory: 'Pistol shrimp', waterTypes: ['Marine'],
    aliases: ["Immaculate snapping shrimp"], summary: "Marine snapping shrimp identified in specialist aquarium references as an anemone-associated Alpheus species.", caution: "Do not infer host requirements from Alpheus armatus; confirm the correct anemone association and captive diet before stocking guidance.",
    sourceUrl: "https://www.saltcorner.com/AquariumLibrary/browsegroupspecies.php?GroupID=151&filter=0", batch: 63, references: ["https://www.saltcorner.com/AquariumLibrary/browsegroupspecies.php?GroupID=151&filter=0"],
    researchNotes: ['Pre-add screen compared this taxon against the AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10 and current CITES/TOPS taxon schedules. No exact listed-taxon match was identified. This is not legal clearance for collection, import, possession, trade or transport.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  
  {
    id: 'petrolisthes-galathinus', commonName: "Spotted porcelain crab", scientificName: 'Petrolisthes galathinus',
    category: 'Crustaceans', subcategory: 'Porcelain crabs', waterTypes: ['Marine'],
    aliases: ["Porcelain crab"], summary: "Small marine porcelain crab that filter-feeds by sweeping suspended food particles from the water.", caution: "Provide suitable suspended foods and stable rockwork. Do not assume every porcelain crab has the same host requirements as anemone-associated Neopetrolisthes.",
    sourceUrl: "https://reefs.com/magazine/aquarium-invertebrates-crabs-in-the-marine-aquarium/", batch: 63, references: ["https://reefs.com/magazine/aquarium-invertebrates-crabs-in-the-marine-aquarium/"],
    researchNotes: ['Pre-add screen compared this taxon against the AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10 and current CITES/TOPS taxon schedules. No exact listed-taxon match was identified. This is not legal clearance for collection, import, possession, trade or transport.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  
  {
    id: 'za-marine-turbo-fluctuosus', commonName: "Mexican turbo snail", scientificName: 'Turbo fluctuosus',
    category: 'Snails and molluscs', subcategory: "Grazing snails", waterTypes: ['Marine'],
    aliases: ["Mexican turbo","Turbo grazer","Chevron snail"], summary: "Large marine herbivorous grazer that consumes algae on rock surfaces. It needs a mature aquarium with enough natural algae and can dislodge unsecured rockwork or delicate decorations.",
    caution: 'Research-only candidate. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification. Do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: "https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23", batch: 64, references: ["https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23"],
    researchNotes: ['Pre-add screen compared accepted scientific name and recorded aliases against AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact listed-taxon or applicable higher-taxon match was identified. Giant clams (Tridacnidae), abalone (Haliotis) and queen conch (Strombus gigas) remain excluded and were not added. Negative screen is not legal clearance.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-astraea-tecta', commonName: "Astraea star snail", scientificName: 'Astraea tecta',
    category: 'Snails and molluscs', subcategory: "Grazing snails", waterTypes: ['Marine'],
    aliases: ["Astraea turbo snail","Star snail","Conehead snail"], summary: "Small marine herbivorous snail that grazes algae from established live rock and aquarium surfaces. It may struggle to right itself if overturned, so monitor its position.",
    caution: 'Research-only candidate. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification. Do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: "https://www.liveaquaria.com/products/astraea-turbo-snail", batch: 64, references: ["https://www.liveaquaria.com/products/astraea-turbo-snail"],
    researchNotes: ['Pre-add screen compared accepted scientific name and recorded aliases against AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact listed-taxon or applicable higher-taxon match was identified. Giant clams (Tridacnidae), abalone (Haliotis) and queen conch (Strombus gigas) remain excluded and were not added. Negative screen is not legal clearance.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-tectus-fenestratus', commonName: "Turban snail", scientificName: 'Tectus fenestratus',
    category: 'Snails and molluscs', subcategory: "Grazing snails", waterTypes: ['Marine'],
    aliases: ["Windowed turban snail"], summary: "Marine algae-grazing snail found in the aquarium trade. It grazes film algae and diatoms on rock and glass and can right itself more readily than some Astraea snails.",
    caution: 'Research-only candidate. A peer-reviewed 53-day aquarium comparison recorded very high mortality for this species: only 2 of 20 Tectus fenestratus survived. The study also recorded unstable water quality, including nitrite spikes and pH below 8 in some tanks, so this result is a serious warning rather than proof that every well-managed aquarium will fail. Do not describe it as reliably hardy or suitable without qualification. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification. Do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: "https://www.reef2reef.com/ams/choosing-cleanup-crew-critters.107/", batch: 64, references: ["https://www.reef2reef.com/ams/choosing-cleanup-crew-critters.107/", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6023205/"],
    researchNotes: ['Pre-add screen compared accepted scientific name and recorded aliases against AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact listed-taxon or applicable higher-taxon match was identified. Giant clams (Tridacnidae), abalone (Haliotis) and queen conch (Strombus gigas) remain excluded and were not added. Negative screen is not legal clearance.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-trochus-histrio', commonName: "Banded trochus snail", scientificName: 'Trochus histrio',
    category: 'Snails and molluscs', subcategory: "Grazing snails", waterTypes: ['Marine'],
    aliases: ["Histrio trochus"], summary: "Indo-Pacific marine grazing snail offered for reef aquaria. Trochus snails graze algae and may reproduce in established home aquaria; confirm the exact species because trade labels often use Trochus sp.",
    caution: 'Research-only candidate. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification. Do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: "https://www.practicalfishkeeping.co.uk/features/keeping-turbo-and-friends/", batch: 64, references: ["https://www.practicalfishkeeping.co.uk/features/keeping-turbo-and-friends/"],
    researchNotes: ['Pre-add screen compared accepted scientific name and recorded aliases against AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact listed-taxon or applicable higher-taxon match was identified. Giant clams (Tridacnidae), abalone (Haliotis) and queen conch (Strombus gigas) remain excluded and were not added. Negative screen is not legal clearance.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-turbo-castanea', commonName: "Chestnut turbo snail", scientificName: 'Turbo castanea',
    category: 'Snails and molluscs', subcategory: "Grazing snails", waterTypes: ['Marine'],
    aliases: ["Chestnut turban snail","Orange turbo snail"], summary: "Marine grazing snail that consumes film algae and detritus. It is smaller than some commonly traded Turbo species and may be less likely to disturb aquascaping.",
    caution: 'Research-only candidate. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification. Do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: "https://www.qualitymarine.com/news/the-scoop-on-snails/", batch: 64, references: ["https://www.qualitymarine.com/news/the-scoop-on-snails/"],
    researchNotes: ['Pre-add screen compared accepted scientific name and recorded aliases against AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact listed-taxon or applicable higher-taxon match was identified. Giant clams (Tridacnidae), abalone (Haliotis) and queen conch (Strombus gigas) remain excluded and were not added. Negative screen is not legal clearance.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-cerithium-litteratum', commonName: "Lettered cerith snail", scientificName: 'Cerithium litteratum',
    category: 'Snails and molluscs', subcategory: "Sand and detritus snails", waterTypes: ['Marine'],
    aliases: ["Lettered cerith","Cerith snail"], summary: "Marine cerith snail that grazes films and detritus and may burrow through sandy substrate. Exact identification matters because cerith snails differ in adult size and feeding habits.",
    caution: 'Research-only candidate. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification. Do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: "https://www.practicalfishkeeping.co.uk/features/keeping-turbo-and-friends/", batch: 64, references: ["https://www.practicalfishkeeping.co.uk/features/keeping-turbo-and-friends/"],
    researchNotes: ['Pre-add screen compared accepted scientific name and recorded aliases against AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact listed-taxon or applicable higher-taxon match was identified. Giant clams (Tridacnidae), abalone (Haliotis) and queen conch (Strombus gigas) remain excluded and were not added. Negative screen is not legal clearance.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'za-marine-elysia-crispata', commonName: 'Lettuce sea slug', scientificName: 'Elysia crispata',
    category: 'Snails and molluscs', subcategory: 'Sea slugs and sea hares', waterTypes: ['Marine'],
    aliases: ['Lettuce slug', 'Common lettuce slug', 'Tridachia crispata', 'Elysia clarki', 'Elysia (Tridachia) schrammi', 'Elysia (Elysiobranchus) verrilli', 'Elysia (Tridachia) crispata var. schiadura'],
    summary: 'A Caribbean sacoglossan sea slug with ruffled side flaps, often mistaken for a nudibranch. It feeds by piercing algal cells and sucking out their contents; retained chloroplasts can continue photosynthesising inside its tissues (kleptoplasty).',
    caution: 'Research-only specialist candidate, not a reliable general-purpose algae cleaner. It is polyphagous in nature, but its food is specific living macroalgae such as Bryopsis, Halimeda and Penicillus; do not assume it will eat nuisance hair algae or prepared foods. Aquarium reports describe short captive lifespan and high handling/shipping mortality, and wild collection may contribute to trade pressure. A 2026 laboratory study demonstrates captive rearing under controlled conditions, but that is not evidence that ordinary home aquaria can reproduce the protocol. Sources conflict on maximum size (roughly 5 cm in older field descriptions versus up to 15 cm in some databases). No species-specific minimum tank size, feeding frequency or compatibility recommendation is established here. CITES status is reported as Not Evaluated; do not describe it as CITES-cleared. Marine mollusc possession and keeping remain subject to MLRA Regulation 55(1) and written DFFE clarification; do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=420572', batch: 69,
    references: ['https://www.marinespecies.org/aphia.php?p=taxlist&tName=Elysia+crispata', 'https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=567533', 'https://www.mdpi.com/2079-7737/15/2/168', 'https://www.seaslugforum.net/find/elyscris', 'https://www.sealifebase.ca/summary/Elysia-crispata.html'],
    researchNotes: ['Pre-add legal screen compared accepted name Elysia crispata and recorded synonyms against the AA legal exclusion register, NEMBA 2020 List 10, MLRA Regulations Annexure 9 and Regulation 55(1), Marine TOPS Notice 476/2017, and CITES Appendices valid from 5 March 2026. No exact NEMBA List 10, MLRA Annexure 9 or Marine TOPS match was identified. SeaLifeBase reports CITES status as Not Evaluated; the CITES exact-name search did not provide a species listing. This is not legal clearance. Regulation 55(1) remains a permit hold for possession/keeping of marine invertebrates.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-aplysia-juliana', commonName: 'Walking sea hare', scientificName: 'Aplysia juliana',
    category: 'Snails and molluscs', subcategory: 'Sea slugs and sea hares', waterTypes: ['Marine'],
    aliases: ['Sucker-foot sea hare', 'Walking seahare', 'Aplysia (Metaplysia) badistes', 'Aplysia brunnea', 'Aplysia hamiltoni', 'Aplysia juliana var. quoyana', 'Aplysia petiti', 'Aplysia rangiana', 'Aplysia sandvichensis', 'Aplysia sibogae', 'Aplysia woodi', 'Syphonota bipes', 'Tethys capensis'],
    summary: 'A marine sea hare that grazes algae, with Ulva (green sheet algae) documented as an important food for this species. It lives in shallow coastal habitats including tidal pools and seagrass beds. It is a soft-bodied gastropod with a reduced internal shell, not a fish or an ordinary shelled snail.',
    caution: 'Research-only specialist candidate, not a routine cleanup-crew or beginner recommendation. It needs a dependable supply of suitable algae; do not assume it will eat all nuisance algae or prepared foods. Sources report that this species can release a white defensive secretion when disturbed; do not automatically copy the purple-ink description of other sea hare species. Aquarium-specific long-term care, lifespan, feeding frequency, compatibility and minimum tank size have not been established here. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification; do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: 'https://niwa.co.nz/coasts/critter-week/critter-of-the-week-all-about-sea-hares', batch: 68,
    references: ['https://www.marinespecies.org/aphia.php?p=taxdetails&id=138756', 'https://www.gbif.org/taxon/FQ44', 'https://niwa.co.nz/coasts/critter-week/critter-week-all-about-sea-hares', 'https://collections.museumsvictoria.com.au/species/14306', 'https://www.eu-nomen.eu/portal/taxon.php?GUID=urn%3Alsid%3Amarinespecies.org%3Ataxname%3A138756'],
    researchNotes: ['Pre-add legal screen compared accepted name Aplysia juliana and recorded synonyms against AA legal exclusion register, NEMBA 2020 List 10, MLRA Annexure 9 and Regulation 55, Marine TOPS Notice 476/2017, and CITES Appendices valid from 5 March 2026. No exact NEMBA List 10, Marine TOPS or Annexure 9 match was identified; CITES status is not evaluated in SeaLifeBase and no listing was identified in the recorded appendix comparison. This is not legal clearance. Regulation 55(1) remains a permit hold for possession/keeping of marine invertebrates.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-dolabella-auricularia', commonName: 'Wedge sea hare', scientificName: 'Dolabella auricularia',
    category: 'Snails and molluscs', subcategory: 'Sea slugs and sea hares', waterTypes: ['Marine'],
    aliases: ['Donsol sea hare', 'Blunt-end sea hare', 'Anvil sea hare', 'Patella auricularia', 'Aplysia ecaudata', 'Aplysia gigas', 'Aplysia hasseltii', 'Aplysia teremidi', 'Aplysia truncata', 'Dolabella andersoni', 'Dolabella callosa', 'Dolabella cheni', 'Dolabella ecaudata', 'Dolabella gigas', 'Dolabella hasseltii', 'Dolabella rumphii', 'Dolabella variegata'],
    summary: 'A large marine sea hare that grazes macroalgae and filamentous algae. It needs a dependable supply of suitable algae and open space to forage; it can starve after removing the available algae. When disturbed it may release purple ink and defensive secretions, which can foul aquarium water.',
    caution: 'Specialist-only research candidate, not a routine cleanup-crew addition. Adult-size estimates differ between sources (roughly 20–50 cm); do not assign a fixed maximum or minimum tank size without further species-specific evidence. Keep away from pump intakes and have an appropriate activated-carbon and water-change response plan for ink release. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification; do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: 'https://www.qualitymarine.com/quality-marine/invertebrates/nudibranchs/dolabella/dolabella-sea-hare-55025/', batch: 67,
    references: ['https://www.marinespecies.org/aphia.php?id=208629&p=taxdetails', 'https://www.qualitymarine.com/quality-marine/invertebrates/nudibranchs/dolabella/dolabella-sea-hare-55025/', 'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2828', 'https://reefapp.net/en/encyclopedia/dolabella-auricularia', 'https://link.springer.com/article/10.1007/s00227-024-04483-6'],
    researchNotes: ['Pre-add legal screen checked the accepted name Dolabella auricularia and recorded synonyms against AA legal exclusion register, NEMBA 2020 List 10, MLRA Annexure 9 and Regulation 55, Marine TOPS Notice 476/2017, and CITES Appendices valid from 5 March 2026. No exact NEMBA List 10 or Marine TOPS match was found; no MLRA Annexure 9 named group applies. CITES exact-name search returned no result. These negative checks are not legal clearance. Regulation 55(1) remains a permit hold for possession/keeping of marine invertebrates.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-berghia-stephanieae', commonName: 'Berghia nudibranch', scientificName: 'Berghia stephanieae',
    category: 'Snails and molluscs', subcategory: 'Sea slugs and sea hares', waterTypes: ['Marine'],
    aliases: ['Aiptasia-eating nudibranch', 'Aeolidiella stephanieae'],
    summary: 'A small specialist sea slug used to control Aiptasia glass anemones in marine aquariums. It feeds on Aiptasia rather than ordinary prepared foods; once the prey population is exhausted, it can starve. It is delicate and vulnerable to pumps, filter intakes and predatory tank mates.',
    caution: 'Specialist-only research candidate, not a general cleanup-crew animal. Do not add it unless the aquarium has a sustained Aiptasia food source and equipment/predator risks have been addressed. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification; do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: 'https://www.practicalfishkeeping.co.uk/features/marine-hitchhikers-natural-pest-control-for-reef-tanks', batch: 66,
    references: ['https://www.practicalfishkeeping.co.uk/features/marine-hitchhikers-natural-pest-control-for-reef-tanks', 'https://www.sciencedirect.com/science/article/pii/S2352513426002760', 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=1287507'],
    researchNotes: ['Pre-add legal screen checked accepted name Berghia stephanieae and synonym Aeolidiella stephanieae against AA legal exclusion register, NEMBA 2020 List 10, MLRA Annexure 9 and Regulation 55, Marine TOPS Notice 476/2017, and CITES Appendices valid from 5 March 2026. No exact NEMBA List 10 or Marine TOPS match was found; no MLRA Annexure 9 named group applies. CITES checklist search did not return this species; this is not a legal clearance. Regulation 55(1) remains a permit hold for possession/keeping of marine invertebrates.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-cerithium-caeruleum', commonName: "East African cerith snail", scientificName: 'Cerithium caeruleum',
    category: 'Snails and molluscs', subcategory: "Sand and detritus snails", waterTypes: ['Marine'],
    aliases: ["Cerith sand snail","Blue cerith"], summary: "Small marine cerith snail that forages over substrate and rock for algal growth, biofilm and available organic material. Needs an established aquarium with a natural food supply; it should not be treated as a substitute for targeted water-quality and nutrient control.",
    caution: 'Research-only candidate. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification. Do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: "https://www.korallenland.de/wirbellosen-lexikon/cerithium-caeruleum/", batch: 65, references: ["https://www.korallenland.de/wirbellosen-lexikon/cerithium-caeruleum/"],
    researchNotes: ['Pre-add legal screen compared accepted scientific name, synonyms and common-name aliases against AA legal exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact listed-taxon or applicable higher-taxon match was identified. Queen Conch (Strombus gigas) is a distinct CITES-listed species; this record is Strombus alatus. This negative screen is not legal clearance.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-nassarius-vibex', commonName: "Common Nassarius snail", scientificName: 'Nassarius vibex',
    category: 'Snails and molluscs', subcategory: "Sand and detritus snails", waterTypes: ['Marine'],
    aliases: ["Nassarius snail","Small Nassarius"], summary: "Marine sand-dwelling scavenger that emerges in response to food and consumes meaty leftovers. It is not an algae eater and should not be added to a tank that cannot provide enough appropriate food.",
    caution: 'Research-only candidate. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification. Do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: "https://www.aquaticcommunity.com/SwSnails/", batch: 65, references: ["https://www.aquaticcommunity.com/SwSnails/"],
    researchNotes: ['Pre-add legal screen compared accepted scientific name, synonyms and common-name aliases against AA legal exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact listed-taxon or applicable higher-taxon match was identified. Queen Conch (Strombus gigas) is a distinct CITES-listed species; this record is Strombus alatus. This negative screen is not legal clearance.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-strombus-alatus', commonName: "Florida fighting conch", scientificName: 'Strombus alatus',
    category: 'Snails and molluscs', subcategory: "Sand and detritus snails", waterTypes: ['Marine'],
    aliases: ["Fighting conch","Florida fighting conch"], summary: "Marine sand-bed gastropod that grazes algae and feeds on detritus. It grows substantially larger than small cleanup snails and needs open sand for foraging; males may be territorial. Do not apply Queen Conch (Strombus gigas) restrictions or husbandry assumptions to this distinct species.",
    caution: 'Research-only candidate. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification. Do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: "https://sustainableaquatics.com/si-invertebrates/fighting-conch/", batch: 65, references: ["https://sustainableaquatics.com/si-invertebrates/fighting-conch/"],
    researchNotes: ['Pre-add legal screen compared accepted scientific name, synonyms and common-name aliases against AA legal exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact listed-taxon or applicable higher-taxon match was identified. Queen Conch (Strombus gigas) is a distinct CITES-listed species; this record is Strombus alatus. This negative screen is not legal clearance.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
    {
    id: 'za-marine-cerithium-lutosum', commonName: "Variable cerith snail", scientificName: 'Cerithium lutosum',
    category: 'Snails and molluscs', subcategory: "Sand and detritus snails", waterTypes: ['Marine'],
    aliases: ["Dwarf cerith","Variable cerith","Cerithium variabile","Cerithium bermudae","Cerithium biminiense","Cerithium eriense","Cerithium ferrugineum","Cerithium mutabile","Cerithium rissoide","Cerithium sagre","Cerithium thomasiae","Cerithium versicolor","Cerithium alabastrum","Cerithium megasoma"],
    summary: "Small western Atlantic cerith gastropod found in shallow reef, bay, mangrove and seagrass habitats. Published species records place its shell length at roughly 13–20 mm; do not transfer the larger size claims for unidentified Cerithium trade specimens to this species.",
    caution: 'Research-only candidate; not approved as a guaranteed algae-control or cleanup snail. Cerithium genus research indicates grazing on diatoms, microalgae and organic detritus, but species-specific home-aquarium feeding rates, minimum tank size and compatibility are not established. Marine mollusc possession and keeping remain subject to South African Marine Living Resources Act Regulation 55(1) and written DFFE clarification. Do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: "https://www.marinespecies.org/aphia.php?id=419522&p=taxdetails", batch: 70,
    references: ["https://www.marinespecies.org/aphia.php?id=419522&p=taxdetails","https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=72135","https://www.sealifebase.org/summary/Cerithium-lutosum.html","https://panamabiota.org/stri/taxa/index.php?clid=0&taxauthid=1&tid=40184","https://repository.si.edu/bitstream/handle/10088/5554/SCtZ-0510-Lo_res.pdf?isAllowed=y&sequence=1"],
    researchNotes: ['Pre-add screening: accepted name and recorded synonyms checked against current catalogue and alias strings; no duplicate record or alias collision found. Taxonomic databases recognise Cerithium lutosum Menke, 1828 as accepted; synonym sets differ slightly among WoRMS, ITIS and regional registers, so the alias list records only the cross-checked names.', 'Pre-add legal screen: no exact accepted-name or synonym match identified in NEMBA 2020 List 10, Marine TOPS Notice 476/2017, MLRA Annexure 9 or the AA exclusion register. This negative screen is not blanket legal clearance. CITES status is not asserted as cleared; verify current appendices and source-country export requirements for any specimen.', 'MLRA Regulation 55(1) permit hold remains for marine invertebrates. Home possession remains NOT CHECKED YET pending written DFFE clarification. Collection, import, trade, movement and provincial/municipal requirements are separate.', 'Species is extant and accepted in WoRMS/ITIS. SeaLifeBase reports maximum size about 2 cm; a regional natural-history source reports shell size about 13 mm. Cerithium genus-level anatomical research indicates diatom and microalgae grazing with detritus and sand in gut contents, but this is not species-specific captive feeding proof.', 'No reliable species-specific minimum aquarium size, feeding frequency, lifespan, breeding success or tankmate compatibility was established in this intake. Keep as a research candidate only.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },


  {
    id: 'za-marine-nerita-polita',
    commonName: 'Polished Nerite',
    scientificName: 'Nerita polita',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Nerita polita', 'Nerita (Linnerita) polita', 'Nerita arriaca', 'Nerita bidens', 'Nerita bifasciata', 'Nerita flava', 'Nerita flavescens', 'Nerita lineolata', 'Nerita opaca', 'Nerita picta', 'Polished nerite'],
    summary: 'A tropical Indo-Pacific marine nerite recorded from South Africa. It grazes algae on rocky surfaces and is reported in aquarium literature as a nocturnal grazer of film and hair algae.',
    caution: 'Research-only candidate; not verified for stocking advice or ordinary home keeping. Adult shell length is reported up to about 4 cm. Aquarium sources differ on minimum tank size, so no fixed minimum is published. Provide mature algae-bearing rockwork, supplement with marine algae-based food if grazing is insufficient, use a secure lid because nerites may leave the water, and avoid copper exposure. Stable marine water chemistry and pH around or above 8 are advised by aquarium sources. Larvae are planktonic and captive breeding is not established as routine. MLRA Regulation 55(1) permit hold remains; home keeping/possession is NOT CHECKED YET pending written DFFE clarification.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nerita+polita',
    batch: 73,
    references: [
      'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nerita+polita',
      'https://www.gbif.org/taxon/475KD',
      'https://sealifebase.ca/summary/Nerita-polita.html',
      'https://www.aquariumglaser.de/en/31-crayfishes-shrimps-crabs-snails-mussels/nerita-polita-2/',
      'https://eng.reeflex.net/tiere/3053_Nerita_polita.htm',
      'https://coastalpets.co.za/products/nerita-polita',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf',
      'https://cites.org/eng/app/appendices.php'
    ],
    researchNotes: [
      'Pre-add duplicate check: accepted name, GBIF/WoRMS synonym list and common name Polished Nerite were checked against the current catalogue-research source and canonical aquarium catalogue. No Nerita polita record or alias collision was found. Nerita albicilla and Nerita textilis are separate accepted species and were not merged.',
      'Taxonomy: WoRMS and GBIF recognise Nerita polita Linnaeus, 1758 as an accepted marine gastropod. Recorded synonyms include Nerita (Linnerita) polita, Nerita arriaca, Nerita bidens, Nerita bifasciata, Nerita flava, Nerita flavescens, Nerita lineolata, Nerita opaca and Nerita picta.',
      'Distribution and ecology: SeaLifeBase reports an Indo-Pacific range extending from East Africa to South Africa, Australia and the Pacific, with benthic habitat to 20 m. Historical South African marine-shell literature records N. polita on the Natal coast and at Port Elizabeth. Aquarium Glaser describes an upper-shore intertidal nerite that grazes algae and can experience both seawater and freshwater exposure during tidal/rain events; do not interpret this as evidence that it is a freshwater aquarium species.',
      'Size: SeaLifeBase reports maximum shell length around 4 cm and common length around 3 cm. Aquarium trade references describe smaller typical specimens, so use 4 cm as the reported upper size rather than a guaranteed adult size.',
      'Aquarium evidence: Aquarium Glaser reports successful aquarium keeping and nocturnal grazing; Reeflex rates the species as easy and lists 50 L as its minimum, while a South African aquarium retailer also lists 50 L. Other retailer guidance differs. No consensus minimum is assigned. Aquarium sources advise a tight cover because intertidal nerites can leave the water, stable marine chemistry and pH not persistently below 8. Supplement algae-based foods if natural grazing becomes scarce; algae grazers can starve in clean tanks.',
      'Reproduction: nerites have separate sexes and a planktonic larval stage. Aquarium Glaser reports no known routine successful captive breeding for this species; do not promise captive propagation.',
      'CITES: SeaLifeBase reports CITES status Not Evaluated. Do not call the species CITES-cleared; check current CITES listings and specimen-origin documentation before any international movement.',
      'Pre-add prohibited-list screen: accepted name and recorded synonyms were compared against the AA legal-exclusion register, NEMBA 2020 List 10, MLRA Regulations Annexure 9 and Marine TOPS Notice 476/2017. No exact name/synonym or applicable Neritidae/Gastropoda higher-taxon listing was identified. Annexure 9 lists specific prohibited groups including hard corals, sea fans, sea pens, sand dollars, giant clams, abalone, rock lobsters and Syngnathidae; it does not list Neritidae or Gastropoda. The DFFE-hosted Marine TOPS notice contains no Nerita or Neritidae entry. This is a narrow schedule screen, not blanket legal clearance.',
      'Legal limitation: marine molluscs remain subject to MLRA Regulation 55(1). Home keeping/possession remains NOT CHECKED YET pending written DFFE clarification for imported, retail-sourced and captive-bred specimens. Collection, import, domestic trade, provincial movement and municipal rules require separate checks.'
    ],
    reviewedOn: '2026-12-30',
    status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'za-marine-stomatella-auricula',
    commonName: 'Stomatella Snail',
    scientificName: 'Stomatella auricula',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Ear-shell', 'False ear shell', 'Stomatella varia', 'Gena varia', 'Stomatella auriculata'],
    summary: 'A small Indo-Pacific marine gastropod with a low, partly concealed shell. Aquarium references describe nocturnal grazing on microalgae and fine organic material.',
    caution: 'Research-only candidate; not verified for stocking advice or ordinary home keeping. Reported size is about 1–2.5 cm. Keep only in a mature marine aquarium with established microalgae/biofilm; do not assume it will control nuisance algae or survive in a very clean system. It may be eaten by predatory crabs, shrimp or fish. Acclimate carefully to salinity changes. MLRA Regulation 55(1) permit hold remains; home keeping/possession is NOT CHECKED YET pending written DFFE clarification.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=527557&p=taxdetails',
    batch: 74,
    references: [
      'https://www.marinespecies.org/aphia.php?id=527557&p=taxdetails',
      'https://www.marinespecies.org/aphia.php?id=215214&p=taxdetails',
      'https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23',
      'https://www.reeflex.net/tiere/741_Stomatella_varia.htm',
      'https://www.aquaticcommunity.com/SwSnails/Stomatella.php',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf',
      'https://cites.org/eng/app/appendices.php'
    ],
    researchNotes: [
      'Pre-add duplicate check: the accepted name Stomatella auricula, aquarium-trade name Stomatella varia and aliases were checked against the current catalogue-research source and canonical aquarium catalogue. No accepted-name or alias collision was found. Existing Stomatella rosacea is a distinct accepted species and remains separate.',
      'Taxonomy: WoRMS accepts Stomatella auricula Lamarck, 1816. WoRMS treats Stomatella varia (A. Adams, 1850) as an unaccepted dubious synonym of S. auricula; Gena varia is the original name for that synonym. Aquarium references frequently continue to use “Stomatella varia”. Stomatella auriculata is reported as a misspelling, not a separate record. Keep all trade-name matches under this single accepted-name record.',
      'Identity and distribution: WoRMS classifies the species as marine. Aquarium references and regional mollusc literature describe an Indo-Pacific distribution. A South African taxonomic review records Stomatella auricula in the regional fauna; this supports regional occurrence, not proof that any aquarium specimen was locally collected.',
      'Size and feeding: aquarium references report approximately 1–2.5 cm. Saltcorner describes grazing on microalgae and small particulate matter; other aquarium references describe it as mainly nocturnal and feeding on algae. This is a general grazing role, not a guarantee of nuisance-algae removal. A mature system with natural biofilm is preferable; no measured feeding frequency or fixed minimum tank volume is established here.',
      'Behaviour and compatibility: the small snail may be vulnerable to predatory shrimp, crabs including hermit crabs, and fish. Reef safety is described positively by aquarium sources, but do not treat this as a guarantee for every tank or individual. It can occur as a live-rock hitchhiker, making exact species identification of unlabelled specimens uncertain.',
      'Taxonomic caution: aquarium and regional literature have historically used Stomatella varia for specimens now assigned to Stomatella auricula. WoRMS marks S. varia as a dubious synonym, and a regional taxonomic review notes historical disagreement over Indo-Pacific Stomatella identifications. The profile therefore uses the accepted WoRMS name and flags old trade usage rather than creating a second species entry.',
      'Pre-add prohibited-list screen: accepted name, trade synonym and aliases were checked against the AA legal-exclusion register, NEMBA 2020 List 10, MLRA Regulations Annexure 9 and Marine TOPS Notice 476/2017. No exact name match or applicable Stomatellinae/Trochidae/Gastropoda higher-taxon match was identified. CITES source checked; no species-level Stomatella listing was identified in the appendices reviewed. This narrow schedule comparison is not blanket legal clearance.',
      'Legal limitation: MLRA Regulation 55(1) remains applicable to marine invertebrate fish. Home keeping/possession remains NOT CHECKED YET pending written DFFE clarification. Collection, import, domestic trade, provincial movement and municipal requirements need separate checks.'
    ],
    reviewedOn: '2026-12-30',
    status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'za-marine-nassarius-distortus', commonName: 'Tongan Nassarius Snail', scientificName: 'Nassarius distortus',
    category: 'Snails and molluscs', subcategory: 'Sand and detritus snails', waterTypes: ['Marine'],
    aliases: ['Necklace nassa', 'Tiger sand snail', 'Super Tongan Nassarius', 'Tonga Nassarius', 'Nassarius (Niotha) distortus', 'Nassa distorta', 'Niotha distorta', 'Nassarius monile', 'Nassarius monilis', 'Nassa monile', 'Buccinum monile', 'Buccinum coronatum', 'Nassa lachrymosa'],
    summary: 'Indo-West Pacific marine nassariid that spends much of its time buried in sand and emerges when it detects food. Aquarium references identify it as a scavenger of leftover meaty foods and decaying material, not an algae-grazing snail.',
    caution: 'Research-only candidate; not approved for stocking advice or ordinary home keeping. It requires a suitable sand bed for burrowing and an adequate supply of appropriate meaty food. Do not describe it as an algae eater or assume that a tank with little feeding will support it. SeaLifeBase reports a maximum shell height of about 3.5 cm, but no dependable species-specific minimum tank size or fixed feeding frequency was established in this intake. Avoid transferring care numbers from Nassarius vibex or unidentified Nassarius trade specimens. CITES status is reported as Not Evaluated; do not describe it as CITES-cleared. Marine mollusc possession and keeping remain subject to MLRA Regulation 55(1) and written DFFE clarification; do not collect from the sea or assume retail availability authorises home possession.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+distortus', batch: 71,
    references: ['https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+distortus', 'https://www.gbif.org/taxon/45RNS', 'https://www.sealifebase.ca/summary/Nassarius-distortus', 'https://www.liveaquaria.com/blogs/species-spotlight/nassarius-sp-snails', 'https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf', 'https://cites.org/eng/app/appendices.php'],
    researchNotes: ['Pre-add duplicate check: accepted name, common-name aliases and taxonomic combinations were checked against the active catalogue-research source and canonical inventory. No existing Nassarius distortus record or alias collision was found. Existing Nassarius vibex, Nassarius gaudiosus and the held Nassarius arcularius plicatus are distinct records and were not merged.', 'Identity check: WoRMS lists Nassarius distortus (A. Adams, 1852) as accepted. GBIF Catalogue of Life lists Nassa distorta, Niotha distorta, Nassarius (Niotha) distortus, Nassarius monile/monilis, Buccinum monile/coronatum and Nassa lachrymosa in its synonym/combinations set. Alias terms are searchable on this one record only.', 'Pre-add prohibited-list screen: the accepted name and recorded synonyms were compared with the AA exclusion register, NEMBA 2020 List 10, MLRA Annexure 9 and Marine TOPS Notice 476/2017. No exact species or applicable higher-taxon match was identified. NEMBA List 10 does not list Nassariidae or marine Gastropoda as a group; MLRA Annexure 9 does not list Nassariidae or Gastropoda. This is a schedule comparison, not blanket legal clearance.', 'CITES: SeaLifeBase reports this species as Not Evaluated. Do not describe it as CITES-cleared. Check source-country export documents and current CITES requirements separately before any international trade.', 'Aquarium evidence: LiveAquaria identifies Nassarius distortus as the larger Super Tongan Nassarius type and describes burrowing in sand, rapid emergence to food, and scavenging. Family-level Nassariidae references describe consumption of meaty leftovers and carrion, not algae. These sources do not establish a species-specific captive feeding rate or fixed aquarium volume.', 'SeaLifeBase reports maximum shell height about 3.5 cm and a tropical western-central Pacific range including the Philippines, New Caledonia, Palau and Indonesia. Its biology entry notes that the size record needs a better reference; retain that qualification.', 'No reliable species-specific minimum aquarium dimensions, lifespan, breeding success, or tankmate compatibility were established. Keep as research-only; do not provide a stocking ratio or call it a general-purpose cleanup solution.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'za-marine-turbo-bruneus',
    commonName: 'Brown Pacific Turban',
    scientificName: 'Turbo bruneus',
    category: 'Snails and molluscs',
    subcategory: 'Grazing snails',
    waterTypes: ['Marine'],
    summary: 'An Indo-West Pacific marine turban snail that grazes algae and vegetable detritus on rocky and shallow reef habitats. A controlled aquarium study found strong short-term survival and grazing performance.',
    caution: 'Research-only candidate, not a stocking approval. The strongest captive evidence is a 53-day study, not a long-term lifespan trial. Accurate identification matters because traded turban snails are often confused. Keep only in a mature marine aquarium with adequate natural algae; supplement if grazing surfaces are insufficient. South African marine invertebrate home possession remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1). Collection, import, trade, provincial movement and source-country rules are separate checks.',
    sourceUrl: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0199516',
    batch: 83,
    aliases: ['Brown dwarf turban', 'Turbo brunneus', 'Turbo squamosus', 'Turbo ticaonicus', 'Lunatica brunea', 'Lunatica squamosa'],
    references: [
      'https://www.marinespecies.org/aphia.php?p=taxdetails&id=413428',
      'https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Turbo&SpeciesName=bruneus&print=&sps=',
      'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0199516',
      'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
      'https://elearning.environment.gov.za/wp-content/uploads/2024/03/NEMBA-MARINE-TOPS-LISTS-GN-476.pdf',
      'https://checklist.cites.org/'
    ],
    researchNotes: [
      'WoRMS accepts Turbo bruneus (Röding, 1798), AphiaID 413428. Recorded synonym/combinations include Lunatica brunea, Lunatica squamosa, Turbo brunneus (misspelling), Turbo squamosus and Turbo ticaonicus (possible synonym). The accepted name and recorded combinations were checked against the active catalogue source; no accepted-name or alias collision was found.',
      'SeaLifeBase reports a marine benthic Indo-West Pacific species reaching about 6 cm shell height, occurring on intertidal rocks and shallow subtidal habitats. Family-level turbinid biology describes herbivory on small epibenthic algae and vegetable detritus.',
      'Watson et al. (2018), a peer-reviewed PLOS ONE study, tested 20 individuals in controlled aquarium tanks at approximately 25°C. All Turbo bruneus survived the 53-day trial; individuals gained an average 34% body weight and grazed significantly more algal-coated substrate than the other two tested species. This supports short-term captive suitability, not a proven multi-year lifespan or universal tank requirement.',
      'The same study found very high mortality in Tectus fenestratus and explicitly stresses accurate species identification. Do not transfer generic “turbo snail” trade claims to this species without identification.',
      'Pre-add screening: current AA exclusion register checked; no match for Turbo bruneus, recorded combinations, Turbinidae or marine Gastropoda. NEMBA 2020 List 10 (official Gazette) lists 17 named marine invasive invertebrates; no Turbo bruneus or recorded combination is among them, and no Turbinidae/Gastropoda group listing was found. MLRA Annexure 9 was checked; its prohibited aquarium groups do not include Turbinidae or marine gastropods. Official Marine TOPS Notice 476/2017 PDF exact-name and Turbinidae searches returned no match. CITES Checklist exact-name searches for the accepted name and main combinations returned no listed record; do not describe this as blanket CITES clearance, and recheck the source country and export documentation before trade/import.',
      'MLRA Regulation 55(1) remains a separate legal issue because the Act definition of fish includes marine molluscs. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retailer-sourced and captive-bred aquarium specimens. No collection, import, purchase, sale or transport permission is implied.'
    ],
    reviewedOn: '2026-12-30',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'boraras-brigittae',
    commonName: 'Chili rasbora',
    scientificName: 'Boraras brigittae',
    aliases: ['Mosquito rasbora', 'Rasbora urophthalma brigittae'],
    category: 'Fish', subcategory: 'Rasboras', waterTypes: ['Freshwater'],
    summary: 'A miniature blackwater cyprinid from southwestern Borneo. It inhabits peat-swamp streams and pools and needs a mature, stable aquarium, very small foods and a group.',
    caution: 'Research candidate only. Do not confuse it with Boraras merah or B. urophthalmoides; trade identification must be checked before care advice is applied. South African legal screen: no match for the accepted name, recorded former combination or Boraras genus in NEMBA 2020 List 7 or the operative 2007 freshwater TOPS list checked for this batch. Notice 2 of the 2020 Alien and Invasive Species Lists conditionally exempts alien freshwater fish already in the Republic when the Notice took effect, except release into rivers, wetlands, natural lakes and estuaries; later imports require risk assessment, authorisation and SANBI register entry. Gauteng Ordinance 12 of 1983 sections 79–81 separately restrict release, live-fish sale and import into the Province without permits. Home-possession status for an individual specimen remains NOT CHECKED YET pending lawful provenance and provincial interpretation. No import, sale or release permission is implied.',
    sourceUrl: 'https://www.seriouslyfish.com/species/boraras-brigittae',
    references: ['https://www.seriouslyfish.com/species/boraras-brigittae', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'],
    researchNotes: ['Accepted name: Boraras brigittae (Vogt, 1978); historical combination Rasbora urophthalma brigittae.', 'Seriously Fish reports about 20 mm standard length, 20–28°C, pH 4.0–7.0 and 1–10 dGH.', 'A well-established, stable aquarium is important; keep a group and offer suitably tiny foods. The species is sometimes confused with B. merah and B. urophthalmoides.', 'Legal screen: no List 7 or operative 2007 freshwater TOPS match found. Gauteng release, sale and provincial import rules remain separate.'],
    reviewedOn: '2026-12-31', batch: 87, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'danio-albolineatus',
    commonName: 'Pearl danio',
    scientificName: 'Danio albolineatus',
    aliases: ['Nuria albolineata', 'Danio stoliczkae', 'Danio tweediei', 'Brachydanio albolineata'],
    category: 'Fish', subcategory: 'Danios', waterTypes: ['Freshwater'],
    summary: 'An active, peaceful shoaling danio from South and Southeast Asian river basins. It needs a longer swimming footprint, a secure lid and consideration of its cooler temperature range.',
    caution: 'Research candidate only. This active jumper needs a tight-fitting cover; do not treat it as a warm-water-only tropical fish. South African legal screen: no match for the accepted name, recorded combinations or Danio genus in NEMBA 2020 List 7 or the operative 2007 freshwater TOPS list checked for this batch. Notice 2 of the 2020 Alien and Invasive Species Lists conditionally exempts alien freshwater fish already in the Republic when the Notice took effect, except release into rivers, wetlands, natural lakes and estuaries; later imports require risk assessment, authorisation and SANBI register entry. Gauteng Ordinance 12 of 1983 sections 79–81 separately restrict release, live-fish sale and import into the Province without permits. Home-possession status for an individual specimen remains NOT CHECKED YET pending lawful provenance and provincial interpretation. No import, sale or release permission is implied.',
    sourceUrl: 'https://www.seriouslyfish.com/species/danio-albolineatus',
    references: ['https://www.seriouslyfish.com/species/danio-albolineatus', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'],
    researchNotes: ['Accepted name: Danio albolineatus; former combinations include Nuria albolineata, Danio stoliczkae, Danio tweediei and Brachydanio albolineata.', 'Seriously Fish reports up to about 55 mm standard length, 16–25°C, pH 6.0–8.0 and 1–20 dGH; its cited footprint is 90 × 30 cm.', 'Locality forms may represent a species complex and some trade fish may be hybrids with Danio roseus. Preserve identification uncertainty.', 'Legal screen: no List 7 or operative 2007 freshwater TOPS match found. Gauteng release, sale and provincial import rules remain separate.'],
    reviewedOn: '2026-12-31', batch: 87, status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'danio-margaritatus',
    commonName: 'Celestial pearl danio',
    scientificName: 'Danio margaritatus',
    aliases: ['Galaxy rasbora', 'Celestichthys margaritatus'],
    category: 'Fish', subcategory: 'Danios', waterTypes: ['Freshwater'],
    summary: 'A tiny, shy cyprinid from shallow, plant-rich wetland pools in Myanmar and adjacent northern Thailand. The older genus name remains a searchable alias.',
    caution: 'Research candidate only. Males may compete and display; provide broken sightlines, a proper group and gentle filtration. Newly imported fish may arrive in poor condition, and commercial strains can show deformities. South African legal screen: no match for the accepted name, former combination or Danio genus in NEMBA 2020 List 7 or the operative 2007 freshwater TOPS list checked for this batch. Notice 2 paragraph 1(e) exempts alien freshwater fish already within the Republic when the Notice took effect from section 65(1), except release into rivers, wetlands, natural lakes and estuaries; later imports require risk assessment, authorisation and SANBI register entry. Gauteng Ordinance 12 of 1983 sections 79–81 separately restrict release, live-fish sale and import into the Province without permits. Home-possession status for an individual specimen remains NOT CHECKED YET pending lawful provenance and province-specific review. No import, sale or release permission is implied.',
    sourceUrl: 'https://www.seriouslyfish.com/species/danio-margaritatus',
    references: ['https://www.seriouslyfish.com/species/danio-margaritatus', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'],
    researchNotes: ['Accepted name: Danio margaritatus (Roberts, 2007); former combination Celestichthys margaritatus.', 'Seriously Fish reports about 21 mm standard length, 20–26°C, pH 6.5–7.5 and 5–15 dGH; a 45 × 30 cm base is recommended for a group.', 'Naturally occurs in shallow, permanently flooded grassland pools with dense aquatic vegetation. The source warns against excessive tannins because they are not characteristic of the type locality.', 'Males may spar; plants and broken lines of sight reduce stress. Do not infer compatibility with shrimp without species-specific evidence.', 'Legal screen: no List 7 or operative 2007 freshwater TOPS match found. Gauteng release, sale and provincial import rules remain separate.'],
    reviewedOn: '2026-12-31', batch: 88, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'tanichthys-albonubes',
    commonName: 'White cloud mountain minnow',
    scientificName: 'Tanichthys albonubes',
    aliases: ['White cloud minnow', 'Aphyocypris pooni'],
    category: 'Fish', subcategory: 'Other freshwater fish', waterTypes: ['Freshwater'],
    summary: 'A peaceful, cool-water shoaling cyprinid from southern China. It should not be treated as a conventional warm tropical fish; prolonged warm conditions may shorten its lifespan.',
    caution: 'Research candidate only. Needs cool, oxygenated water and a group; avoid long-term warm tropical conditions. Seriously Fish notes that wild populations are endangered in China and commercially bred fish can have inbreeding-related health problems. South African legal screen: no match for the accepted name, former combination or Tanichthys genus in NEMBA 2020 List 7 or the operative 2007 freshwater TOPS list checked for this batch. Notice 2 paragraph 1(e) exempts alien freshwater fish already within the Republic when the Notice took effect from section 65(1), except release into rivers, wetlands, natural lakes and estuaries; later imports require risk assessment, authorisation and SANBI register entry. Gauteng Ordinance 12 of 1983 sections 79–81 separately restrict release, live-fish sale and import into the Province without permits. Home-possession status for an individual specimen remains NOT CHECKED YET pending lawful provenance and province-specific review. No import, sale or release permission is implied.',
    sourceUrl: 'https://www.seriouslyfish.com/species/tanichthys-albonubes',
    references: ['https://www.seriouslyfish.com/species/tanichthys-albonubes', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'],
    researchNotes: ['Accepted name: Tanichthys albonubes Lin, 1932; former combination Aphyocypris pooni is recorded as a synonym.', 'Seriously Fish reports up to about 40 mm standard length, 14–22°C, pH 6.0–8.5 and 5–20 dGH; a 60 × 30 cm base and a group of 10 or more are recommended.', 'Habitat includes clear, shallow, slow-moving streams with aquatic vegetation, sand, pebbles and leaf litter.', 'Commercial strains may be genetically weak; assess stock condition and provenance. The species is not suitable for a permanently warm aquarium.', 'Legal screen: no List 7 or operative 2007 freshwater TOPS match found. Gauteng release, sale and provincial import rules remain separate.'],
    reviewedOn: '2026-12-31', batch: 88, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'trichopsis-pumila',
    commonName: 'Sparkling gourami',
    scientificName: 'Trichopsis pumila',
    aliases: ['Pygmy gourami', 'Dwarf croaking gourami', 'Ctenops pumilus', 'Trichopsis pumilus var. siamensis'],
    category: 'Fish', subcategory: 'Gouramis', waterTypes: ['Freshwater'],
    summary: 'A small labyrinth fish from the lower Mekong and Thailand, naturally found in still or sluggish, heavily vegetated habitats. Both sexes can produce audible croaking sounds.',
    caution: 'Research candidate only. Keep with very peaceful, similarly sized fish; larger tankmates can intimidate or outcompete it. It can prey on small freshwater shrimp, so do not assume shrimp-safe compatibility. Provide surface access and a tight-fitting cover because it can jump. South African legal screen: no match for the accepted name, former combinations or Trichopsis genus in NEMBA 2020 List 7 or the operative 2007 freshwater TOPS list checked for this batch. Notice 2 paragraph 1(e) exempts alien freshwater fish already within the Republic when the Notice took effect from section 65(1), except release into rivers, wetlands, natural lakes and estuaries; later imports require risk assessment, authorisation and SANBI register entry. Gauteng Ordinance 12 of 1983 sections 79–81 separately restrict release, live-fish sale and import into the Province without permits. Home-possession status for an individual specimen remains NOT CHECKED YET pending lawful provenance and province-specific review. No import, sale or release permission is implied.',
    sourceUrl: 'https://www.seriouslyfish.com/species/trichopsis-pumila',
    references: ['https://www.seriouslyfish.com/species/trichopsis-pumila', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'],
    researchNotes: ['Accepted name: Trichopsis pumila (Arnold, 1936); former combinations include Ctenops pumilus and Trichopsis pumilus var. siamensis.', 'Seriously Fish reports up to about 40 mm standard length, 22–28°C, pH 5.0–7.5 and 1–12 dGH; a 45 × 30 cm base suits a pair or small group.', 'Prefers still or sluggish water with dense aquatic or riparian vegetation; use gentle filtration and surface cover.', 'Both sexes produce croaking sounds. The source reports predation on small Caridina and Neocaridina shrimp.', 'Legal screen: no List 7 or operative 2007 freshwater TOPS match found. Gauteng release, sale and provincial import rules remain separate.'],
    reviewedOn: '2026-12-31', batch: 88, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'cleithracara-maronii',
    commonName: 'Keyhole cichlid',
    scientificName: 'Cleithracara maronii',
    aliases: ['Acara maronii', 'Aequidens maronii'],
    category: 'Fish', subcategory: 'Cichlids', waterTypes: ['Freshwater'],
    summary: 'A shy South American cichlid from slow-moving blackwater streams and tributaries. The keyhole-shaped flank marking is a useful identification feature.',
    caution: 'Research candidate only. It needs a mature, stable aquarium, adequate adult swimming space and cover. Breeding pairs become territorial; do not treat peaceful non-breeding behaviour as proof that every tankmate is suitable. South African legal screen: no match for the accepted name, former combinations or Cleithracara genus in NEMBA 2020 List 7 or the operative 2007 freshwater TOPS list checked for this batch. Notice 2 paragraph 1(e) exempts alien freshwater fish already within the Republic when the Notice took effect from section 65(1), except release into rivers, wetlands, natural lakes and estuaries; later imports require risk assessment, authorisation and SANBI register entry. Gauteng Ordinance 12 of 1983 sections 79–81 separately restrict release, live-fish sale and import into the Province without permits. Home-possession status for an individual specimen remains NOT CHECKED YET pending lawful provenance and province-specific review. No import, sale or release permission is implied.',
    sourceUrl: 'https://www.seriouslyfish.com/species/cleithracara-maronii',
    references: ['https://www.seriouslyfish.com/species/cleithracara-maronii', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'],
    researchNotes: ['Accepted name: Cleithracara maronii (Steindachner, 1881); former combinations include Acara maronii and Aequidens maronii.', 'Seriously Fish reports up to about 110 mm standard length, 21–28°C, pH 4.0–7.5 and 2–15 dGH; a 90 × 30 cm base is the smallest considered.', 'Native range includes French Guiana, Guyana, Suriname, the Orinoco delta region of Venezuela and Trinidad. It inhabits slow-moving or standing blackwater.', 'Naturally shy and sensitive to deteriorating water quality; adequate cover and mature filtration are important.', 'Legal screen: no List 7 or operative 2007 freshwater TOPS match found. Gauteng release, sale and provincial import rules remain separate.'],
    reviewedOn: '2026-12-31', batch: 88, status: 'Research candidate — not verified for stocking advice'
  },,

  // Freshwater Neocaridina commercial colour/pattern lines — separate catalogue listings,
  // linked to the same species-level husbandry identity. Legal home-keeping status remains unchecked.
  {
    id: 'neocaridina-red-cherry',
    commonName: 'Red Cherry Shrimp',
    scientificName: 'Neocaridina davidi (red colour line)',
    category: 'Crustaceans',
    subcategory: 'Cherry shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Cherry Shrimp', 'Red Neocaridina'],
    summary: 'A selectively bred solid-red ornamental line of Neocaridina davidi. Listed separately from other colour and pattern lines because it is sold and selected as its own aquarium variety.',
    caution: 'Colour-line entry, not a separate biological species. Keep the line separate from other Neocaridina varieties when breeding for consistent colour. South African home-keeping legal status remains unchecked; supplier availability is not legal clearance.',
    sourceUrl: 'https://aquamarket.co.za/product/10-x-red-cherry-shrimp/',
    references: ['https://www.glassandgill.co.za/products/red-shrimp', 'https://aquamarket.co.za/product/10-x-red-cherry-shrimp/', 'https://ask.ifas.ufl.edu/publication/in1301'],
    researchNotes: ['Accepted species identity for the standard Cherry Shrimp line: Neocaridina davidi (Bouvier, 1904).', 'Solid red colour line; grades and colour intensity vary between breeders and suppliers.', 'Use the shared Neocaridina davidi care profile; no separate variety-specific water parameters are established.', 'Breeding different colour lines together can produce mixed or less predictable offspring.', 'Legal status: not yet checked for ordinary home keeping in every South African province.'],
    reviewedOn: '2026-12-31', batch: 99, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'neocaridina-blue-dream',
    commonName: 'Blue Dream Shrimp',
    scientificName: 'Neocaridina davidi (Blue Dream colour line)',
    category: 'Crustaceans',
    subcategory: 'Neocaridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Dream Blue Shrimp', 'Blue Neocaridina'],
    summary: 'A selectively bred deep-blue Neocaridina davidi line sold as Blue Dream. It has its own commercial colour identity and should be separately searchable in the freshwater shrimp catalogue.',
    caution: 'Colour-line entry, not a separate biological species. Do not merge with other blue trade strains without evidence that the breeder line is the same. South African home-keeping legal status remains unchecked.',
    sourceUrl: 'https://shrimpnation.co.za/product/blue-dream/',
    references: ['https://shrimpnation.co.za/product/blue-dream/', 'https://aquamarket.co.za/product/blue-dream-shrimp-mixed-grade/', 'https://www.glassandgill.co.za/collections/neocaridina-shrimp'],
    researchNotes: ['Supplier identifies Blue Dream as Neocaridina davidi and describes it as a selectively bred blue line.', 'Blue Dream is a distinct commercial line from Red Cherry, Yellow, Black, Bloody Mary and Rili listings.', 'Use the shared Neocaridina davidi care profile; no separate variety-specific water parameters are established.', 'Maintain line separation when breeding for a stable blue colour; mixed-line offspring may vary.', 'Legal status: not yet checked for ordinary home keeping in every South African province.'],
    reviewedOn: '2026-12-31', batch: 99, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'neocaridina-yellow',
    commonName: 'Yellow Neocaridina Shrimp',
    scientificName: 'Neocaridina davidi (yellow colour line)',
    category: 'Crustaceans',
    subcategory: 'Neocaridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Yellow Shrimp', 'Yellow Sakura', 'Yellow Golden Back'],
    summary: 'A selectively bred yellow Neocaridina davidi line. Yellow and Yellow Golden Back are separately used supplier descriptions; retain Golden Back as a searchable pattern/grade label until the supplier line is confirmed.',
    caution: 'Colour-line entry, not a separate biological species. Do not assume every yellow or golden-back shrimp belongs to one identical breeder strain. South African home-keeping legal status remains unchecked.',
    sourceUrl: 'https://www.aquamarket.co.za/freshwater-shrimp/',
    references: ['https://www.aquamarket.co.za/freshwater-shrimp/', 'https://www.glassandgill.co.za/collections/neocaridina-shrimp', 'https://ask.ifas.ufl.edu/publication/in1301'],
    researchNotes: ['Accepted species identity for ordinary ornamental Yellow Neocaridina: Neocaridina davidi.', 'Yellow Golden Back describes a selected colour/pattern form and is not a separate species.', 'Use the shared Neocaridina davidi care profile; no separate variety-specific water parameters are established.', 'Keep breeding lines separate when selecting for a consistent yellow or dorsal-stripe appearance.', 'Legal status: not yet checked for ordinary home keeping in every South African province.'],
    reviewedOn: '2026-12-31', batch: 99, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'neocaridina-black',
    commonName: 'Black Neocaridina Shrimp',
    scientificName: 'Neocaridina davidi (black colour line; supplier strain to confirm)',
    category: 'Crustaceans',
    subcategory: 'Neocaridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Black Shrimp', 'Black Sakura'],
    summary: 'A commercially sold black Neocaridina colour line. Listed separately from other Neocaridina varieties; exact breeder strain and grade are not specified consistently by suppliers.',
    caution: 'Colour-line entry, not a separate biological species. “Black Shrimp” can cover different grades or breeder lines; do not silently equate all black strains. South African home-keeping legal status remains unchecked.',
    sourceUrl: 'https://www.glassandgill.co.za/collections/freshwater-shrimp',
    references: ['https://www.glassandgill.co.za/collections/freshwater-shrimp', 'https://www.aquamarket.co.za/freshwater-shrimp/', 'https://ask.ifas.ufl.edu/publication/in1301'],
    researchNotes: ['Provisional species-level placement: Neocaridina davidi; supplier strain identity should be checked against specimen photographs or breeder information.', 'Black is a separate commercial colour listing, but the exact strain/grade is not established by the generic supplier label.', 'Use the shared Neocaridina davidi care profile; no separate variety-specific water parameters are established.', 'Maintain line separation when breeding for consistent black colour.', 'Legal status: not yet checked for ordinary home keeping in every South African province.'],
    reviewedOn: '2026-12-31', batch: 99, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'neocaridina-bloody-mary',
    commonName: 'Bloody Mary Shrimp',
    scientificName: 'Neocaridina davidi (Bloody Mary colour line)',
    category: 'Crustaceans',
    subcategory: 'Neocaridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Bloody Mary Neocaridina'],
    summary: 'A premium deep-red Neocaridina trade line sold under the Bloody Mary name. It is separately searchable from standard Red Cherry shrimp because breeders and retailers distinguish the line and its colour/grade.',
    caution: 'Colour-line entry, not a separate biological species. Do not claim a precise genetic origin or guaranteed grade from the trade name alone. South African home-keeping legal status remains unchecked.',
    sourceUrl: 'https://aquamarket.co.za/freshwater-shrimp/',
    references: ['https://aquamarket.co.za/freshwater-shrimp/', 'https://ask.ifas.ufl.edu/publication/in1301'],
    researchNotes: ['Commercially sold as a distinct deep-red Neocaridina line; the exact genetic lineage should not be inferred from the trade name alone.', 'Keep separately listed from standard Red Cherry; the two names represent distinct commercial selection targets.', 'Use the shared Neocaridina davidi care profile; no separate variety-specific water parameters are established.', 'Breeding results and colour intensity depend on line quality and selection.', 'Legal status: not yet checked for ordinary home keeping in every South African province.'],
    reviewedOn: '2026-12-31', batch: 99, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'neocaridina-red-rili',
    commonName: 'Red Rili Shrimp',
    scientificName: 'Neocaridina davidi (red Rili pattern line)',
    category: 'Crustaceans',
    subcategory: 'Neocaridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Rili Red Shrimp', 'Red Rili Neocaridina'],
    summary: 'A selectively bred Neocaridina davidi pattern line with red areas separated by clear or translucent sections. Listed independently from solid Red Cherry shrimp because its pattern is a distinct commercial selection and is sold separately.',
    caution: 'Rili describes a pattern line, not a separate biological species. Pattern coverage and grade vary; do not treat every partially transparent red Neocaridina as a confirmed high-grade Red Rili. South African home-keeping legal status remains unchecked.',
    sourceUrl: 'https://www.glassandgill.co.za/collections/neocaridina-shrimp',
    references: ['https://www.glassandgill.co.za/products/rili-red-shrimp', 'https://www.glassandgill.co.za/collections/neocaridina-shrimp', 'https://ask.ifas.ufl.edu/publication/in1301'],
    researchNotes: ['Red Rili is a pattern-selected Neocaridina davidi trade line with red and translucent body sections.', 'Rili is a pattern class; it is not a separate species and should not be used as a species-level taxonomic name.', 'Separate catalogue listing from solid Red Cherry because the appearance, grading and commercial selection are different.', 'Use the shared Neocaridina davidi care profile; no separate variety-specific water parameters are established.', 'Legal status: not yet checked for ordinary home keeping in every South African province.'],
    reviewedOn: '2026-12-31', batch: 99, status: 'Research candidate — not verified for stocking advice'
  },

  // Caridina trade varieties: separate searchable entries, but not separate species by default.
  // Bee/Taiwan Bee colour lines are grouped cautiously around the ornamental C. cantonensis lineage;
  // hybrid and breeder-line ancestry is not inferred from a trade name.
  {
    id: 'caridina-crystal-red',
    commonName: 'Crystal Red Shrimp',
    scientificName: 'Caridina cf. cantonensis (ornamental bee-shrimp line; exact stock lineage may vary)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Red Bee Shrimp', 'Crystal Red Bee'],
    summary: 'A separately selected red-and-white bee-shrimp line with distinct banding and grading. Listed independently from Crystal Black and other Caridina forms.',
    caution: 'Trade taxonomy is inconsistent: some aquarium sources use Caridina logemanni, while taxonomic research on ornamental bee-shrimp lineages found sampled lines clustering with C. cantonensis. Do not claim a certain species for unverified retail stock. Legal home-keeping status in South Africa remains unchecked.',
    sourceUrl: 'https://www.aquariumcoop.com/blogs/aquarium/freshwater-dwarf-shrimp',
    references: ['https://www.aquariumcoop.com/blogs/aquarium/freshwater-dwarf-shrimp', 'https://doi.org/10.11646/zootaxa.3889.2.1', 'https://www.soshrimp.com/caridina/'],
    researchNotes: ['Distinct red-and-white colour/pattern line; grading reflects colour coverage and pattern quality, not a different care requirement.', 'Scientific naming conflict: Aquarium Co-Op uses C. logemanni; the 2014 molecular study found sampled ornamental bee-shrimp strains grouped with C. cantonensis. Retail trade names alone cannot resolve an individual colony.', 'Share species-line husbandry data only after breeder stock identity and water profile are verified; do not copy Neocaridina parameters.', 'Keep separately searchable from Crystal Black, Blue Bolt and Taiwan Bee varieties.', 'Legal status: South African ordinary home keeping has not been verified; leave legal field blank.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-crystal-black',
    commonName: 'Crystal Black Shrimp',
    scientificName: 'Caridina cf. cantonensis (ornamental bee-shrimp line; exact stock lineage may vary)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Black Bee Shrimp', 'Crystal Black Bee'],
    summary: 'A separately selected black-and-white bee-shrimp line. Its banding, white coverage and grade are distinct from Crystal Red and other Caridina forms.',
    caution: 'Trade taxonomy is inconsistent for ornamental bee shrimp; do not force a species-level identity from the shop name alone. Legal home-keeping status in South Africa remains unchecked.',
    sourceUrl: 'https://www.shrimpscience.com/species/caridina/crystal-black-shrimp/',
    references: ['https://www.shrimpscience.com/species/caridina/crystal-black-shrimp/', 'https://doi.org/10.11646/zootaxa.3889.2.1', 'https://www.soshrimp.com/caridina/'],
    researchNotes: ['Black-and-white bee-shrimp line; grades describe pattern and colour coverage.', 'Some sources use C. cantonensis; the exact species attribution of commercial ornamental bee lines is disputed across aquarium references.', 'Grade changes appearance and commercial value, not a separate biological species or a proven separate care profile.', 'Keep separately searchable from Crystal Red.', 'Legal status: South African ordinary home keeping has not been verified; leave legal field blank.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-blue-bolt',
    commonName: 'Blue Bolt Shrimp',
    scientificName: 'Caridina cf. cantonensis (Taiwan Bee trade line; exact stock lineage may vary)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Blue Bolt Taiwan Bee', 'Extreme Blue Bolt'],
    summary: 'A distinct Taiwan Bee trade variety selected for blue and white colour, with grades differing in the extent and intensity of blue coverage.',
    caution: 'A selectively bred trade line, not a separate species. Extreme Blue Bolt is a grade/coverage description unless a breeder documents a distinct line. South African legal status remains unchecked.',
    sourceUrl: 'https://www.soshrimp.com/caridina/',
    references: ['https://www.soshrimp.com/caridina/', 'https://www.shrimpscience.com/species/caridina/', 'https://doi.org/10.11646/zootaxa.3889.2.1'],
    researchNotes: ['Blue Bolt is a named Taiwan Bee variety and is sold separately from Crystal Red/Black.', 'The 2014 taxonomic study reported ornamental King Kong and Blue Bolt lines among bee-shrimp samples clustering with C. cantonensis; do not assume every breeder colony has identical ancestry.', 'Grade describes blue coverage/intensity, not a separate species or care profile.', 'Caridina bee/Taiwan Bee care generally requires softer, stable water; exact values must be reconciled from specialist husbandry sources before publication.', 'Legal status: South African ordinary home keeping has not been verified; leave legal field blank.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-black-king-kong',
    commonName: 'Black King Kong Shrimp',
    scientificName: 'Caridina cf. cantonensis (Taiwan Bee trade line; exact stock lineage may vary)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Black King Kong', 'BKK Shrimp', 'Black Bolt'],
    summary: 'A separately named Taiwan Bee variety selected for a predominantly solid, deep-black appearance. Retailers distinguish it from Panda and Blue Bolt forms.',
    caution: 'Trade names and line ancestry can overlap; “Black Bolt” is sometimes used for Black King Kong but is not a safe universal synonym. Confirm breeder line before merging aliases. South African legal status remains unchecked.',
    sourceUrl: 'https://www.soshrimp.com/caridina/',
    references: ['https://www.soshrimp.com/caridina/', 'https://www.shrimpkeepers.com/guides/caridina/', 'https://doi.org/10.11646/zootaxa.3889.2.1'],
    researchNotes: ['Black King Kong is sold as a distinct Taiwan Bee line; keep separate from Panda and Blue Bolt.', 'Commercial descriptions vary in how they distinguish Black King Kong, Black Bolt and related grades; do not merge without breeder-level confirmation.', 'Use verified Taiwan Bee husbandry guidance, not Neocaridina parameters.', 'The 2014 taxonomic study found ornamental King Kong-line samples clustered with C. cantonensis, while individual trade stock may have mixed ancestry.', 'Legal status: South African ordinary home keeping has not been verified; leave legal field blank.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-panda',
    commonName: 'Panda Shrimp',
    scientificName: 'Caridina cf. cantonensis (Taiwan Bee trade line; exact stock lineage may vary)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Black Panda Shrimp', 'Panda Taiwan Bee'],
    summary: 'A separately selected black-and-white Taiwan Bee pattern with broad contrasting patches rather than the more regular bands associated with Crystal Black.',
    caution: 'Panda is a trade pattern/line, not a separate species. Similar-looking animals may have different breeder histories. South African legal status remains unchecked.',
    sourceUrl: 'https://www.soshrimp.com/caridina/',
    references: ['https://www.soshrimp.com/caridina/', 'https://www.shrimpkeepers.com/guides/caridina/', 'https://www.caridina.co.uk/caridina-species-varieties-understanding-the-different-types/'],
    researchNotes: ['Distinct Taiwan Bee pattern line; list separately from Crystal Black and Black King Kong.', 'Panda and King Kong names can be used for mixed or adjacent grades by sellers; retain the breeder label and avoid assuming exact genetics.', 'Use verified Taiwan Bee husbandry guidance; no separate water parameters are established by the pattern name.', 'Legal status: South African ordinary home keeping has not been verified; leave legal field blank.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-golden-bee',
    commonName: 'Golden Bee Shrimp',
    scientificName: 'Caridina cf. cantonensis (bee-shrimp trade line; exact stock lineage may vary)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['White Bee Shrimp', 'Golden Bee'],
    summary: 'A separately marketed pale gold to opaque white bee-shrimp line. The trade names Golden Bee and White Bee may overlap, so the exact line should be retained as supplied by the breeder.',
    caution: 'Colour form and trade name do not prove a separate species. Do not merge Golden Bee and White Bee automatically where the breeder distinguishes them. South African legal status remains unchecked.',
    sourceUrl: 'https://www.soshrimp.com/caridina/',
    references: ['https://www.soshrimp.com/caridina/', 'https://www.caridina.co.uk/caridina-species-varieties-understanding-the-different-types/'],
    researchNotes: ['Golden Bee/White Bee are recognised ornamental bee-shrimp trade forms.', 'Retail usage overlaps between pale gold and white lines; keep exact breeder naming and photograph evidence.', 'Use verified bee-shrimp husbandry guidance; no separate parameters established by colour alone.', 'Legal status: South African ordinary home keeping has not been verified; leave legal field blank.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-wine-red',
    commonName: 'Wine Red Taiwan Bee Shrimp',
    scientificName: 'Caridina cf. cantonensis (Taiwan Bee trade line; exact stock lineage may vary)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Wine Red Shrimp', 'Red Wine Taiwan Bee'],
    summary: 'A separately marketed deep burgundy-red Taiwan Bee line, distinct in trade appearance from standard Crystal Red and Red King Kong forms.',
    caution: 'Wine Red is a trade colour/line name, not a separate species. Similar burgundy forms may have different breeding histories. South African legal status remains unchecked.',
    sourceUrl: 'https://www.soshrimp.com/caridina/',
    references: ['https://www.soshrimp.com/caridina/', 'https://www.shrimpkeepers.com/guides/caridina/', 'https://www.caridina.co.uk/caridina-species-varieties-understanding-the-different-types/'],
    researchNotes: ['Wine Red is separately listed by specialist Caridina sellers and described as a Taiwan Bee form.', 'Do not merge with Crystal Red or Red King Kong without documented breeder lineage.', 'Use verified Taiwan Bee husbandry guidance; colour name alone does not establish different water needs.', 'Legal status: South African ordinary home keeping has not been verified; leave legal field blank.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-red-galaxy-pinto',
    commonName: 'Red Galaxy Pinto Shrimp',
    scientificName: 'Caridina cf. cantonensis (ornamental Pinto/Galaxy trade line; hybrid ancestry possible)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Red Galaxy Shrimp', 'Red Galaxy Fishbone Pinto'],
    summary: 'A separately selected red-and-white Pinto/Galaxy pattern line with broken, speckled markings rather than the regular bands of Crystal Red.',
    caution: 'Pinto and Galaxy trade lines can have complex or hybrid ancestry. A trade name alone cannot establish pure species identity or parentage. South African legal status remains unchecked.',
    sourceUrl: 'https://aquaticarts.com/collections/caridina/products/red-galaxy-pinto-shrimp-caridina-cantonensis-a-grade-tank-bred',
    references: ['https://aquaticarts.com/collections/caridina/products/red-galaxy-pinto-shrimp-caridina-cantonensis-a-grade-tank-bred', 'https://www.soshrimp.com/caridina/', 'https://www.neomaaquatics.com/en/guides/caridina-bee-shrimp-care'],
    researchNotes: ['Red Galaxy Pinto is sold as a distinct patterned Caridina trade line.', 'Pattern is visibly different from Crystal Red banding and merits its own catalogue search entry.', 'Retail sources may label these C. cantonensis; Pinto/TaiTiBee breeding histories can involve crosses, so breeder lineage is required before making a definitive species claim.', 'Use specialist Caridina care guidance; no unique water range is established by the pattern name.', 'Legal status: South African ordinary home keeping has not been verified; leave legal field blank.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-black-pinto',
    commonName: 'Black Pinto Shrimp',
    scientificName: 'Caridina cf. cantonensis (ornamental Pinto trade line; hybrid ancestry possible)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Black Galaxy Pinto', 'Black Fishbone Pinto'],
    summary: 'A separately named black-based Pinto pattern line, with fishbone, zebra or spotted-head forms selected as distinct pattern grades.',
    caution: 'Pinto pattern labels and ancestry vary between breeders. Do not assume every Black Pinto, Galaxy or Fishbone specimen is genetically identical. South African legal status remains unchecked.',
    sourceUrl: 'https://www.soshrimp.com/caridina/',
    references: ['https://www.soshrimp.com/caridina/', 'https://www.neomaaquatics.com/en/guides/caridina-bee-shrimp-care', 'https://www.caridina.co.uk/caridina-species-varieties-understanding-the-different-types/'],
    researchNotes: ['Black Pinto is a separately marketed pattern line; fishbone, zebra and spotted-head describe different pattern expressions and should be recorded distinctly when the source confirms them.', 'Some Pinto lines have hybrid breeding histories; keep lineage uncertainty visible rather than assigning a pure species.', 'No separate care values are established by Pinto pattern alone; use verified parent-line husbandry where known.', 'Legal status: South African ordinary home keeping has not been verified; leave legal field blank.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-tiger',
    commonName: 'Tiger Shrimp',
    scientificName: 'Caridina mariae Klotz & von Rintelen, 2014 (trade identity to verify)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Tiger Bee Shrimp'],
    summary: 'A tiger-patterned freshwater Caridina shrimp listed separately from bee/Taiwan Bee colour lines. The revised taxonomy recognises Caridina mariae as the ornamental tiger shrimp.',
    caution: 'Older aquarium sources may call tiger shrimp C. cantonensis or C. cf. cantonensis. Current taxonomic literature distinguishes C. mariae; verify the actual stock rather than relying on a generic shop label. South African legal status remains unchecked.',
    sourceUrl: 'https://www.seriouslyfish.com/articles/new-shrimp-from-hong-kong-and-southern-china/',
    references: ['https://doi.org/10.11646/zootaxa.3889.2.1', 'https://www.seriouslyfish.com/articles/new-shrimp-from-hong-kong-and-southern-china/', 'https://niade.com/critters/tangerine-tiger-shrimp-are-caridina-cantonensis/'],
    researchNotes: ['The 2014 taxonomic revision describes C. mariae and identifies it as the tiger shrimp.', 'Tiger shrimp are not simply another colour grade of Crystal Red/Crystal Black; retain as a separate species-level candidate.', 'Trade labels can be outdated or applied loosely; species identity must be confirmed for individual stock.', 'Legal status: South African ordinary home keeping has not been verified; leave legal field blank.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-tangerine-tiger',
    commonName: 'Tangerine Tiger Shrimp',
    scientificName: 'Caridina cantonensis (trade identity to verify)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Orange Tiger Shrimp'],
    summary: 'An orange/translucent tiger-patterned Caridina trade form, listed separately from the darker Tiger Shrimp and from bee/Taiwan Bee varieties.',
    caution: 'Some older trade references assign Tangerine Tiger to C. serrata, while expert commentary and more recent hobby taxonomy identify C. cantonensis. Do not silently substitute C. mariae or treat all Tiger names as one species. South African legal status remains unchecked.',
    sourceUrl: 'https://niade.com/critters/tangerine-tiger-shrimp-are-caridina-cantonensis/',
    references: ['https://niade.com/critters/tangerine-tiger-shrimp-are-caridina-cantonensis/', 'https://aquaticarts.com/collections/caridina', 'https://doi.org/10.11646/zootaxa.3889.2.1'],
    researchNotes: ['Tangerine Tiger is a distinct commercial form, not automatically the same taxon as the dark-striped Tiger Shrimp.', 'Expert discussion citing the taxonomic authors assigns Tangerine Tiger to C. cantonensis; some aquarium retailers still use C. serrata, so the naming conflict must remain visible pending specimen/breeder confirmation.', 'Do not copy the C. mariae identity for this entry.', 'Legal status: South African ordinary home keeping has not been verified; leave legal field blank.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
] as unknown as CatalogueResearchCandidate[]).filter(Boolean);

// Supplier lookup Batch 14 (20 reviewed labels): 17 unflagged candidates added as batch 52; 3 flagged labels intentionally excluded.
// Batch 13 inventory: 20 additional research-only supplier candidates.
// Batch 14 inventory: South African marine-snail discovery candidates from a 2015 hobbyist thread; identities and suitability remain unverified.
// Batch 15 inventory: 20 cross-category candidates covering brackish fish, marine shrimp and freshwater crayfish; crayfish carry South African legal/biosecurity holds.

// Match the user's previously supplied batch research back to the same
// species records so it appears on the individual catalogue entries.
const normaliseScientificName = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
function extractOriginalResearch(markdown: string) {
  const sections = markdown.split(/(?=^## \d{2}\. )/m).slice(1);
  const result = new Map<string, string>();
  for (const section of sections) {
    const heading = section.match(/^## \d{2}\. (.+?) — \*([^*]+)\*/m);
    if (!heading) continue;
    const scientificName = heading[2].replace(/\s*\([^)]*\)\s*$/, '').trim();
    const body = section.slice(section.indexOf('\n') + 1).trim();
    const key = normaliseScientificName(scientificName);
    if (!key || !body) continue;
    const previous = result.get(key);
    result.set(key, previous ? previous + '\n\n---\n\n' + body : body);
  }
  return result;
}
const ORIGINAL_RESEARCH_BY_SPECIES = new Map<string, string>();
for (const [key, value] of [...extractOriginalResearch(batch001Markdown), ...extractOriginalResearch(batch002Markdown)]) {
  const previous = ORIGINAL_RESEARCH_BY_SPECIES.get(key);
  ORIGINAL_RESEARCH_BY_SPECIES.set(key, previous ? previous + '\n\n---\n\n' + value : value);
}

// Enrich candidate records by stable ID and the matching original research.
// Source URLs stay in the internal research data, not as public item links.

const MARINE_CRUSTACEAN_RESEARCH_NOTES: Record<string, Pick<CatalogueResearchCandidate, 'references' | 'researchNotes' | 'reviewedOn'>> = {
  'lysmata-amboinensis': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.aquariumofpacific.org/onlinelearningcenter/species/pacific_cleaner_shrimp',
      'https://pubmed.ncbi.nlm.nih.gov/35391399/',
      'https://onlinelibrary.wiley.com/doi/10.1002/9781119169147.ch22a'
    ],
    researchNotes: [
      'Indo-Pacific and Red Sea reef shrimp; it uses caves and crevices among reef structure. A universal depth range was not established in this review.',
      'Uses cleaning stations and removes dead tissue and parasites from visiting fishes. This does not guarantee parasite control or replace fish quarantine.',
      'Published larval work describes ten zoeal stages followed by a decapodite stage; spawning does not mean that raising larvae is simple.',
      'Exact group size, long-term captive lifespan, complete feeding schedule and local captive-bred supply remain unresolved.'
    ]
  },
  'lysmata-debelius': {
    reviewedOn: '2026-12-30',
    references: [
      'https://academic.oup.com/jcb/article-abstract/21/2/388/2679816',
      'https://www.marinespecies.org/aphia.php?id=515365&p=taxdetails',
      'https://onlinelibrary.wiley.com/doi/10.1002/9781119169147.ch22a'
    ],
    researchNotes: [
      'Accepted Indo-Pacific reef shrimp identity is retained as Lysmata debelius; do not transfer all care assumptions from L. amboinensis.',
      'A peer-reviewed 2001 study describes this species as territorial and forming long-term pair bonds. Disturbance of an established pair can result in lethal aggression.',
      'The same study reported that commercial-scale captive production was not established at that time; current local captive-bred availability remains unverified.',
      'Species-specific adult footprint, full diet, water targets, feeding frequency and health sensitivities still need further review.'
    ]
  },
  'stenopus-hispidus': {
    reviewedOn: '2026-12-30',
    references: [
      'https://reefbuilders.com/2014/10/13/stenopus-hispidus-a-look-at-a-popular-boxer-shrimp/',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2658',
      'https://www.aqwa.com.au/wp-content/uploads/2025/09/AQWA-Fact-Sheet-Banded-Coral-Shrimp.pdf'
    ],
    researchNotes: [
      'Reef-associated species that uses caves, holes and rocky ledges; reviewed sources report an adult length close to 9–10 cm.',
      'Provide secure crevices and a stable, mature marine system; slow acclimation is advised because abrupt water-chemistry changes can be harmful.',
      'Predatory/scavenging diet includes meaty foods. Confirm actual intake and do not assume its cleaning-station behaviour makes it a reliable fish parasite treatment.',
      'Can be aggressive toward other shrimp and small crustaceans. Keep singly unless a genuine established pair is confirmed.',
      'Reef compatibility is conditional: some aquarium reports describe damage to fleshy corals or anemones, particularly where food is inadequate. Monitor rather than applying a universal reef-safe label.'
    ]
  },
  'thor-amboinensis': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.tfhmagazine.com/articles/saltwater/thor-amboinensis',
      'https://www.bluezooaquatics.com/articles/thor-amboinensis-sexy-shrimp',
      'https://www.was.org/Meeting/Program/PaperDetail/165861'
    ],
    researchNotes: [
      'Very small marine shrimp commonly found in groups among anemone tentacles; aquarium observations also report associations with some corals and zoanthids.',
      'Reported as non-aggressive toward its own species and capable of group living, but exact minimum group size is not established.',
      'Small body size makes it vulnerable to predatory fish and larger invertebrates; host access and safe tankmate selection are important.',
      'It may take meaty scraps and may feed from coral mucus or trapped organisms, but the exact feeding mechanism is unresolved. Do not invent a fixed feeding schedule.',
      'A 2025 aquaculture meeting abstract identifies larval culture and population-sustainability information as research gaps; commercial captive-bred supply is not confirmed.'
    ]
  },
  'lysmata-wurdemanni': {
    reviewedOn: '2026-12-30',
    references: [
      'https://txmarspecies.tamug.edu/invertdetails.cfm?scinameID=Lysmata+wurdemanni',
      'https://www.practicalfishkeeping.co.uk/features/why-dont-my-peppermint-shrimp-eat-aiptasia/',
      'https://pubmed.ncbi.nlm.nih.gov/33056444/'
    ],
    researchNotes: [
      'The Texas A&M University at Galveston species account reports a maximum size of about 5.5 cm and provides diagnostic characters for identification.',
      'The peppermint-shrimp trade name is applied to similar Lysmata species. Confirm the animal against diagnostic features rather than relying on the shop label or colour alone.',
      'Aiptasia consumption is not guaranteed: even correctly identified L. wurdemanni may ignore larger anemones, and lookalike species may be sold under the same trade name.',
      'A 2020 taxonomic revision discusses identification characters in the genus Lysmata and supports retaining species-level distinctions.',
      'Do not market this shrimp as guaranteed pest control; its full captive diet, feeding schedule and compatibility remain specimen- and system-dependent.'
    ]
  },
  'ancylocaris-brevicarpalis': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.sciencedirect.com/org/science/article/pii/S1313298917004128',
      'https://doris.ffessm.fr/Especes/Ancylocaris-brevicarpalis-Crevette-queue-de-paon-942',
      'https://lifg.australian.museum/Group.html?groupId=FKliuEbE&hierarchyId='
    ],
    researchNotes: [
      'Use the accepted combination Ancylocaris brevicarpalis; Periclimenes brevicarpalis is a widely used older combination and should remain a searchable synonym, not a second record.',
      'Adults are obligately associated with sea anemones; juveniles may also occur on soft and hard corals. A suitable host is a core husbandry requirement, not an optional decoration.',
      'Species accounts report a maximum length of about 4 cm and a western/central Indo-Pacific and Red Sea distribution.',
      'Reported diet is carnivorous and detritivorous. It may consume host mucus and, if food is insufficient, nip host tentacles; a complete captive feeding schedule is not established.',
      'Do not infer compatibility with every anemone or coral from the general host association. Exact host matching, long-term captive survival and breeding outcomes remain open.'
    ]
  },
  'clibanarius-tricolor': {
    reviewedOn: '2026-12-30',
    references: ['https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23', 'https://itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=98191'],
    researchNotes: [
      'Valid western Atlantic species found around the Caribbean and Gulf of Mexico; ITIS records Clibanarius tricolor as a valid species.',
      'Feeds on detritus, microalgae and other available organic material on reef surfaces.',
      'Hermit crabs change shells as they grow. Provide a selection of clean, appropriately sized empty shells; shell competition can result in snails being killed or displaced.',
      'A fixed stocking ratio, lifespan and complete feeding schedule were not established in this review.'
    ]
  },
  'paguristes-cadenati': {
    reviewedOn: '2026-12-30',
    references: ['https://www.aquarium.org/animals/red-reef-hermit-crab/', 'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2698'],
    researchNotes: [
      'Western Atlantic and Caribbean reef hermit crab; the Oregon Coast Aquarium describes it as a shallow-reef detritivore.',
      'Aquarium sources describe scavenging of detritus and algae; supplement food only where the available natural food is insufficient.',
      'Offer varied empty shells as it grows. Some aquarium sources report shell-related attacks on snails and other hermits, so do not treat reef-safe as an unconditional guarantee.',
      'Published sources differ on adult-size estimates; no single maximum size is used here pending a stronger species-specific consensus.'
    ]
  },
  'ciliopagurus-strigatus': {
    reviewedOn: '2026-12-30',
    references: ['https://www.surg.org.au/species/ciliopagurus-strigatus-herbst-1804/', 'https://www.cmar.csiro.au/caab/taxon_report.cfm?caab_code=28827015', 'https://doi.org/10.5252/z2009n2a1'],
    researchNotes: [
      'Accepted name is Ciliopagurus strigatus; CAAB/WoRMS records the name as accepted and lists older generic combinations as synonyms.',
      'Occurs on tropical Indo-Pacific reef and coral-bottom habitats. A field account reports feeding on live and dead organisms, algae and detritus.',
      'Reported maximum total length is about 40 mm. Its flattened body and claws allow it to occupy shells with narrow apertures.',
      'A taxonomic paper describes a Ciliopagurus strigatus species-complex; confirm identity using diagnostic features rather than colour pattern alone.',
      'Provide suitable empty shells; the exact preferred shell range and captive group size remain unresolved.'
    ]
  },
  'mithraculus-sculptus': {
    reviewedOn: '2026-12-30',
    references: ['https://www.tfhmagazine.com/articles/saltwater/mithraculus-mithrax-sculptus'],
    researchNotes: [
      'Western Atlantic species associated with algae-covered rocky shores, rubble and seagrass habitats.',
      'Consumes algae, including bubble algae, but is omnivorous rather than a dedicated algae-only feeder.',
      'Larger individuals may prey on small fish and other aquarium animals, particularly when natural food is scarce; reef compatibility is conditional.',
      'Do not treat it as guaranteed bubble-algae control. Monitor feeding and any changes in behaviour toward tankmates.'
    ]
  },
  'lybia-tessellata': {
    reviewedOn: '2026-12-30',
    references: ['https://www.surg.org.au/species/lybia-tessellata-latreille-1812/'],
    researchNotes: [
      'Small tropical Indo-Pacific crab associated with shallow rocky and coral reefs; a field account reports a carapace width around 20 mm.',
      'Carries small sea anemones in its claws, commonly reported as Bunodeopsis or Triactis, and uses the anemones while defending itself and gathering food.',
      'Its host association is a major part of its natural history. Exact host availability and long-term aquarium outcomes require further evidence.',
      'Do not assume that an arbitrary anemone species can replace its natural host or that the crab can be maintained without suitable host access.'
    ]
  },
  'stenorhynchus-seticornis': {
    reviewedOn: '2026-12-30',
    references: ['https://science.mnhn.fr/taxon/species/stenorhynchus/seticornis', 'https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?epi=7&id=6440'],
    researchNotes: [
      'Accepted species name is Stenorhynchus seticornis; museum taxonomy records it in the family Inachoididae.',
      'Caribbean reef crab with a narrow triangular body and very long, slender legs; documented on algae-covered rocks and reef habitats.',
      'A reliable species-specific aquarium diet and safe-tankmate list were not established in this review.',
      'Do not label it a harmless clean-up crab. Hold compatibility advice for small shrimp, worms and other invertebrates pending stronger species-specific evidence.'
    ]
  },
  'neopetrolisthes-maculatus': {
    reviewedOn: '2026-12-30',
    references: ['https://museum.wa.gov.au/explore/blogs/andrew-hosie/creature-feature-neopetrolisthes-maculatus/index.html'],
    researchNotes: [
      'Western Australian Museum records this porcelain crab living on or around large sea anemones on tropical reefs.',
      'It is a filter feeder: fine setae on its mouthparts sweep small suspended organisms and particles from the water.',
      'The museum account reports that a single pair occupies and defends each host anemone; this should not be converted into a general group-housing recommendation.',
      'A suitable host anemone and adequate suspended food are central husbandry considerations. Exact host compatibility and feeding frequency remain unresolved.'
    ]
  },
  'alpheus-bellulus': {
    reviewedOn: '2026-12-30',
    references: ['https://www.tfhmagazine.com/articles/saltwater/pistol-shrimps-and-gobies-perfect-partners-full-article', 'https://scispace.com/pdf/additions-to-the-marine-decapod-crustacea-decapoda-fauna-of-2o1q0r3v.pdf'],
    researchNotes: [
      'Indo-Pacific snapping shrimp documented in a 2022 South African marine-decapod paper from 9 Mile Reef, Sodwana Bay, KwaZulu-Natal.',
      'Lives in burrows and may form mutualistic associations with particular gobies. Published aquarium accounts name several possible partner species, but pairings are not interchangeable.',
      'Provide a stable burrowing area and avoid assuming that any watchman goby will pair with this shrimp.',
      'The snapping behaviour is natural; exact aquarium feeding frequency, lifespan and breeding protocol remain unresolved.'
    ]
  },
  'alpheus-randalli': {
    reviewedOn: '2026-12-30',
    references: ['https://www.practicalfishkeeping.co.uk/features/special-relationships-keeping-pistol-shrimps-and-gobies/', 'https://www.tfhmagazine.com/articles/saltwater/pistol-shrimps-and-gobies-perfect-partners-full-article'],
    researchNotes: [
      'Small Indo-Pacific pistol shrimp known for burrow-sharing with selected shrimp-goby species.',
      'Aquarium literature reports associations with Stonogobiops, Cryptocentrus and Amblyeleotris gobies; confirm compatibility for the exact goby species.',
      'Not every Alpheus species is goby-symbiotic. Trade labels such as “pistol shrimp” are not enough to establish behaviour or pairing.',
      'Provide a stable burrowing area. A complete species-specific feeding schedule, lifespan and captive-breeding method remain unresolved.'
    ]
  },
  'odontodactylus-scyllarus': {
    reviewedOn: '2026-12-30',
    references: ['https://www.montereybayaquarium.org/animals/the-ocean/animals-a-to-z/peacock-mantis-shrimp', 'https://decapoda.nhm.org/pdfs/14509/14509-001.pdf', 'https://www.aqwa.com.au/creature-features/aqwa-facts-peacock-mantis-shrimp/'],
    researchNotes: [
      'Indo-Pacific reef-associated stomatopod that lives in a burrow in sandy, gravelly or rocky reef habitat; a taxonomic account reports a maximum total length around 17 cm.',
      'Predatory diet includes hard-shelled animals such as snails, crabs and molluscs. It is not a community-safe invertebrate.',
      'Solitary and territorial; aquarium specialists recommend a dedicated secure system with a suitable burrow and careful tank maintenance.',
      'Do not house with fish, shrimp, crabs, snails or other invertebrates as a general community recommendation. Exact tank dimensions and water targets require further species-specific verification.'
    ]
  },

  'calcinus-elegans': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=208679&p=taxdetails',
      'https://www.practicalfishkeeping.co.uk/features/natures-janitors-marine-tank-algae-eaters/',
      'https://reefs.com/magazine/aquarium-invertebrates-hermit-crabs/'
    ],
    researchNotes: [
      'WoRMS accepts Calcinus elegans as a marine hermit crab from the Indo-Pacific; the blue-knuckle common name refers to its distinctive blue legs.',
      'It grazes algae and scavenges available food. Do not rely on it to remove every algae type or use a fixed clean-up-crew stocking ratio.',
      'Like other hermits, it must move into larger shells as it grows. Provide spare shells of several suitable sizes; aquarium observations document attacks on snails to obtain their shells.',
      'Reef compatibility is conditional. Reports include damage to snails and occasional coral/invertebrate predation, especially where food or suitable shells are lacking.'
    ]
  },
  'enoplometopus-debelius': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=382834&p=taxdetails',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2675',
      'https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4011363/'
    ],
    researchNotes: [
      'WoRMS accepts Enoplometopus debelius in the reef-lobster family Enoplometopidae; it is not a spiny rock lobster in Family Palinuridae.',
      'Reef-aquarium references describe a cave-dwelling, largely nocturnal carnivore that hides during daylight and searches for food after dark.',
      'It may prey on small fish and other invertebrates. It is territorial toward other reef lobsters; keep singly unless a compatible, established pair is confirmed.',
      'Provide a secure cave and hiding place, especially after moulting. Copper-based medication is unsafe for this and other marine crustaceans.',
      'Exact long-term captive lifespan, breeding success and South African captive-bred availability remain unresolved.'
    ]
  },
  'enoplometopus-occidentalis': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Enoplometopus+occidentalis',
      'https://www.cmar.csiro.au/data/caab/taxon_report.cfm?caab_code=28788002',
      'https://www.liveaquaria.com/products/reef-lobster-red-hawaiian',
      'https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4011364/'
    ],
    researchNotes: [
      'WoRMS and CAAB accept Enoplometopus occidentalis as a distinct marine reef-lobster species in Family Enoplometopidae.',
      'Aquarium accounts describe a cave-using, nocturnal animal that hunts and scavenges after dark and needs a secure retreat during moulting.',
      'It can harm small fish and invertebrates and is territorial toward other reef lobsters. Do not classify it as a peaceful community or clean-up animal.',
      'The trade may use broad reef-lobster labels. Confirm the exact species rather than transferring photographs or husbandry notes from Enoplometopus debelius or unidentified Enoplometopus sp.'
    ]
  },
  'lysmata-grabhami': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=107524&p=taxdetails',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2589',
      'https://oaktrust.library.tamu.edu/items/9dd3d705-f894-4542-a255-d86394a0f9f7'
    ],
    researchNotes: [
      'WoRMS accepts Lysmata grabhami; Hippolysmata grabhami is an older combination and should remain a synonym, not a separate catalogue entry.',
      'Atlantic and eastern Atlantic reef shrimp that establishes cleaning stations. A behavioural study found its cleaning interactions differ from those of Lysmata wurdemanni, so do not merge their behaviour or care notes.',
      'Aquarium sources report it taking meaty foods such as clam, shrimp, krill and mysis. Cleaning is a natural behaviour, not a substitute for quarantine or disease treatment.',
      'It resembles Lysmata amboinensis but is a distinct species. Exact group size, long-term captive lifespan and reliable captive-bred supply remain unresolved.'
    ]
  },
  'lysmata-kuekenthali': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=515372&p=taxdetails',
      'https://www.qualitymarine.com/quality-marine/invertebrates/shrimps/lysmata/kuekenthals-peppermint-57532/',
      'https://www.liveaquaria.com/products/kuekenthal-s-cleaner-shrimp'
    ],
    researchNotes: [
      'WoRMS accepts Lysmata kuekenthali. Older combinations include Hippolyte kükenthali and Hippolysmata kukenthali; retain these as aliases, not separate records.',
      'Aquarium sources describe a red-striped shrimp that scavenges and may consume Aiptasia. This behaviour is not guaranteed and should not be advertised as certain pest control.',
      'Some trade sources report group living, but no verified minimum group size is used here. Do not assume it behaves identically to Lysmata wurdemanni or Lysmata amboinensis.',
      'A full species-specific feeding frequency, long-term lifespan and captive-breeding success remain unresolved.'
    ]
  },
  'ancylomenes-pedersoni': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=514493&p=taxdetails',
      'https://www.sciencedirect.com/science/article/pii/S0022098112000068',
      'https://doris.ffessm.fr/Especes/Ancylomenes-pedersoni-Crevette-nettoyeuse-de-Pederson-418',
      'https://www.practicalfishkeeping.co.uk/features/lets-talk-about-marine-shrimp/'
    ],
    researchNotes: [
      'The accepted name is Ancylomenes pedersoni. Periclimenes pedersoni and Ancylomenes anthophilus are synonyms; do not create separate entries for them.',
      'A peer-reviewed study describes it as an obligate sea-anemone associate, especially with the corkscrew anemone Bartholomea annulata, and an effective cleaner of fish parasites.',
      'Field identification sources report a small, transparent shrimp with purple/lavender markings, generally around 2–3 cm, living on or close to host anemones.',
      'Host access is central to its natural history. Cleaning behaviour does not replace fish quarantine; exact aquarium host matching, captive feeding schedule and larval rearing remain open.'
    ]
  },
  'hymenocera-picta': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=210554&p=taxdetails',
      'https://www.micronesica.org/sites/default/files/biology_of_hymenocera_picta_dana-micronesica_vol._9_no.2_dec._1973o.pdf',
      'https://threatenedtaxa.org/index.php/JoTT/article/view/1519/0',
      'https://www.ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-marine-invertebrates/how-to-look-after-starfish-sea-urchins-and-sea-cucumbers/'
    ],
    researchNotes: [
      'WoRMS accepts Hymenocera picta as an extant Indo-Pacific marine shrimp.',
      'Peer-reviewed observations report a highly specialised diet consisting of sea stars. It can feed on and kill starfish; OATA also warns that harlequin shrimp predate exclusively on starfish.',
      'A long-term aquarium must have a sustainable and suitable sea-star food source. A small pest-star population can be exhausted quickly; do not add this shrimp as a general reef scavenger.',
      'Research reports territorial behaviour and pair associations, but a pair is not required for successful hunting. Exact feeding quantities and a sustainable captive feeding plan remain species- and prey-dependent.'
    ]
  },
  'rhynchocinetes-durbanensis': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=212926&p=taxdetails',
      'https://www.tfhmagazine.com/articles/saltwater/rhynchocinetes-durbanensis',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2594'
    ],
    researchNotes: [
      'WoRMS accepts Rhynchocinetes durbanensis and records common names including Durban hinge-beak shrimp and Durban dancing shrimp. It occurs from Southeast Africa into the Indo-Pacific.',
      'A nocturnal shrimp that shelters in reef crevices, caves and rocky overhangs during daylight.',
      'Aquarium literature warns that it may feed on coral polyps as well as scavenging other foods. Do not call it reef-safe or a harmless clean-up shrimp.',
      'A complete captive feeding schedule, safe group size and reliable South African captive-bred supply remain unresolved.'
    ]
  },
  'saron-marmoratus': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=210450&p=taxdetails',
      'https://www.surg.org.au/species/saron-marmoratus-oliver-1811/',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2593'
    ],
    researchNotes: [
      'WoRMS accepts Saron marmoratus but flags a species-complex issue around this name. Verify the exact specimen identity rather than assuming every marbled Saron in trade is the same species.',
      'Indo-Pacific nocturnal shrimp that hides in coral and rocky rubble by day and emerges after dark; a field account reports a size around 50 mm.',
      'Aquarium references report coral polyps among its preferred foods, so it is not suitable for an unrestricted reef-safe label.',
      'It accepts meaty foods in aquarium accounts. Exact feeding frequency, group structure and long-term captive breeding remain incompletely documented.'
    ]
  },
  'stenopus-tenuirostris': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=210368&p=taxdetails',
      'https://www.reefs.com/meet-the-stenopus/',
      'https://www.cmar.csiro.au/data/caab/taxon_report.cfm?caab_code=28725005'
    ],
    researchNotes: [
      'WoRMS accepts Stenopus tenuirostris as a marine species. Do not confuse it with Stenopus hispidus or the similarly labelled Stenopus cf. zanzibaricus.',
      'Aquarium references describe it as a smaller boxer shrimp with blue-violet colouring; reports suggest it may be less disruptive than larger Stenopus species, but this should not be generalised to all individuals.',
      'Avoid housing it with other Stenopus species and monitor interactions with smaller ornamental shrimp.',
      'Species-specific feeding frequency, minimum space, breeding and long-term captive survival are not well established in the reviewed sources.'
    ]
  },


  'stenopus-scutellatus': {
    reviewedOn: '2026-12-30',
    references: ['https://doris.ffessm.fr/Especes/Stenopus-scutellatus-Crevette-doree-2929', 'https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=97297', 'https://reefs.com/meet-the-stenopus/'],
    researchNotes: [
      'Accepted western Atlantic species; ITIS records Stenopus scutellatus as valid. It is distinct from the larger, red-and-white banded Stenopus hispidus.',
      'Small golden shrimp, reported up to about 4 cm, inhabiting reef crevices and rocky areas.',
      'Acts as a cleaner shrimp, removing parasites and dead skin from small client fish. It usually hides in a crevice with its long antennae exposed and may live in pairs.',
      'Long-term captive-care evidence is limited. Do not apply Stenopus hispidus care parameters automatically.',
      'Exact diet beyond cleaning, group size, lifespan and breeding in home aquaria remain unresolved.'
    ]
  },

  'calcinus-tibicen': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=367457&p=taxdetails',
      'https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?id=6415',
      'https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23',
      'https://mexican-crabs.org/orange-claw-hermit-crab/'
    ],
    researchNotes: [
      'WoRMS accepts Calcinus tibicen. Calcinus formosus, Calcinus sulcatus and Cancer tibicen are synonyms or older combinations and remain aliases, not separate records.',
      'Naturalis describes an orange-clawed hermit crab up to about 3 cm, active by day on reefs and rocky places.',
      'Saltcorner describes it grazing microalgae, macroalgae and decomposing material. It is not a guaranteed solution for every algae problem.',
      'Provide spare shells in a range of sizes. Aquarium and field references describe shell selection and competition between hermits; monitor any snail or hermit injuries.'
    ]
  },
  'enoplometopus-daumi': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=382833&p=taxdetails',
      'https://www.liveaquaria.com/products/daums-reef-lobster',
      'https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4011362/'
    ],
    researchNotes: [
      'WoRMS, CAAB and NOAA COPEPEDIA accept Enoplometopus daumi as a marine reef lobster in Family Enoplometopidae, not the Annexure 9 rock-lobster family Palinuridae.',
      'Aquarium accounts describe a nocturnal cave-dweller that searches live rock for food after dark and hides in a secure cave during moulting.',
      'It is carnivorous and may bother small invertebrates. Compatibility with small shrimp and other crustaceans is limited; do not treat it as a peaceful clean-up animal.',
      'Breeding in captivity is described as extremely difficult. It is sensitive to copper-based medications, which must not be used in a crustacean system.'
    ]
  },
  'stenopus-pyrsonotus': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=210367&p=taxdetails',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2659',
      'https://www.reefcleaners.org/ghost-cave-shrimp'
    ],
    researchNotes: [
      'WoRMS accepts Stenopus pyrsonotus. It is also known as the ghost boxing shrimp or cave shrimp.',
      'Saltcorner describes a shy Indo-West Pacific shrimp found in deeper reef caves and crevices and notes that it is only occasionally seen in the home aquarium trade.',
      'It accepts meaty foods. Saltcorner suggests small pieces of clam, fish or shrimp flesh or live adult brine shrimp, but this is an aquarium-source recommendation rather than a fully validated feeding protocol.',
      'It can be aggressive toward other shrimp and hermit crabs. Keep singly or as a confirmed mated pair; avoid mixing with cleaner shrimp and other ornamental crustaceans.'
    ]
  },
  'stenopus-cyanoscelis': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=210365&p=taxdetails',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=3760',
      'https://www.liveaquaria.com/products/banded-coral-shrimp-yellow'
    ],
    researchNotes: [
      'WoRMS accepts Stenopus cyanoscelis as a marine Indo-West Pacific species.',
      'Saltcorner describes it as a small, shy cave-dweller from deeper reef environments and notes that it is only occasionally seen in the aquarium trade.',
      'Aquarium sources report meaty foods and recommend keeping it singly or in a mated pair. It can be aggressive toward other shrimp and hermit crabs.',
      'Do not assume the retailer label alone is enough for identification; compare the yellow-banded body and blue-leg markings with reliable species images.'
    ]
  },
  'lysmata-boggessi': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=421779&p=taxdetails',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC5607919/',
      'https://www.algaebarn.com/blog/invertebrates/shrimp/peppermint-shrimp-make-a-good-choice/',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2586'
    ],
    researchNotes: [
      'WoRMS accepts Lysmata boggessi. A peer-reviewed market study found it was the most heavily traded peppermint-shrimp species in the US market, often sold under the wrong species name.',
      'The same study documents widespread misidentification among similar Lysmata species. Confirm identity from diagnostic characters; do not assume every shop-labelled peppermint shrimp is L. wurdemanni.',
      'It scavenges and may consume Aiptasia. AlgaeBarn describes it eating pest anemones and leftover foods, but Aiptasia consumption varies and should not be guaranteed.',
      'Saltcorner describes captive-bred specimens as available but says the species is rarely seen in the home aquarium trade; other sources describe it as widely traded. Availability therefore varies by market and supplier.',
      'Provide suitable rock crevices and supplementary meaty foods when natural scavenging and pest-anemone food are insufficient.',
      'HOME KEEPING: NOT CHECKED YET — Exact South African possession and aquarium-keeping requirements for this marine shrimp have not yet been reconciled against current national and provincial schedules. Absence from a checked list is not legal clearance.',
      'IMPORT: NOT CHECKED YET — Confirm whether DFFE marine ornamental import authorisation and veterinary import requirements apply to live marine ornamental crustaceans. Do not assume provisions written for fish automatically apply to shrimp.'
    ]
  },
  'lysmata-seticaudata': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=107528&p=taxdetails',
      'https://www.orafarm.com/product/monaco-peppermint-shrimp/',
      'https://www.rockncritters.co.uk/critters/giant-peppermint-shrimp/rnc-00599',
      'https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4005497/'
    ],
    researchNotes: [
      'WoRMS and GBIF accept Lysmata seticaudata; Lysmata aberrans is a synonym and should not be a separate catalogue entry.',
      'Mediterranean and eastern Atlantic cleaner shrimp that scavenges and may consume Aiptasia. ORA describes captive-cultured specimens and reported Aiptasia consumption, but its product page currently says it is not in production.',
      'The species has a Mediterranean origin. Do not copy tropical cleaner-shrimp temperature values without species-specific evidence; exact preferred captive temperature and long-term tropical survival need further verification.',
      'Cleaning behaviour does not replace quarantine or disease treatment. Feeding frequency, minimum group size and current captive-bred availability remain unresolved.'
    ]
  },

  'gnathophyllum-americanum': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=107607&p=taxdetails',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2610',
      'https://www.practicalfishkeeping.co.uk/features/lets-talk-about-marine-shrimp/',
      'https://www.liveaquaria.com/products/bumble-bee-shrimp'
    ],
    researchNotes: [
      'WoRMS accepts Gnathophyllum americanum as an extant marine shrimp. Saltcorner reports a small adult size around 2.5 cm; aquarium sources describe a wider circumtropical distribution.',
      'In nature it is commonly associated with sea stars, urchins and sea cucumbers and feeds on their tube feet. It may injure echinoderms kept in the same aquarium.',
      'Sources disagree about captive success and feeding: some warn that it is difficult and specialist, while aquarium accounts report that individuals can accept meaty foods such as clam, fish, shrimp, mysis and brine shrimp.',
      'It is small and shy and can be eaten by larger fish. Do not promise that it will eliminate pest starfish, and do not automatically apply the specialist Harlequin shrimp diet.',
      'HOME KEEPING: NOT CHECKED YET — Exact South African possession and aquarium-keeping requirements for this marine shrimp have not yet been reconciled against current national and provincial schedules. Absence from a checked list is not legal clearance.',
      'IMPORT: NOT CHECKED YET — Confirm whether DFFE marine ornamental import authorisation and veterinary import requirements apply to live marine ornamental crustaceans. Do not assume provisions written for fish automatically apply to shrimp.'
    ]
  },
  'urocaridella-antonbruunii': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=220201&p=taxdetails',
      'https://www.qualitymarine.com/quality-marine/invertebrates/shrimps/urocaridella/bruuns-cleaning-partner-57516/',
      'https://www.tropicalmarinecentre.com/de/downloads/files/instructions/The%20Next%20Wave%2060/NW_60_85_INSTRUCTION_WEB_V07.pdf'
    ],
    researchNotes: [
      'WoRMS accepts Urocaridella antonbruunii. Periclimenes antonbruunii is a superseded combination and Leandrites longipes is a synonym; do not create separate entries.',
      'Quality Marine sells it as Bruun’s Cleaner Shrimp and reports a size close to 1 inch. It is not commonly seen in the aquarium trade.',
      'Aquarium sources describe an omnivorous diet including algae, detritus, small invertebrates and planktonic organisms. They also warn against copper-based medication in invertebrate systems.',
      'Exact host association, minimum group size and species-specific long-term captive requirements remain uncertain. Do not copy care information from unrelated Urocaridella species.'
    ]
  },
  'alpheus-armatus': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=421729&p=taxdetails',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2597',
      'https://www.saltwaterfish.com/product-curly-que-pistol-shrimp-64710',
      'https://www.tfhmagazine.com/articles/saltwater/pistol-shrimps-and-gobies-perfect-partners-full-article'
    ],
    researchNotes: [
      'WoRMS accepts Alpheus armatus as a western Atlantic marine pistol shrimp. Specialist sources report an adult size around 4 cm and association with the curlycue anemone Bartholomea annulata.',
      'It excavates in rubble and reef structure and produces loud snapping sounds with its enlarged claw. Provide stable rockwork and suitable rubble or sand for shelter.',
      'Aquarium sources differ on goby pairing: some describe a possible goby partner, while others state that this species is not normally a goby symbiont and emphasise its anemone relationship. Do not promise a goby partnership.',
      'It accepts meaty foods, but may be rarely available in the home aquarium trade. Its exact host-anemone and captive feeding requirements need confirmation for the individual.'
    ]
  },
  'alpheus-soror': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4133131/',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2606',
      'https://www.tfhmagazine.com/articles/saltwater/pistol-shrimps-and-gobies-perfect-partners-full-article',
      'https://www.liveaquaria.com/products/bullseye-snapping-shrimp'
    ],
    researchNotes: [
      'NOAA COPEPEDIA reports Alpheus soror as an accepted species. Aquarium references call it the bullseye or clown pistol shrimp and report an Indo-West Pacific distribution.',
      'It lives in rubble-bottom caves and burrows. Unlike many pistol shrimps, it is generally not an obligate goby partner; some observations describe occasional or facultative goby associations.',
      'It accepts meaty foods and scavenges, but can take small shrimp, snails or tube worms. Provide secure rockwork and a suitable burrow and monitor smaller invertebrates.',
      'It is rarely available in the home aquarium trade. Do not assign a fixed group size or assume it will pair with an arbitrary goby.'
    ]
  },
  'alpheus-immaculatus': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4009877/',
      'https://www.gbif.org/taxon/85LJZ',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2601',
      'https://doi.org/10.2307/1548488'
    ],
    researchNotes: [
      'NOAA COPEPEDIA and Catalogue of Life recognise Alpheus immaculatus as an accepted marine species; it is also called the spotless snapping shrimp.',
      'The original species work describes it as a sibling species of Alpheus armatus associated with the Caribbean sea anemone Bartholomea annulata. Keep the two scientific identities separate.',
      'Saltcorner reports an adult size around 4 cm and says it is rarely available in the home aquarium trade. It hides in rubble by day and may be heard snapping at night.',
      'Offer suitable meaty foods near its hiding place. Confirm host-anemone compatibility and do not assume a goby partnership or copy all A. armatus details.'
    ]
  },
  'petrolisthes-galathinus': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.marinespecies.org/aphia.php?id=421875&p=taxdetails',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2715',
      'https://www.liveaquaria.com/products/porcelain-crab',
      'https://www.reefstockonline.co.uk/shop/critters/crabs/porcelain-crab-petrolisthes-galathinus/'
    ],
    researchNotes: [
      'WoRMS accepts Petrolisthes galathinus as a western Atlantic marine porcelain crab. It is distinct from the anemone-associated Neopetrolisthes maculatus.',
      'Saltcorner reports it from coastal reefs and in association with large barrel sponges, but states that it does not require an anemone host.',
      'It is a suspension/filter feeder using feather-like mouthparts to collect plankton and particles from the water. Aquarium sources also report scavenging of small meaty foods.',
      'Provide stable rockwork and places to hide, a steady supply of suitable suspended food and protection from predatory fish. Sources describe it as peaceful and reef-compatible, but it should not be treated as a conventional scavenger.'
    ]
  },

};

const FRESHWATER_CRUSTACEAN_RESEARCH_NOTES: Record<string, Pick<CatalogueResearchCandidate, 'references' | 'researchNotes' | 'reviewedOn'>> = {
  'cambarellus-diminutus': {
    reviewedOn: '2026-12-30',
    references: [
      'https://www.gbif.org/taxon/7RTTK',
      'https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=97620',
      'https://www.fws.gov/media/ecological-risk-screening-summary-least-crayfish-cambarellus-diminutus-uncertain-risk',
      'https://www.garnelio.de/en/blogs/blog/zwergkrebse-der-gattung-cambarellus-im-aquarium'
    ],
    researchNotes: [
      'GBIF and ITIS recognise Cambarellus diminutus as a valid freshwater crayfish species. The supplier spelling “diminitus” is a misspelling and is retained only as a searchable supplier-label alias.',
      'Native to a small area of southern Alabama and Mississippi in the United States. The US Fish and Wildlife Service describes it as a small species with a limited native range and an uncertain ecological risk assessment.',
      'Aquarium references describe it as a small omnivorous dwarf crayfish that uses vegetation, leaves and small shelters. It may eat young shrimp and other small invertebrates; do not assume it is harmless to shrimp colonies.',
      'Provide secure cover and escape-proof tank fittings. North American crayfish can carry crayfish plague; maintain biosecurity and never release the animal, offspring or transport water into natural waterways.',
      'Care sources differ on temperature and hardness. No single species-specific water-parameter range or minimum tank size is published here until stronger evidence is reconciled.'
    ]
  }
};
const MARINE_MOLLUSC_RESEARCH_CANDIDATES_94: CatalogueResearchCandidate[] = [
  {
    id: 'za-marine-trochus-radiatus',
    commonName: 'Radiate Top Shell Snail',
    scientificName: 'Trochus radiatus',
    category: 'Snails and molluscs',
    subcategory: 'Grazing snails',
    waterTypes: ['Marine'],
    summary: 'A marine top-shell snail reported in the aquarium trade as an algae and detritus grazer.',
    caution: 'Research-only candidate, not a stocking approval or complete care profile. LiveAquaria reports a maximum size around 3.8 cm and describes grazing on algae and detritus, with supplemental herbivore foods when natural growth is insufficient. Maintain stable marine conditions and avoid assuming that it will control all algae or tolerate starvation. South African marine-invertebrate home keeping remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1). DFFE marine ornamental import authorisation and source-country export requirements are separate checks. Do not collect it from the sea or release aquarium livestock into natural waters.',
    sourceUrl: 'https://www.marinespecies.org/',
    batch: 94,
    references: [
      'https://www.liveaquaria.com/products/radiate-top-shell-snail',
      'https://reefapp.net/en/encyclopedia/gastropods',
      'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
      'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf',
      'https://cites.org/eng/app/appendices.php',
      'https://www.dffe.gov.za/fim_rightspermit_importsexports'
    ],
    researchNotes: [
      'LiveAquaria identifies the aquarium-trade Radiate Top Shell Snail as Trochus radiatus and reports a maximum size of about 1.5 inches. It describes an herbivorous diet of algae and detritus, nocturnal grazing, and supplemental herbivore foods.',
      'ReefApp describes Trochus as a marine aquarium gastropod group used for algae control. Group-level advice is not substituted for species-specific feeding or stocking claims.',
      'The exact species name was checked against the current AA research-candidate source before insertion; no matching scientific-name or canonical-ID record was found.',
      'The AA legal-exclusion register, Marine Living Resources Regulations Annexure 9, Marine TOPS Notice 476/2017 and current CITES appendices were checked for this name. No exact listed-taxon or applicable higher-taxon match was identified in the reviewed sources. This is not blanket legal clearance.',
      'MLRA Regulation 55(1) and the DFFE interpretation for home possession of marine molluscs remain unresolved. Home keeping stays NOT CHECKED YET; import, collection, sale, purchase, provincial movement, municipal rules and lawful source remain separate checks.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-columbella-mercatoria',
    commonName: 'Common Dove Snail',
    scientificName: 'Columbella mercatoria',
    category: 'Snails and molluscs',
    subcategory: 'Grazing snails',
    waterTypes: ['Marine'],
    summary: 'A small Atlantic marine snail reported to graze film algae, diatoms and fine algal growth on rock and glass.',
    caution: 'Research-only candidate, not a stocking approval or complete care profile. Reef Cleaners reports a maximum size around 2 cm and grazing on film algae, diatoms, fine hair algae and algal detritus. It may reproduce in aquaria, but no guaranteed breeding outcome is implied. Provide enough natural grazing material and supplemental marine foods if needed; remove uneaten food. South African marine-invertebrate home keeping remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1). DFFE marine ornamental import authorisation and source-country export requirements are separate checks. Do not collect it from the sea or release aquarium livestock into natural waters.',
    sourceUrl: 'https://www.reefcleaners.org/dove-snail-detail',
    batch: 94,
    references: [
      'https://www.reefcleaners.org/dove-snail-detail',
      'https://coralaxy.de/en/products/columbella-mercatoria-1',
      'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
      'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf',
      'https://cites.org/eng/app/appendices.php',
      'https://www.dffe.gov.za/fim_rightspermit_importsexports'
    ],
    researchNotes: [
      'Reef Cleaners identifies Columbella mercatoria as the Common Dove Snail and reports a maximum size of about 20 mm. It describes feeding on film algae, diatoms, fine hair algae, algal detritus and some cyanobacteria, with activity on rock, glass and substrate.',
      'Coralaxy describes captive-bred specimens and reports a typical size around 10–20 mm. Its retailer husbandry values are retained as a source lead, not adopted as AA universal minimum tank or water-parameter targets.',
      'The exact species name was checked against the current AA research-candidate source before insertion; no matching scientific-name or canonical-ID record was found.',
      'The AA legal-exclusion register, Marine Living Resources Regulations Annexure 9, Marine TOPS Notice 476/2017 and current CITES appendices were checked for this name. No exact listed-taxon or applicable higher-taxon match was identified in the reviewed sources. This is not blanket legal clearance.',
      'MLRA Regulation 55(1) and the DFFE interpretation for home possession of marine molluscs remain unresolved. Home keeping stays NOT CHECKED YET; import, collection, sale, purchase, provincial movement, municipal rules and lawful source remain separate checks.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'clibanarius-digueti',
    commonName: 'Mexican red-legged hermit crab',
    scientificName: 'Clibanarius digueti',
    category: 'Crustaceans',
    subcategory: 'Hermit crabs',
    waterTypes: ['Marine'],
    aliases: ['Mexican red-leg hermit crab', 'Blue-spotted hermit crab', 'Gulf of California hermit crab', 'Red-leg reef hermit'],
    summary: 'Small eastern Pacific hermit crab from the Gulf of California and western Mexico; grazes algae and scavenges detritus and other organic material.',
    caution: 'Needs several suitable empty marine snail shells in different sizes. It may displace or kill snails or other hermits when competing for shells. Do not assume every individual is harmless to all tankmates; copper-based treatments are unsafe.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=367502&p=taxdetails',
    batch: 64,
    references: [
      'https://www.marinespecies.org/aphia.php?id=367502&p=taxdetails',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2692',
      'https://fishprofiles.com/profiles/crustaceans/Clibanarius_digueti/',
      'https://www.qualitymarine.com/quality-marine/invertebrates/crabs-hermit/clibanarius/red-tip-52546/'
    ],
    researchNotes: [
      'Taxonomic identity: ITIS recognises Clibanarius digueti Bouvier, 1898 as a valid species. The current common names in aquarium sources include Mexican red-legged hermit and blue-spotted hermit; do not confuse it with Clibanarius tricolor.',
      'Range and habitat: sources place it on the western coast of Mexico and in the Gulf of California, including intertidal rocky shores and tide pools. It is a marine species, not a freshwater or brackish crab.',
      'Adult size: aquarium references report about 2 cm; some sources round this to approximately 2.5 cm. Retain the approximate range rather than inventing a more precise adult size.',
      'Feeding: specialist aquarium sources describe grazing on algae, including slime algae, and scavenging detritus and dead organic matter. It may accept supplementary algae wafers and ordinary suitable aquarium foods; do not promise control of a particular nuisance algae.',
      'Shell and compatibility: hermits need appropriately sized empty shells as they grow. Sources warn that shell competition can injure or kill other hermits and may lead to attacks on live snails. Keep spare shells available and monitor actual behaviour.',
      'Captive evidence is mixed: aquarium trade and specialist husbandry sources describe it as an aquarium species, while one species database reports no successful captive-keeping records at the time of its review. Treat long-term captive outcomes and compatibility as incompletely established.',
      'Pre-add legal screen (31 December 2026): no exact-name match was identified in NEMBA 2020 List 10 or the current marine TOPS name search. It is in family Diogenidae, not the Family Palinuridae rock-lobster group named in MLRA Annexure 9. No exact-name CITES Appendix match was identified in the targeted check. These are schedule checks, not blanket legal clearance.',
      'South African legal status: DFFE requires an import permit for marine ornamental specimens intended for aquarium display, including hobbyist aquaria. Home keeping/possession remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1) for marine invertebrates. Collection, domestic trade, provincial movement, municipal rules and lawful source remain separate checks.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'phimochirus-operculatus',
    commonName: 'Polka-dot hermit crab',
    scientificName: 'Phimochirus operculatus',
    category: 'Crustaceans',
    subcategory: 'Hermit crabs',
    waterTypes: ['Marine'],
    aliases: ['Polkadotted hermit crab', 'Dwarf blue-leg hermit crab', 'Right-handed hermit crab', 'Eupagurus operculatus', 'Pagurus operculatus', 'Pylopagurus operculatus', 'Pylopagurus samariensis'],
    summary: 'Small western Atlantic hermit crab from intertidal and shallow marine habitats; feeds as an omnivorous scavenger.',
    caution: 'Provide a selection of clean, empty marine shells in suitable sizes. Some aquarium observations report territorial behaviour and attacks on other hermits; do not rely on a blanket peaceful or reef-safe label. Very small fish and tubeworms may be vulnerable.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=366821&p=taxdetails',
    batch: 64,
    references: [
      'https://www.marinespecies.org/aphia.php?id=366821&p=taxdetails',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2701',
      'https://www.reeflex.net/tiere/2270_Phimochirus_operculatus.htm',
      'https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=97863'
    ],
    researchNotes: [
      'Taxonomic identity: WoRMS accepts Phimochirus operculatus (Stimpson, 1859). Older combinations include Eupagurus operculatus, Pagurus operculatus and Pylopagurus operculatus; Pylopagurus samariensis is listed as a junior synonym. Keep these as aliases, not separate catalogue records.',
      'Range and habitat: aquarium and taxonomic sources place the species in the western Atlantic, including the Gulf of Mexico and Caribbean, in intertidal and shallow marine habitats.',
      'Adult size: specialist aquarium sources report about 2.5 cm. A separate aquarium database gives a similar 1–2.5 cm range.',
      'Feeding: described as an omnivore/scavenger that consumes algae, detritus and suitable prepared or frozen foods. Do not assume it can live on nuisance algae alone.',
      'Shell and compatibility: provide several suitable empty shells. Some keeper observations report territorial behaviour and attacks on other hermits, while trade sources describe it as peaceful. Treat compatibility as variable and avoid a universal reef-safe claim.',
      'Trade and captive evidence: specialist sources list it as an aquarium hermit crab, but one database notes it is uncommon in imports and another records limited captive-keeping experience. Long-term group size, breeding and lifespan remain unresolved.',
      'Pre-add legal screen (31 December 2026): no exact-name match was identified in NEMBA 2020 List 10 or the current marine TOPS name search. It is in family Paguridae, not the Family Palinuridae rock-lobster group named in MLRA Annexure 9. No exact-name CITES Appendix match was identified in the targeted check. These are schedule checks, not blanket legal clearance.',
      'South African legal status: DFFE requires an import permit for marine ornamental specimens intended for aquarium display, including hobbyist aquaria. Home keeping/possession remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1) for marine invertebrates. Collection, domestic trade, provincial movement, municipal rules and lawful source remain separate checks.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-nassarius-margaritifer',
    commonName: 'Margarite Nassarius',
    scientificName: 'Nassarius margaritifer',
    category: 'Snails and molluscs',
    subcategory: 'Sand and detritus snails',
    waterTypes: ['Marine'],
    aliases: ['Pearl Nassarius', 'Margarite Nassa', 'Margarite Nassa Mud Snail', 'Nassarius margaritiferus', 'Nassarius (Zeuxis) margaritifer', 'Nassarius (Zeuxis) margaritiferus', 'Nassarius margaritifera', 'Nassa costellifera', 'Nassa quoyii', 'Buccinum margaritiferum', 'Zeuxis margaritifer'],
    summary: 'A small Indo-Pacific marine snail that buries itself in sand and emerges to scavenge leftover meaty food and organic matter.',
    caution: 'Research-only candidate, not a stocking approval. This is a scavenger, not an algae eater. Provide suitable sand for burrowing and offer controlled portions of marine meaty foods when natural leftovers are insufficient; remove uneaten food. Published shell records range about 20–35 mm, so allow for an adult around 3.5 cm. A specialist aquarium profile gives 23–28°C, but a multi-source consensus for temperature and other water parameters has not been established. Do not adopt the single-source 30 L minimum as a universal tank rule. Exact-species South African shop availability has not been verified; local Nassarius listings are not identified to species.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+margaritifer',
    batch: 95,
    references: [
      'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+margaritifer',
      'https://www.godac.jamstec.go.jp/bismal/e/view/9051622',
      'https://www.reeflex.net/tiere/3932_Nassarius_margaritifer.htm',
      'https://www.reefcleaners.org/nassarius-margaritifer',
      'https://www.sealifebase.org/summary/SpeciesSummary.php?id=91947&lang=English',
      'https://conchology.be/?family=NASSARIIDAE+NASSARIINAE&fullspecies=Nassarius+%28Zeuxis%29++margaritifer&shellID=3313&t=263',
      'https://thecoralbar.co.za/',
      'https://www.heldereef.co.za/marine-shrimp-snails/'
    ],
    researchNotes: [
      'Taxonomy: current WoRMS results accept Nassarius margaritifer (Dunker, 1847). WoRMS also maps Nassarius (Zeuxis) margaritiferus, N. (Zeuxis) margaritifer, N. margaritifera and Nassa costellifera to the accepted N. margaritifer. BISMAL displays N. margaritiferus as accepted and treats N. margaritifer as a synonym; its record was last modified in 2018. The newer WoRMS treatment is used as the working accepted name, with N. margaritiferus retained as a searchable synonym rather than a second record.',
      'Range and adult size: Hardy’s Internet Guide records the species from KwaZulu-Natal through East Africa to the Philippines and gives a 20–35 mm shell-size range. Conchology specimen records include Mozambique and multiple Indo-Pacific localities, with many specimens around 22–27 mm. Use about 3.5 cm as a cautious upper planning figure, not a universal measured maximum.',
      'Habitat and feeding: aquarium references describe a sand-burrowing substrate dweller that emerges when it detects food. Reef Cleaners identifies detritus and leftover fish food as its foods and notes that the larger species is suited to larger meaty food pieces than the smaller N. vibex. It is a scavenger, not an algae grazer; do not market it as an algae-control snail or as a replacement for aquarium maintenance.',
      'Aquarium conditions: Reeflex gives 23–28°C and a 30 L aquarium suggestion. These are specialist secondary-source figures, not a multi-source consensus or a validated universal minimum. No dependable species-specific pH, GH, KH, TDS, salinity tolerance limits, feeding frequency, portion size or lifespan were established in this review.',
      'Behaviour and compatibility: the species buries in available sand and emerges to feed. A precise group requirement is not established. General Nassarius compatibility claims should not be treated as guarantees for every fish, hermit crab or predatory invertebrate; assess actual tankmates and adult size.',
      'Breeding: SeaLifeBase classifies the species as a non-broadcast spawner. Reeflex reports captive breeding and offspring in trade, but detailed species-specific egg placement, development time, larval/juvenile rearing, first foods and reliable home-breeding instructions were not established. Do not invent an incubation or feeding schedule.',
      'Trade availability: Reeflex and Reef Cleaners list the exact species, although Reef Cleaners currently shows no stock and describes availability as irregular. South African shops list generic Nassarius snails, but the retrieved local listings do not identify them as N. margaritifer; exact local availability remains unverified and must not be inferred from a genus-level trade label.',
      'Duplicate check: the current AA catalogue and catalogue-research source were searched for Nassarius margaritifer, N. margaritiferus and the recorded aliases. No existing species record or alias collision was found. Existing Nassarius arcularia remains a separate species.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-lithopoma-phoebium',
    commonName: 'Spiny Star Snail',
    scientificName: 'Lithopoma phoebium',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Astraea phoebia', 'Astralium phoebium', 'Spiny Star Astraea', 'Ninja Star Snail'],
    summary: 'A small western Atlantic marine snail that grazes algae and biofilm from rock and other hard surfaces.',
    caution: 'Research-only candidate, not a stocking approval. Aquarium sources describe it as a useful small algae grazer, especially for film algae and diatoms. Reported adult shell size is around 2.5 cm. Keep it in a mature marine aquarium with natural grazing growth; supplement with suitable marine algae food if the available growth is insufficient. It is sensitive to sudden salinity changes and may crawl above the waterline, so use a secure cover and check exposed surfaces. Retailer temperature and water values are single-source guides, not a multi-source species consensus. No universal minimum aquarium size, feeding frequency or stocking ratio is assigned. Avoid snail-eating fish and invertebrates.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=413409&p=taxdetails',
    batch: 96,
    references: [
      'https://www.marinespecies.org/aphia.php?id=413409&p=taxdetails',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2768',
      'https://www.liveaquaria.com/products/spiny-star-astraea',
      'https://www.abyssaquatics.co.uk/product/spiny-star-snail/'
    ],
    researchNotes: [
      'Taxonomy: WoRMS accepts Lithopoma phoebium (Röding, 1798). Astraea phoebia is the original combination and is retained as a searchable alias, not used as the current scientific name.',
      'Range and habitat: the available species accounts place it in the western Atlantic, including Florida through the Caribbean and toward Brazil, on shallow rocky and intertidal surfaces with algae and diatom growth.',
      'Size and feeding: Saltcorner reports about 2.5 cm and describes grazing on green microalgae, turf algae and brown diatoms. LiveAquaria also describes it as a small herbivorous grazer. Do not promise that it will control every nuisance algae or survive in a tank with little natural food.',
      'Aquarium behaviour: specialist aquarium sources report occasional trade use and warn that shallow-intertidal nerite/turban-type snails can be sensitive to salinity changes. A secure lid is a prudent precaution where snails may climb above the waterline.',
      'Duplicate check: the accepted name Lithopoma phoebium, original combination Astraea phoebia and listed aliases were checked against the current AA catalogue-research source. No matching species record or alias collision was found.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-babylonia-formosae',
    commonName: 'Orange Marble Snail',
    scientificName: 'Babylonia formosae',
    category: 'Snails and molluscs',
    subcategory: 'Sand and detritus snails',
    waterTypes: ['Marine'],
    aliases: ['Formosan Ivory Shell', 'Babylon Snail', 'Orange Marble Babylon'],
    summary: 'A tropical marine whelk that buries in sand and searches for meaty food and organic material.',
    caution: 'Specialist research candidate, not a general algae-cleanup snail. Aquarium sources describe it as a carnivorous scavenger that needs access to meaty marine foods; do not rely on algae or detritus alone as its diet. Adult size reports vary: shell references give about 3.5–6 cm, while aquarium sellers report up to about 8 cm, so plan for the larger animal. It may prey on smaller snails and bivalves; do not describe it as universally reef-safe or harmless to other molluscs. Provide suitable sand for burrowing and monitor feeding so uneaten food is removed. Retailer water values and minimum-volume claims are not established as a multi-source consensus.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Babylonia',
    batch: 96,
    references: [
      'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Babylonia',
      'https://www.conchology.be/?family=BABYLONIIDAE&fullspecies=Babylonia+formosae+formosae&shellID=330&t=263',
      'https://www.abyssaquatics.co.uk/product/orange-marble-snail/',
      'https://aquagroup.co.uk/products/orange-marble-babylonia-formosae',
      'https://www.coralreefaquatics.co.uk/store/product/186_livestock/212_marine/208_marine-inverts-and-snails/252_snails/2473_orange-marble-snail/',
      'https://www.aquaorinoco.com/product/babylonia-formosae-caracol-babilonia'
    ],
    researchNotes: [
      'Taxonomy: WoRMS lists Babylonia formosae (G. B. Sowerby II, 1866) as a current species. The subspecies name B. formosae habei is treated separately as B. habei; it is not merged into this record.',
      'Identity distinction: this is not Babylonia zeylanica. The existing AA Babylonian snail candidate remains a separate taxon and must not be merged on the basis of the shared Babylon/Babylonia trade wording.',
      'Adult size: Hardy’s Internet Guide records 35–60 mm for B. formosae formosae. Aquarium retailers report maximum sizes up to about 8 cm. The larger value is retained as a cautious planning figure because trade specimens and subspecies identification may vary.',
      'Habitat and feeding: aquarium sellers describe a sand-associated burrowing snail that emerges to scavenge. Multiple retailer descriptions identify it as carnivorous or meaty-food scavenging rather than a dependable algae grazer. Feed controlled portions of suitable marine meaty foods when natural leftovers are insufficient and remove uneaten food.',
      'Compatibility: sources warn that Babylonian snails may prey on smaller snails and bivalves. Other retailer claims of “reef safe” are not treated as a guarantee. Avoid housing it with valuable small molluscs or other vulnerable sessile invertebrates unless the actual risk is understood.',
      'Aquarium evidence: several specialist retailers list the exact species, but their water values and minimum tank volumes differ. No universal minimum tank size, feeding frequency, lifespan or home-breeding protocol is established by the evidence reviewed.',
      'South African availability: the local shop listings reviewed for this batch did not identify B. formosae by exact scientific name. Local availability remains unverified; a generic Babylonian snail or Nassarius trade label is not enough to confirm this species.',
      'Duplicate check: Babylonia formosae and its exact name were compared with the current AA catalogue-research source. No matching species record or alias collision was found; B. zeylanica remains distinct.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  }
];

const MARINE_ANEMONE_RESEARCH_CANDIDATES_106: CatalogueResearchCandidate[] = [
  {
    id: 'entacmaea-quadricolor', commonName: 'Bubble-tip anemone', scientificName: 'Entacmaea quadricolor',
    category: 'Anemones', subcategory: 'Clownfish-hosting anemones', waterTypes: ['Marine'],
    aliases: ['Bubble tip anemone', 'Rose bubble-tip anemone', 'BTA'],
    summary: 'Indo-Pacific and Red Sea host anemone with a distinctive bulbous-tipped tentacle form; commonly kept with clownfish and capable of splitting in aquariums.',
    caution: 'More adaptable than many host anemones, but still needs a mature, stable marine aquarium. It can move and sting neighbouring corals; protect pump and overflow intakes. Captive-propagated specimens are generally a safer choice than stressed wild-collected stock.',
    sourceUrl: 'https://reefbuilders.com/2023/02/08/the-indomitable-red-bubble-tip-anemone/',
    references: ['Reef Builders — The indomitable Red Bubble Tip Anemone', 'Practical Fishkeeping — Keeping anemones in the reef aquarium', 'Nausicaá — Bubble-tip anemone species profile'],
    researchNotes: [
      'Identification and range: Entacmaea quadricolor is an Indo-Pacific and Red Sea sea anemone. The swollen tentacle tips are variable and may be absent in aquarium specimens; do not identify it by bulb tips alone.',
      'Adult size: Reef aquarium sources report a disc approaching about 30 cm (12 in); allow for further growth and movement rather than planning around the purchase size.',
      'Placement and water movement: It anchors its foot deep in a rock crevice or protected cavity while extending its oral disc into the light. Provide suitable moderate-to-strong reef lighting and enough circulation without directing a harsh jet at the animal.',
      'Feeding: It receives much of its energy from symbiotic algae. Offer small marine meaty foods occasionally; avoid oversized meals and remove uneaten food.',
      'Compatibility and breeding: It is a natural host for several clownfish species, but hosting is not guaranteed. It may reproduce by splitting (binary fission) in aquariums. Keep space between it and corals because it can sting and move.'
    ],
    reviewedOn: '2026-12-31', batch: 106,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Entacmaea_Quadricolor.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Entacmaea_Quadricolor.jpg',
    imageCredit: 'NOAA — Coral Kingdom Collection', imageLicense: 'Public domain (NOAA)',
    imageStatus: 'cleared', imageMatchType: 'exact',
    imageNotes: 'Commons file description identifies Entacmaea quadricolor and credits the NOAA Coral Kingdom Collection; marked public domain.',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'heteractis-crispa', commonName: 'Sebae anemone', scientificName: 'Heteractis crispa',
    category: 'Anemones', subcategory: 'Clownfish-hosting anemones', waterTypes: ['Marine'],
    aliases: ['Leathery sea anemone', 'Purple-tip anemone'],
    summary: 'Indo-West Pacific host anemone that anchors to rock, rubble or a deep sand bed and may associate with several clownfish species.',
    caution: 'Difficult to establish and often suffers after poor collection or transport. Needs strong lighting, a mature stable marine aquarium and generous space. Its sting can damage corals and small animals.',
    sourceUrl: 'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2283',
    references: ['Saltcorner — Heteractis crispa species profile', 'LiveAquaria — Sebae Anemone care profile', 'Practical Fishkeeping — Keeping anemones in the reef aquarium'],
    researchNotes: [
      'Identification and range: Heteractis crispa is also called the Leathery Sea Anemone. It occurs across the Indo-West Pacific, from the Red Sea toward the central Pacific.',
      'Adult size: Specialist aquarium references report an oral disc around 30 cm (12 in), with larger individuals possible. Plan for the mature footprint rather than the small size often sold.',
      'Placement and substrate: It may attach in a protected rock or rubble crevice or bury its foot in sand. One specialist reference recommends a sand bed around 10 cm deep when it chooses a buried position.',
      'Lighting and feeding: Provide strong reef lighting and moderate water movement. It is photosynthetic but also takes small marine meaty foods; sources differ on feeding frequency, so use small portions and monitor body condition and water quality.',
      'Compatibility and breeding: It can host several clownfish species, but compatibility depends on the exact clownfish species and is not guaranteed. Keep it away from corals and vulnerable invertebrates because of its sting and possible movement. Species-specific captive breeding details remain incomplete.'
    ],
    reviewedOn: '2026-12-31', batch: 106,
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Heteractis_crispa.jpg/960px-Heteractis_crispa.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Heteractis_crispa.jpg',
    imageCredit: 'DR WALLACE', imageLicense: 'CC BY-SA 2.0',
    imageStatus: 'cleared', imageMatchType: 'exact',
    imageNotes: 'Commons file page identifies Heteractis crispa; credited to DR WALLACE and licensed CC BY-SA 2.0.',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'macrodactyla-doreensis', commonName: 'Long-tentacle anemone', scientificName: 'Macrodactyla doreensis',
    category: 'Anemones', subcategory: 'Clownfish-hosting anemones', waterTypes: ['Marine'],
    aliases: ['Corkscrew anemone', 'Sand anemone', 'Red-base anemone'],
    summary: 'Indo-Pacific host anemone with widely spaced long tentacles; usually settles with its foot buried in sand or rubble.',
    caution: 'Requires a mature marine aquarium and a deep, suitable sand or rubble bed. It can grow to about 50 cm (20 in), move while settling and sting nearby animals. Do not assume it will host every clownfish.',
    sourceUrl: 'https://www.liveaquaria.com/products/long-tentacle-anemone',
    references: ['LiveAquaria — Long Tentacle Anemone care profile', 'Tropical Fish Hobbyist — Anemones and Clownfishes: 3 Symbiotic Pairs', 'Quality Marine — Macrodactyla doreensis species and care notes'],
    researchNotes: [
      'Identification and habitat: Macrodactyla doreensis is also called the Corkscrew or Sand Anemone. It is an Indo-Pacific species with long, spaced tentacles and commonly a red-orange base.',
      'Adult size: Aquarium references report a possible oral-disc diameter near 50 cm (20 in). It needs a broad footprint and a stable place to anchor.',
      'Placement and substrate: Provide a deep bed of fine sand or suitable rubble, commonly around 10 cm or more, so the foot can bury securely. Some individuals may attach to a protected rock crevice instead.',
      'Lighting and flow: Care sources recommend moderate to high lighting and medium or moderate water movement. It needs a mature, stable marine system.',
      'Feeding and compatibility: It uses photosynthetic symbionts and accepts small marine meaty foods. It naturally hosts particular clownfish, including Clarkii and Pink Skunk clownfish; other aquarium pairings are variable and should not be assumed.'
    ],
    reviewedOn: '2026-12-31', batch: 106,
    imageStatus: 'no_match_found', imageMatchType: 'exact',
    imageNotes: 'No exact reusable image for Macrodactyla doreensis was confirmed in this image pass. Keep the photo slot open for a species-matched image rather than substitute another anemone.',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'heteractis-magnifica', commonName: 'Magnificent sea anemone', scientificName: 'Heteractis magnifica',
    category: 'Anemones', subcategory: 'Clownfish-hosting anemones', waterTypes: ['Marine'],
    aliases: ['Ritteri anemone', 'Magnificent anemone', 'Purple-base anemone'],
    summary: 'Large Indo-West Pacific host anemone from shallow reefs and lagoons, where it anchors to exposed rock in strong water movement.',
    caution: 'Expert-only. It needs intense lighting, strong flow and very stable marine conditions, and can grow extremely large. It is not a suitable first anemone or a casual addition to a mixed reef.',
    sourceUrl: 'https://www.liveaquaria.com/products/ritteri-anemone-expert-only',
    references: ['LiveAquaria — Ritteri / Magnificent Anemone care profile', 'Saltcorner — Heteractis magnifica species profile', 'OATA — Tropical Marine Invertebrates: How to care for anemones'],
    researchNotes: [
      'Identification and range: Heteractis magnifica is also known as the Ritteri Anemone. It occurs across the Indo-West Pacific, including the Red Sea and Pacific island reefs.',
      'Adult size: Saltcorner records a possible diameter around 90 cm (36 in) in the wild. Aquarium specimens may remain smaller, but a very large adult footprint must be planned for.',
      'Placement and lighting: It usually attaches its foot to exposed rock in open water, often high on the reef. It needs intense lighting and strong water movement; weak light or poor flow can lead to persistent expansion, movement or decline.',
      'Feeding: It is photosynthetic and also captures animal prey. Offer suitable marine meaty foods in controlled portions; avoid using heavy feeding as a substitute for adequate light.',
      'Compatibility: It naturally hosts many clownfish species but has a powerful sting and can injure nearby corals and animals. LiveAquaria classifies it as expert-only; it is not recommended for a new marine keeper.'
    ],
    reviewedOn: '2026-12-31', batch: 106,
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Heteractis_magnifica%2C_Amphiprion_nigripes.jpg/960px-Heteractis_magnifica%2C_Amphiprion_nigripes.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Heteractis_magnifica,_Amphiprion_nigripes.jpg',
    imageCredit: 'Neville Wootton', imageLicense: 'CC BY 2.0',
    imageStatus: 'cleared', imageMatchType: 'exact',
    imageNotes: 'Commons file page identifies Heteractis magnifica with Amphiprion nigripes; credited to Neville Wootton and licensed CC BY 2.0.',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'stichodactyla-haddoni', commonName: 'Saddle carpet anemone', scientificName: 'Stichodactyla haddoni',
    category: 'Anemones', subcategory: 'Clownfish-hosting anemones', waterTypes: ['Marine'],
    aliases: ['Haddon’s carpet anemone', 'Haddon’s sea anemone'],
    summary: 'Large Indo-Pacific carpet anemone associated with sandy reef habitats and several clownfish species.',
    caution: 'Large and strongly stinging; it can capture fish, crabs and other invertebrates. Needs a suitable sand bed and substantial clear space. Do not assume a clownfish or small tankmate is safe simply because the anemone is a host species.',
    sourceUrl: 'https://aquarium.org/animals/carpet-anemone/',
    references: ['Oregon Coast Aquarium — Carpet Anemone species profile', 'Tropical Fish Hobbyist — Carpet Anemone Care', 'National University of Singapore — Prey capture by Stichodactyla haddoni'],
    researchNotes: [
      'Identification and habitat: Stichodactyla haddoni is commonly called Haddon’s Carpet Anemone. It lives mainly on soft sand in Indo-Pacific reef habitats, with its column buried and oral disc spread over the substrate.',
      'Adult size: Oregon Coast Aquarium reports a usual diameter around 50 cm, with some individuals reaching about 95 cm. This is a large animal and needs a dedicated footprint.',
      'Placement: Provide a broad, stable sand area so the column and foot can bury. Do not force the foot onto rock if the animal is adapted to a sandy position.',
      'Feeding and predation: It gains energy from symbiotic algae and captures small invertebrates and juvenile fish. A published observation records it consuming a hermit crab; treat small fish and invertebrates as potential prey.',
      'Compatibility and breeding: It associates with some clownfish, including Saddleback and Clarkii clownfish, but its sting and predatory feeding still pose a risk to tankmates. Oregon Coast Aquarium records broadcast spawning.'
    ],
    reviewedOn: '2026-12-31', batch: 106,
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Stichodactyla_haddoni_01_by_Line1.JPG/960px-Stichodactyla_haddoni_01_by_Line1.JPG',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Stichodactyla_haddoni_01_by_Line1.JPG',
    imageCredit: 'Liné1', imageLicense: 'CC BY-SA 3.0',
    imageStatus: 'cleared', imageMatchType: 'exact',
    imageNotes: 'Commons file page identifies Stichodactyla haddoni in the Aquarium de La Rochelle; credited to Liné1 and licensed CC BY-SA 3.0.',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'stichodactyla-gigantea', commonName: 'Giant carpet anemone', scientificName: 'Stichodactyla gigantea',
    category: 'Anemones', subcategory: 'Clownfish-hosting anemones', waterTypes: ['Marine'],
    aliases: ['Gigantea carpet anemone'],
    summary: 'Very large Indo-Pacific carpet anemone associated with shallow reef habitats and some clownfish species.',
    caution: 'Demanding and unsuitable for small or immature aquariums. Practical Fishkeeping gives a minimum of about 500 L and a deep sand bed; it can capture fish and invertebrates, including clownfish, so plan the tank around the anemone rather than assuming it is harmless to its hosts.',
    sourceUrl: 'https://www.practicalfishkeeping.co.uk/features/keeping-anemones-in-the-reef-aquarium/',
    references: ['Practical Fishkeeping — Keeping anemones in the reef aquarium', 'Tropical Fish Hobbyist — Carpet Anemone Care', 'Wikimedia Commons — Stichodactyla gigantea, Koh Phangan'],
    researchNotes: [
      'Identification and habitat: Stichodactyla gigantea is one of the carpet anemones. It has a broad oral disc covered in short tentacles and is found on Indo-Pacific reefs.',
      'Adult size and aquarium footprint: It can grow beyond 1 m in diameter. Practical Fishkeeping recommends a minimum aquarium volume around 500 L and a sand bed at least 10 cm deep for a suitable burrowing position.',
      'Lighting and flow: It requires strong reef lighting and suitable, well-distributed water movement. It should only be considered for a mature, stable marine system.',
      'Feeding and predation: It is photosynthetic but also captures animal prey. It can consume a wide range of fish and invertebrates; even clownfish are not automatically safe.',
      'Compatibility: It can host some clownfish and other symbionts, but the tank must be designed around its size and predatory risk. Keep it away from vulnerable fish and invertebrates.'
    ],
    reviewedOn: '2026-12-31', batch: 106,
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Stichodactyla_gigantea%2C_Koh_Phangan.jpg/960px-Stichodactyla_gigantea%2C_Koh_Phangan.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Stichodactyla_gigantea,_Koh_Phangan.jpg',
    imageCredit: 'Chalokum Diving', imageLicense: 'CC BY 3.0',
    imageStatus: 'cleared', imageMatchType: 'exact',
    imageNotes: 'Commons file page identifies Stichodactyla gigantea at Koh Phangan; credited to Chalokum Diving and licensed CC BY 3.0.',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'phymanthus-crucifer', commonName: 'Rock flower anemone', scientificName: 'Phymanthus crucifer',
    category: 'Anemones', subcategory: 'Other sea anemones', waterTypes: ['Marine'],
    aliases: ['Rock anemone', 'Beaded anemone', 'Red beaded anemone', 'Speckled anemone'],
    summary: 'Caribbean sea anemone with a patterned oral disc and beaded tentacles; generally does not form a natural clownfish-host relationship.',
    caution: 'Hardier than many host anemones, but it still needs a stable marine aquarium and space from neighbouring corals. It can sting and may move before settling. Do not buy it expecting it to host clownfish.',
    sourceUrl: 'https://reefbuilders.com/2020/03/04/the-flower-anemone-a-hardy-caribbean-beauty/',
    references: ['Reef Builders — The Flower Anemone: A Hardy Caribbean Beauty', 'Saltcorner — Phymanthus crucifer species profile', 'University of the West Indies — Phymanthus crucifer ecology guide'],
    researchNotes: [
      'Identification and range: Phymanthus crucifer is also called the Rock Flower, Beaded or Red Beaded Anemone. It is native to the western Atlantic, Gulf of Mexico and Caribbean.',
      'Placement: It often buries its foot in sand or attaches to a rock at the sand boundary. It usually moves less than large host anemones once settled, but movement is still possible.',
      'Lighting and flow: It tolerates a wider range of light than many host anemones; moderate lighting and gentle-to-moderate flow are a practical starting point. Maintain stable marine water rather than treating it as a low-maintenance ornament.',
      'Feeding: It is photosynthetic and carnivorous. Offer small marine meaty foods such as mysis or chopped seafood once or twice a week, and remove uneaten food.',
      'Compatibility and breeding: It is not a natural clownfish host, although occasional aquarium pairings are reported. It can sting neighbouring corals. Saltcorner records spawning in aquaria, but a reliable home-breeding protocol is not established.'
    ],
    reviewedOn: '2026-12-31', batch: 106,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rock_Flower_Anemone.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Rock_Flower_Anemone.jpg',
    imageCredit: 'RevolverOcelot', imageLicense: 'CC BY-SA 3.0',
    imageStatus: 'cleared', imageMatchType: 'exact',
    imageNotes: 'Commons file page identifies a Rock Flower Anemone (Phymanthus crucifer) photographed in an aquarium; the photographer permits reuse and the file is CC BY-SA 3.0.',
    status: 'Research candidate — not verified for stocking advice'
  }
];

export const CATALOGUE_RESEARCH_CANDIDATES: CatalogueResearchCandidate[] = CATALOGUE_RESEARCH_CANDIDATES_BASE.map<CatalogueResearchCandidate>(candidate => ({
  ...candidate,
  ...(CATALOGUE_DETAILED_PROFILES[candidate.id] || {}),
  ...(!candidate.imageUrl ? ((researchImageCandidates as Record<string, Partial<CatalogueResearchCandidate>>)[candidate.id] || {}) : {}),
  ...(ORIGINAL_RESEARCH_BY_SPECIES.get(normaliseScientificName(candidate.scientificName))
    ? { originalResearch: ORIGINAL_RESEARCH_BY_SPECIES.get(normaliseScientificName(candidate.scientificName)) }
    : {}),
  ...(MARINE_CRUSTACEAN_RESEARCH_NOTES[candidate.id] || {}),
  ...(FRESHWATER_CRUSTACEAN_RESEARCH_NOTES[candidate.id] || {}),
})).map(candidate => candidate.category === 'Fish' ? ({
  id: candidate.id,
  commonName: candidate.commonName,
  scientificName: candidate.scientificName,
  category: candidate.category,
  subcategory: candidate.subcategory,
  waterTypes: candidate.waterTypes,
  summary: '',
  caution: [
    candidate.caution && /(EASTERN CAPE|NORTHERN CAPE|WESTERN CAPE|NEMBA)/i.test(candidate.caution) ? candidate.caution : '',
    /GAUTENG/i.test(candidate.caution || '')
      ? ''
      : 'GAUTENG — Sections 79–81 of Ordinance 12 of 1983 do not create a general permit requirement to keep a lawfully sourced aquarium fish at home. Section 83 requires reasonable cause to believe a fish was caught lawfully; keep source proof. Import into Gauteng requires a permit, selling live freshwater fish requires the seller to hold a permit, and releasing live fish into waters requires a permit except return to the same waters where caught.',
    candidate.scientificName === 'Cyprinus carpio' || /NORTHERN CAPE/i.test(candidate.caution || '')
      ? ''
      : 'NORTHERN CAPE — LIVE FISH POSSESSION PERMIT REQUIRED: Section 43(1) of the Northern Cape Nature Conservation Act 9 of 2009 requires a permit to possess, import, export or transport this live fish or spawn because it is not listed in Schedule 6. Section 41 separately requires a permit to release live fish into an aquatic system.',
    candidate.scientificName === 'Tilapia sparrmanii'
      ? 'NORTHERN CAPE — SECTION 44: a permit is also required to buy or sell live Banded Tilapia.'
      : '',
  ].filter(Boolean).join(' '),
  sourceUrl: '',
  aliases: candidate.aliases,
  imageUrl: candidate.imageUrl,
  imageSourceUrl: candidate.imageSourceUrl,
  imageCredit: candidate.imageCredit,
  imageLicense: candidate.imageLicense,
  imageStatus: candidate.imageStatus,
  imageIdentityStatus: candidate.imageIdentityStatus,
  imageIdentityConfirmedAt: candidate.imageIdentityConfirmedAt,
  imageReviewedAt: candidate.imageReviewedAt,
  imageNotes: candidate.imageNotes,
  profile: candidate.profile,
  status: candidate.status,
  batch: candidate.batch,
  waterTypeReviewBatch: candidate.waterTypeReviewBatch,
}) : candidate).concat(
  ...CORYDORAS_RESEARCH_ADDITIONS.map(candidate => ({ ...candidate, summary: '', caution: '', sourceUrl: '' })),
  {
    id: 'za-marine-trochus-maculatus',
    commonName: 'Maculated Top Shell',
    scientificName: 'Trochus maculatus',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Maculated top', 'Mottled topsnail', 'Red-spotted topshell', 'Tectus maculatus', 'Trochus verrucosus', 'Trochus smaragdus', 'Polydonta gibberula', 'Trochus grandinatus'],
    summary: 'An Indo-West Pacific rocky-shore and reef-associated top shell. Aquarium references describe it as a grazing snail that feeds on algal films and other algae on rock and glass.',
    caution: 'Research-only candidate; not verified for stocking advice or ordinary home keeping. SeaLifeBase reports a maximum shell height around 7 cm and common length around 5 cm. Provide a mature marine aquarium with sufficient natural algae and biofilm; supplement with suitable herbivore food if grazing is insufficient. It may be unable to right itself easily after being overturned during introduction, so check and assist if needed. Do not treat retailer tank-size figures or reef-safe labels as universal guarantees. MLRA Regulation 55(1) permit hold remains; home keeping/possession is NOT CHECKED YET pending written DFFE clarification.',
    sourceUrl: 'https://www.gbif.org/taxon/5987T',
    batch: 75,
    references: [
      'https://www.gbif.org/taxon/5987T',
      'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Trochus+maculatus',
      'https://www.sealifebase.org/summary/Trochus-maculatus.html',
      'https://www.liveaquaria.com/products/maculated-top-shell-snail',
      'https://www.reefcleaners.org/red-sea-trochus',
      'https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/10/2022/07/NIS-2022-0084.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf',
      'https://cites.org/eng/app/appendices.php'
    ],
    researchNotes: [
      'GBIF recognises Trochus maculatus Linnaeus, 1758 as an accepted species. Recorded synonym combinations include Tectus maculatus, Trochus verrucosus, Trochus smaragdus, Polydonta gibberula and Trochus grandinatus. The accepted name and these aliases were checked against the current research-candidate source and canonical aquarium catalogue before insertion; no exact-name or alias collision was found.',
      'SeaLifeBase reports a tropical Indo-West Pacific distribution from East Africa to Melanesia, with a depth range of 0–10 m, rocky-shore and reef-associated habitat, maximum shell height around 7 cm and common length around 5 cm.',
      'LiveAquaria describes herbivorous grazing on green, brown and red algae and diatoms and recommends supplemental herbivore foods. Reef Cleaners notes that the Red Sea/East African form can have difficulty righting itself after introduction. These are husbandry sources, not controlled feeding trials.',
      'A Singapore ex-situ spawning record documents an individual releasing sperm in filtered seawater at approximately 31 psu and 29°C. SeaLifeBase describes trochid reproduction as generally gonochoric with broadcast spawning and planktonic larval stages. Do not promise routine captive breeding.',
      'No fixed minimum aquarium volume or feeding frequency is assigned because available numerical recommendations are trade guidance rather than a species-specific standard.',
      'Pre-add legal screen: no exact accepted-name or synonym match was identified in NEMBA List 10, MLRA Annexure 9, Marine TOPS Notice 476/2017 or the current CITES Appendices valid from 5 March 2026. No Trochidae or Trochus higher-taxon listing applicable to this species was identified. This is a narrow schedule comparison, not blanket legal clearance.',
      'Marine molluscs remain subject to the MLRA Regulation 55(1) permit hold. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retailer-sourced and captive-bred specimens. Collection, import, domestic trade, provincial movement and municipal rules require separate checks.'
    ],
    reviewedOn: '2026-12-30',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-cerithium-egenum',
    commonName: 'Needle Snail',
    scientificName: 'Cerithium egenum',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Needle cerith', 'Cerithium (Cerithium) egenum', 'Cerithium bavayi', 'Cerithium bavayi var. denticulata', 'Cerithium rarimaculatum', 'Cerithium strictum'],
    summary: 'A small Indo-Pacific cerith snail found in intertidal and very shallow rocky pools, including sand pockets around rock and coral. Aquarium references describe grazing on algae and consuming detritus.',
    caution: 'Research-only candidate; not verified for stocking advice or ordinary home keeping. Reported shell size is approximately 12–20 mm in a regional species account; another aquarium database gives up to about 2 cm. Provide a mature marine aquarium with natural algae and biofilm; supplement suitable marine algae-based food if grazing is insufficient. Do not assign a fixed minimum aquarium volume or feeding frequency from the limited sources. Acclimate gradually and avoid copper-based medication, as general marine-mollusc precautions. MLRA Regulation 55(1) permit hold remains; home keeping/possession is NOT CHECKED YET pending written DFFE clarification.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=180921',
    batch: 76,
    references: [
      'https://www.marinespecies.org/aphia.php?p=taxdetails&id=180921',
      'https://www.sealifebase.org/summary/90145',
      'https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Cerithium&SpeciesName=egenum&print=&sps=',
      'https://www.ciesm.org/atlas/Cerithiumegenum.html',
      'https://en.reeflex.net/tiere/3946_Cerithium_egenum.htm',
      'https://www.conchology.be/?family=CERITHIIDAE&fullspecies=Cerithium+egenum&shellID=6859&t=263',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf',
      'https://cites.org/eng/app/appendices.php'
    ],
    researchNotes: [
      'WoRMS recognises Cerithium egenum A. Gould, 1849 as an accepted name (AphiaID 180921). Recorded synonyms include Cerithium bavayi, C. bavayi var. denticulata, C. rarimaculatum and C. strictum. The current AA catalogue and research-candidate source were checked for the accepted name and recorded synonyms before insertion; no exact-name or alias collision was found.',
      'SeaLifeBase describes the species as benthic and marine, distributed in the Indo-Pacific, with records from intertidal areas under rocks and shallow sandy bottoms near rock and coral. CIESM describes sand pockets in intertidal and very shallow rocky pools and reports a common size of 12–20 mm.',
      'Aquarium references identify it as an algae and detritus feeder. The available aquarium guidance is limited and does not establish a reliable species-specific feeding frequency or minimum tank volume; neither has been invented.',
      'The synonym list and accepted-name status were cross-checked against WoRMS-linked taxonomy sources. Some databases show differing historical synonym combinations; retain only the documented aliases listed here and review any future taxonomic change before merging.',
      'Pre-add legal screen: checked the AA prohibited/excluded register and compared the accepted name and recorded synonyms with the named marine invertebrate controls reviewed for NEMBA List 10, MLRA Regulations Annexure 9, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact accepted-name or recorded-synonym match, or applicable Cerithiidae/Cerithium higher-taxon match, was identified in those schedules. This is a narrow schedule comparison, not blanket legal clearance; the CITES status is Not Evaluated in the aquarium database and must not be described as CITES approval.',
      'Marine invertebrates remain subject to the MLRA Regulation 55(1) permit hold. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retailer-sourced and captive-bred specimens. Collection, import, domestic trade and provincial/municipal movement require separate checks.'
    ],
    reviewedOn: '2026-12-30',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-cerithium-echinatum',
    commonName: 'Spinose Cerith',
    scientificName: 'Cerithium echinatum',
    category: 'Snails and molluscs',
    subcategory: 'Sand and detritus snails',
    waterTypes: ['Marine'],
    aliases: ['Prickly Horn Snail', 'Spiny Cerith', 'Tower Cerith', 'Cerithium mutatum', 'Cerithium rubus', 'Cerithium tuberculiferum', 'Cerithium album', 'Murex serratus', 'Cerithium adansonii'],
    summary: 'A large Indo-Pacific cerith snail recorded from algae-covered rock, reef flats and shallow reef habitats. Aquarium literature describes it as an algae and diatom grazer, but also notes that it is rarely encountered in the home-aquarium trade.',
    caution: 'Research-only candidate; not verified for routine aquarium stocking. SeaLifeBase reports a maximum shell length around 8 cm and a benthic depth range of about 10–30 m. It is described from algae-covered rock and reef flats. Saltcorner notes that it is rarely seen in the aquarium trade and may be collected more often for its shell; its suggested aquarium care is partly extrapolated from another Cerithium species and must not be treated as validated species-specific husbandry. Do not assign a fixed tank size or feeding frequency. MLRA Regulation 55(1) permit hold remains; home keeping/possession is NOT CHECKED YET pending written DFFE clarification.',
    sourceUrl: 'https://www.gbif.org/taxon/SZ6D',
    batch: 77,
    references: [
      'https://www.gbif.org/taxon/SZ6D',
      'https://science.mnhn.fr/taxon/species/cerithium/echinatum',
      'https://www.sealifebase.ca/summary/86847',
      'https://www.sealifebase.org/Nomenclature/SynonymsList.php?GenusName=Cerithium&ID=86847&SpeciesName=echinatum&SynCode=92987',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=3852',
      'https://repository.si.edu/bitstream/handle/10088/5554/SCtZ-0510-Lo_res.pdf?isAllowed=y&sequence=1',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf',
      'https://cites.org/eng/app/appendices.php'
    ],
    researchNotes: [
      'GBIF recognises Cerithium echinatum Lamarck, 1822 as an accepted species and lists synonym combinations including Cerithium mutatum, C. adansonii, C. album, C. rubus, C. tuberculiferum and Murex serratus. SeaLifeBase lists C. mutatum, C. rubus and C. tuberculiferum as synonyms. The current AA canonical catalogue and research-candidate source were checked for the accepted name and aliases before insertion; no exact-name or alias collision was found.',
      'SeaLifeBase reports a benthic marine species in the Indo-Pacific, with a depth range of approximately 10–30 m and maximum shell length around 8 cm. Habitat records include algae-covered rock and coral reef flats. Smithsonian research on the genus supports the taxonomic synonymy of C. mutatum with C. echinatum.',
      'Saltcorner describes the species as an algae and diatom grazer but notes it is rarely seen in the home aquarium trade and is probably more commonly collected for its shell. Its suggested temperature guidance is partly borrowed from Cerithium atratum, so it is not adopted as a validated species-specific range.',
      'No fixed minimum aquarium volume or feeding frequency is assigned. The species should not be presented as a proven beginner clean-up-crew animal or as routinely available to aquarists.',
      'Pre-add legal screen: checked the AA prohibited/excluded register and compared the accepted name and recorded synonyms with NEMBA List 10, MLRA Regulations Annexure 9, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact accepted-name/synonym match or applicable Cerithiidae/Cerithium higher-taxon match was identified in the schedules reviewed. This is a narrow schedule comparison, not blanket legal clearance; SeaLifeBase reports IUCN status Not Evaluated.',
      'Marine molluscs remain subject to the MLRA Regulation 55(1) permit hold. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retailer-sourced and captive-bred specimens. Collection, import, domestic trade, provincial movement and municipal rules require separate checks.'
    ],
    reviewedOn: '2026-12-30',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-nerita-funiculata',
    commonName: 'Funiculate Nerite',
    scientificName: 'Nerita funiculata',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Nerita bernhardi', 'Nerita cerostoma', 'Nerita excavata', 'Nerita genuana', 'Nerita granulata', 'Nerita regalis'],
    summary: 'A small eastern Pacific nerite from shallow rocky intertidal shores. It grazes algae and biofilm on rock and other hard surfaces; aquarium literature reports occasional use in marine reef and fish-only systems.',
    caution: 'Research-only candidate; not independently validated as a routine stocking recommendation. Reported size is around 1.5–2.5 cm. Saltcorner describes it as a shallow-intertidal grazer that can crawl above the waterline and may escape from aquaria; use a secure cover and provide accessible hard surfaces with natural algae. Supplement with suitable dried seaweed or algae-based food if natural grazing is insufficient. It is sensitive to salinity changes and needs gradual acclimation. Saltcorner gives a 20 US gallon minimum and 20–26°C range, but these are single-source aquarium figures and are not adopted as definitive AA requirements. Feeding frequency is not established. MLRA Regulation 55(1) permit hold remains; home keeping/possession is NOT CHECKED YET pending written DFFE clarification.',
    sourceUrl: 'https://www.gbif.org/taxon/7494Q',
    batch: 78,
    references: [
      'https://www.gbif.org/taxon/7494Q',
      'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nerita+funiculata',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2758',
      'https://www.conchology.be/?CODsp=5088000080&Genus=Nerita&species=funiculata&t=2204&variety=',
      'https://datazone.darwinfoundation.org/en/checklist/?species=9703',
      'https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=70173',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf',
      'https://cites.org/eng/app/appendices.php'
    ],
    researchNotes: [
      'GBIF and ITIS recognise Nerita funiculata Menke, 1851 as a valid accepted species. GBIF and WMSDB record Nerita bernhardi, N. cerostoma, N. excavata, N. genuana, N. granulata and N. regalis as synonym names; the Galapagos Species Database independently records N. bernhardi. The current AA catalogue and research-candidate source were checked for the accepted name and these aliases before insertion; no exact-name or alias collision was found.',
      'The species occurs in the eastern Pacific from Baja California and the Gulf of California south to Peru and Ecuador, including the Galapagos. Records describe a shallow intertidal and rocky-shore species, often found attached to or beneath rocks. Reported shell size varies among sources, roughly 1.5–2.5 cm.',
      'Saltcorner describes it as an algae grazer consuming filamentous algae, cyanobacteria, diatoms and film algae, and reports occasional aquarium trade use. It may crawl above the waterline, so a secure cover is prudent. It is sensitive to salinity changes and requires gradual acclimation. Supplementary dried seaweed or algae-based food is suggested if natural algae are insufficient.',
      'Saltcorner reports a 20 US gallon minimum and 20–26°C range, but these are single-source aquarium figures and are not adopted as definitive AA requirements. No feeding frequency is available; do not invent one. Treat the aquarium suitability information as limited rather than a universal guarantee.',
      'Pre-add legal screen: checked the AA prohibited/excluded register and compared the accepted name and recorded synonyms with NEMBA List 10, MLRA Regulations Annexure 9, Marine TOPS Notice 476/2017 and CITES Appendices. No exact accepted-name/synonym match or applicable Neritidae/Nerita higher-taxon match was identified in the schedules reviewed. This is a narrow schedule comparison, not blanket legal clearance; IUCN and CITES status are Not Evaluated in the consulted species records.',
      'Marine molluscs remain subject to the MLRA Regulation 55(1) permit hold. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retailer-sourced and captive-bred specimens. Collection, import, domestic trade, provincial movement and municipal rules require separate checks.'
    ],
    reviewedOn: '2026-12-30',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-nerita-tessellata',
    commonName: 'Checkered Nerite',
    scientificName: 'Nerita tessellata',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Nerita tesselata', 'Nerita angulata', 'Nerita exarata', 'Nerita varia'],
    summary: 'A small western Atlantic marine nerite associated with shallow rocky shores, tidepools and reef habitats. It grazes algae and organic films on hard surfaces.',
    caution: 'Research-only candidate; not verified for routine long-term aquarium keeping. SeaLifeBase reports a maximum size around 2.5 cm and a shallow depth range of 0–3 m. Saltcorner describes occasional aquarium-trade use and algae grazing, but Meerwasser-Lexikon reports that reliable long-term aquarium maintenance has not been documented. These sources conflict on practical suitability, so do not treat this as an approved cleanup snail. It is sensitive to salinity changes; acclimate slowly and provide natural algae-bearing hard surfaces. It may crawl above the waterline, so use a secure cover. No fixed minimum aquarium volume or feeding frequency is assigned. MLRA Regulation 55(1) permit hold remains; home keeping/possession is NOT CHECKED YET pending written DFFE clarification.',
    sourceUrl: 'https://www.gbif.org/taxon/475MG',
    batch: 79,
    references: [
      'https://www.gbif.org/taxon/475MG',
      'https://itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=70168',
      'https://www.sealifebase.org/summary/Nerita-tessellata.html',
      'https://www.sealifebase.org/Ecology/SpeciesEcologySummary.php?GenusName=Nerita&SpeciesName=tessellata&StockCode=26174',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=3856&filter=0',
      'https://meerwasser-lexikon.de/tiere/6059_Nerita_tessellata.htm',
      'https://www.bagniliggia.it/WMSD/PDFFamily/NERITIDAE.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf',
      'https://cites.org/eng/app/appendices.php'
    ],
    researchNotes: [
      'GBIF recognises Nerita tessellata Gmelin, 1791 as an accepted species and lists Nerita angulata, N. exarata and N. varia as synonyms. ITIS independently records the accepted species and common name Checkered Nerite. WMSDB records the spelling Nerita tesselata as a synonym spelling. These are recorded as aliases, not separate species. The current AA canonical catalogue, research-candidate source and legal exclusions register were checked for the accepted name and aliases before insertion; no exact-name or alias collision was found.',
      'SeaLifeBase records the species in the Western Atlantic and Antarctic Atlantic, with a reef-associated shallow depth range of 0–3 m and maximum size around 2.5 cm. Its ecology summary describes supratidal, intertidal and subtidal reef, rocky and sandy habitats. The species is associated with algae and detritus feeding.',
      'Saltcorner describes occasional aquarium-trade use, algae grazing and sensitivity to salinity changes, and notes that it may crawl above the waterline. In contrast, Meerwasser-Lexikon states that reports of successful long-term aquarium keeping are lacking. Because the available aquarium sources disagree, this record remains research-only and is not a stocking recommendation.',
      'No fixed minimum aquarium volume, definitive temperature range or feeding frequency is assigned. Gradual acclimation, a secure cover and naturally algae-bearing hard surfaces are cautious observations, not a guarantee of captive suitability.',
      'Pre-add legal screen: checked the AA prohibited/excluded register and compared the accepted name and recorded synonyms with NEMBA List 10, MLRA Regulations Annexure 9, Marine TOPS Notice 476/2017 and CITES Appendices. No exact name/synonym match or applicable Neritidae/Nerita higher-taxon match was identified in the schedules reviewed. This is a narrow schedule comparison, not blanket legal clearance; consulted species records show IUCN and CITES status Not Evaluated.',
      'Marine molluscs remain subject to the MLRA Regulation 55(1) permit hold. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retailer-sourced and captive-bred specimens. Collection, import, domestic trade, provincial movement and municipal rules require separate checks.'
    ],
    reviewedOn: '2026-12-30',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-engina-mendicaria',
    commonName: 'Bumblebee Snail',
    scientificName: 'Engina mendicaria',
    category: 'Snails and molluscs',
    subcategory: 'Other marine gastropods',
    waterTypes: ['Marine'],
    aliases: ['Columbella mendicaria', 'Pusiostoma mendicaria', 'Voluta mendicaria', 'Striped Engina', 'Bumble bee snail'],
    summary: 'A small Indo-West Pacific predatory marine snail found on shallow rocky shores and reef-associated hard bottoms.',
    caution: 'Specialist/predatory research candidate, not a general cleanup snail. Species-specific diet studies are limited. Aquarium references describe it as a carnivorous scavenger and warn it may prey on small snails, clams, tube worms, feather dusters and some corals when other food is scarce. Do not label reef-safe or recommend it for mixed-invertebrate aquaria. It is nocturnal and sensitive to salinity changes. No fixed minimum aquarium volume, definitive temperature range or feeding frequency is assigned. MLRA Regulation 55(1) permit hold remains; home keeping/possession is NOT CHECKED YET pending written DFFE clarification.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=212164&p=taxdetails',
    batch: 80,
    references: [
      'https://www.marinespecies.org/aphia.php?id=212164&p=taxdetails',
      'https://www.gbif.org/taxon/39T6B',
      'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=128475',
      'https://www.sealifebase.ca/summary/Engina-mendicaria.html',
      'https://www.sealifebase.ca/Ecology/SpeciesEcologySummary.php?GenusName=Engina&SpeciesName=mendicaria&StockCode=59567',
      'https://www.conchology.be/?family=PISANIIDAE&fullspecies=Engina+mendicaria&shellID=3210&t=263',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2795&filter=0',
      'https://www.reefcleaners.org/bumble-bee-snails',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf',
      'https://cites.org/eng/app/appendices.php'
    ],
    researchNotes: [
      'WoRMS accepts Engina mendicaria (Linnaeus, 1758), AphiaID 212164. It records Columbella mendicaria and Pusiostoma mendicaria as superseded combinations and Voluta mendicaria as the original name/synonym. GBIF and NCBI independently recognise the species. These names are searchable aliases, not separate catalogue entries.',
      'WoRMS places the species in Pisaniidae. Some older or secondary sources retain it in Buccinidae; SeaLifeBase uses that older family placement. This classification difference is recorded rather than silently harmonised.',
      'SeaLifeBase gives a tropical benthic species at approximately 2–4 m. Hardy’s Internet Guide records a 10–20 mm shell size and Indo-West Pacific locality. BallingMania reports the wider range includes East Africa, Mozambique, Tanzania, Mauritius and the western Indian Ocean. The species is associated with rocky shores and hard bottoms.',
      'A species-specific diet study was not located. SeaLifeBase only notes that most snails formerly grouped in Buccinidae are carnivores and scavengers; this is not proof of the exact diet of this species. Aquarium references describe it as a carnivorous scavenger and warn of predation on small snails, clams, worms, feather dusters and some corals, especially when meaty food is scarce. Treat these as aquarium-source risk reports, not a quantified natural diet.',
      'Aquarium sources conflict on reef suitability. Saltcorner describes occasional aquarium-trade use and warns of predation on ornamental invertebrates; Quality Marine explicitly says it is not reef safe. It must not be presented as a general algae grazer, cleanup snail or reef-safe animal.',
      'No fixed minimum aquarium volume, temperature range, or feeding frequency is assigned because the sources do not provide a sufficiently consistent species-specific basis. No image is assigned in this batch.',
      'Pre-add legal screen: the AA exclusion register and candidate source were searched for the accepted name, aliases, common names and family terms; no collision or prohibited entry was identified. The accepted name and aliases were compared with NEMBA 2020 List 10, MLRA Regulations Annexure 9, Marine TOPS Notice 476/2017 and CITES Appendices. No exact name/synonym match or applicable Pisaniidae/Buccinoidea higher-taxon match was identified in the schedules reviewed. This is a narrow schedule comparison, not blanket legal clearance.',
      'Marine molluscs remain subject to the MLRA Regulation 55(1) permit hold. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification. Collection, import, domestic trade, provincial movement, municipal requirements and lawful sourcing remain separate checks.'
    ],
    reviewedOn: '2026-12-30',
    status: 'Research candidate — not verified for stocking advice'
  },
    {
      "id": "za-marine-tectus-pyramis",
      "commonName": "Pyramid Top Snail",
      "scientificName": "Tectus pyramis",
      "category": "Snails and molluscs",
      "subcategory": "Grazing snails",
      "waterTypes": [
        "Marine"
      ],
      "aliases": [
        "Pyramid top shell",
        "Pyramid topsnail",
        "Pyramid trochus",
        "Green top shell",
        "Pyramis viridis",
        "Tectus tabidus",
        "Trochus acutus",
        "Trochus caerulescens",
        "Trochus obeliscus",
        "Trochus pyramis",
        "Trochus tabidus"
      ],
      "summary": "A large Indo-Pacific marine top-shell associated with shallow rocky shores and coral reefs. It grazes algae and organic deposits; adult shell size is reported at about 8–15 cm.",
      "caution": "Research-only candidate, not a stocking approval. Plan for a large adult snail: species sources report about 8–15 cm. One specialist aquarium database suggests around 100 L and 23–28°C, but this is a single-source guide rather than a universal minimum. It grazes algae and deposits; no reliable species-specific feeding frequency or stocking ratio was established. Keep only where mature natural grazing is available and supplement algae if needed. Do not promise reef safety for every tankmate or treat it as a guaranteed algae-control solution. South African marine invertebrate home keeping remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1).",
      "sourceUrl": "https://www.marinespecies.org/aphia.php?id=216328&p=taxdetails",
      "batch": 89,
      "references": [
        "https://www.marinespecies.org/aphia.php?id=216328&p=taxdetails",
        "https://www.sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Tectus&SpeciesName=pyramis&print=&sps=",
        "https://www.reeflex.net/tiere/3054_Tectus_pyramis.htm",
        "https://www.marubis.de/wissen/tectus/",
        "https://lifg.australian.museum/Group.html?groupId=VhkQacF1&hierarchyId=",
        "https://commons.wikimedia.org/wiki/File:Naturalis_Biodiversity_Center_-_RMNH.MOL.142931_-_Tectus_pyramis_(Von_Born,_1778)_-_Turbinidae_-_Mollusc_shell.jpeg",
        "https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf",
        "https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf",
        "https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf",
        "https://cites.org/eng/app/appendices.php",
        "https://www.dffe.gov.za/fim_rightspermit_importsexports"
      ],
      "researchNotes": [
        "WoRMS accepts Tectus pyramis (Born, 1778), AphiaID 216328, as a living marine species. WoRMS records Pyramis viridis, Tectus tabidus, Trochus acutus, Trochus caerulescens, Trochus obeliscus, Trochus pyramis and Trochus tabidus as synonymised names or former combinations. Tectus noduliferus is not added as an alias because its treatment is inconsistent across secondary sources. Do not merge this species with Tectus fenestratus or Rochia nilotica.",
        "The species occurs across the Indo-West Pacific in shallow coastal waters, rocky shores and coral-reef habitats, from the intertidal to shallow subtidal zones. Reeflex reports 0–10 m; other natural-history records extend the habitat description to about 15 m.",
        "Adult size varies by source. The Lizard Island Field Guide reports up to about 8 cm shell height; SeaLifeBase and Reeflex report up to about 15 cm. Use the larger reported size for planning and do not describe it as a small snail.",
        "Species-specific aquarium guidance from Reeflex/Meerwasser-Lexikon reports algae and deposit feeding, 23–28°C, an approximate 100 L aquarium and easy difficulty. These are specialist database recommendations, not independently validated minimums. Marubis describes Tectus at genus level as an algae and detritus grazer; do not transfer its genus-level group or breeding claims to this species as proven species-level facts.",
        "No dependable species-specific feeding frequency, stocking ratio, captive lifespan or successful captive-breeding record was established in this review. Provide mature algae-bearing hard surfaces; supplemental algae foods may be needed if natural grazing is insufficient, but no fixed schedule is assigned.",
        "Pre-add duplicate check: the accepted name, recorded WoRMS synonyms and common-name aliases were checked against the current canonical catalogue and research-candidate source. No exact name or alias collision was found. Trochus maculatus and Tectus fenestratus are distinct taxa and were not merged.",
        "Pre-add prohibited-list screen: the AA legal-exclusion register was checked. NEMBA 2020 List 10 was checked by accepted name, recorded synonyms and Tegulidae/Gastropoda higher taxa; no match was identified. MLRA Regulations Annexure 9 was checked; its listed prohibited aquarium groups do not include Tegulidae or Gastropoda. Marine TOPS Notice 476/2017 was checked by accepted name, synonyms and applicable higher taxa; no match was identified. No exact Tectus pyramis or Tegulidae listing was identified in the CITES Appendices checked. SeaLifeBase reports CITES status Not Evaluated; do not describe the species as CITES-cleared. This is a narrow schedule comparison, not blanket legal clearance.",
        "The Marine Living Resources Act Regulation 55(1) permit question remains unresolved for marine invertebrates. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retail-sourced and captive-bred aquarium specimens. DFFE marine ornamental import authorisation, source-country export documents, provincial movement/import rules, municipal requirements and lawful sourcing remain separate checks. Never release aquarium livestock into natural waters.",
        "Image candidate: exact-species Naturalis museum shell specimen RMNH.MOL.142931 on Wikimedia Commons, CC0 1.0. It is a preserved shell, not a live-animal photograph; image is marked needs_review until a suitable live specimen image is available. Commons metadata uses the family Turbinidae, while current WoRMS places Tectus pyramis in Tegulidae; preserve that taxonomy distinction."
      ],
      "reviewedOn": "2026-12-30",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/8/85/Naturalis_Biodiversity_Center_-_RMNH.MOL.142931_-_Tectus_pyramis_%28Von_Born%2C_1778%29_-_Turbinidae_-_Mollusc_shell.jpeg",
      "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Naturalis_Biodiversity_Center_-_RMNH.MOL.142931_-_Tectus_pyramis_(Von_Born,_1778)_-_Turbinidae_-_Mollusc_shell.jpeg",
      "imageCredit": "Naturalis Biodiversity Center (Wikimedia Commons uploader: Hansmuller)",
      "imageLicense": "CC0 1.0",
      "imageStatus": "needs_review",
      "imageMatchType": "exact",
      "imageNotes": "Exact-species preserved shell specimen with its Naturalis museum label, collection RMNH.MOL.142931; the label uses Trochus obeliscus, a recorded synonym of Tectus pyramis. This is not a live-animal photograph. The source metadata uses Turbinidae/Trochidae; current WoRMS classification places the species in Tegulidae. Retained as a provisional identification image pending a suitable live-specimen image.",
      "status": "Research candidate — not verified for stocking advice"
    },
    {
      id: 'za-marine-turbo-petholatus',
      commonName: 'Tapestry Turban Snail',
      scientificName: 'Turbo petholatus',
      category: 'Snails and molluscs',
      subcategory: 'Grazing snails',
      waterTypes: ['Marine'],
      aliases: [
        'Tapestry Turban',
        "Cat's-eye Shell",
        'Lunatica porphyria',
        'Turbo aruginosa',
        'Turbo cingulata',
        'Turbo dinegrata',
        'Turbo euthymi',
        'Turbo humerosa',
        'Turbo obscura',
        'Turbo porphyrites'
      ],
      summary: 'A tropical Indo-Pacific turban snail that grazes algae on rock and glass. Adults are commonly reported around 6–8.5 cm, with some aquarium sources reporting up to about 9 cm.',
      caution: 'Research-only candidate, not stocking approval. It needs a mature, stable marine aquarium with enough natural algae; if grazing is insufficient, offer suitable marine macroalgae or seaweed. It is reported to be less tolerant of sudden water changes than some other Turbo snails and may shift loose rock or coral pieces. Do not assign a universal minimum tank size, feeding schedule, stocking ratio or blanket reef-safe label. South African marine invertebrate home keeping remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1).',
      sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=216382',
      batch: 90,
      references: [
        'https://www.marinespecies.org/aphia.php?p=taxdetails&id=216382',
        'https://eng.reeflex.net/tiere/6079_Turbo_petholatus.htm',
        'https://www.reefcleaners.org/tank-cleaners/tapestry-turbo',
        'https://www.sealifebase.ca/summary/Turbo-petholatus.html',
        'https://www.vliz.be/imisdocs/publications/391449.pdf#page=428',
        'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf',
        'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
        'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf',
        'https://cites.org/eng/app/appendices.php',
        'https://www.dffe.gov.za/fim_rightspermit_importsexports'
      ],
      researchNotes: [
        'WoRMS recognises Turbo petholatus Linnaeus, 1758 as an accepted marine species (AphiaID 216382). WoRMS search results show the accepted name and the infraspecific name Turbo petholatus thanus separately; the latter is not merged as a synonym. The Reeflex species page lists Lunatica porphyria, Turbo aruginosa, Turbo cingulata, Turbo dinegrata, Turbo euthymi, Turbo humerosa, Turbo obscura and Turbo porphyrites (a noted misspelling) as synonymised names. Turbo petholatus var. humerosus is represented by WoRMS as accepted Turbo petholatus. These aliases were checked against the active catalogue source; no accepted-name or alias collision was found.',
        'Natural-history sources place the species in the tropical Indo-Pacific on hard bottoms and reef-associated habitat. SeaLifeBase reports a benthic marine species to 40 m; Reeflex gives a wider depth range and records Mozambique, Mauritius, Madagascar and the Indian Ocean among its occurrence areas.',
        'Adult size sources cluster around 6–8.5 cm shell height: SeaLifeBase reports a maximum of 8.5 cm and a common size around 6 cm; Reeflex reports 6–8.5 cm; Reef Cleaners gives a maximum around 90 mm. Use about 6–9 cm as a practical planning range, not a guaranteed individual size.',
        'Diet evidence supports algal grazing. SeaLifeBase records grazing on aquatic plants; Reeflex describes it as an algivore; Reef Cleaners reports consumption of hair algae, film algae and some complex/turf algae on rock and glass. If natural algae is insufficient, Reef Cleaners recommends edible filamentous macroalgae or seaweed sheets. No species-specific feeding frequency or portion amount was established.',
        'Aquarium suitability evidence is mixed in strength. Reeflex lists it as easy and suggests 112 L, but Reef Cleaners cautions that it is less hardy than other Turbo snails, more sensitive to tank swings and best kept in mature, stable systems. Because the minimum-volume guidance is not independently supported and the second source gives no number, no fixed minimum tank size is assigned.',
        'Its size and movement can dislodge unsecured rockwork or coral pieces. Its natural reef association and algae diet do not prove it is harmless to every coral or tankmate; do not label it universally reef safe.',
        'Pre-add duplicate screen: the accepted name, common names and recorded synonyms were searched in the current canonical research source. No accepted-name, alias or ID collision was found. Turbo petholatus thanus was not merged as a synonym; Turbo petholatus var. humerosus is treated as a synonym by WoRMS.',
        'Pre-add prohibited-list screen: the AA legal-exclusion register was checked; no exact name or alias match was found. NEMBA 2020 List 10 was checked by accepted name, recorded aliases and relevant Turbinidae/Gastropoda higher taxa; no match was identified. MLRA Regulations Annexure 9 and Marine TOPS Notice 476/2017 were checked by name and relevant higher taxa; no applicable listing was identified. Reeflex reports CITES status as Not Evaluated; do not describe this species as CITES-cleared. The reviewed CITES appendix material did not identify a Turbo petholatus listing. This is a narrow schedule comparison, not blanket legal clearance.',
        'The Marine Living Resources Act Regulation 55(1) permit question remains unresolved for marine invertebrates. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retail-sourced and captive-bred aquarium specimens. DFFE marine ornamental import authorisation, source-country export documents, provincial movement/import rules, municipal requirements and lawful sourcing remain separate checks. Never collect it from the sea or release aquarium livestock into natural waters.'
      ],
      reviewedOn: '2026-12-31',
      status: 'Research candidate — not verified for stocking advice'
    },
    {
      id: 'za-marine-euplica-scripta',
      commonName: 'Dotted Dove Shell',
      scientificName: 'Euplica scripta',
      category: 'Snails and molluscs',
      subcategory: 'Small scavenging snails',
      waterTypes: ['Marine'],
      aliases: [
        'Euplica versicolor',
        'Columbella versicolor',
        'Pyrene versicolor',
        'Dotted Dove Snail',
        'Lettered Dove Shell',
        'Dove Snail'
      ],
      summary: 'A very small Indo-Pacific dove snail reported in the marine aquarium trade. Aquarium references describe it as a nocturnal scavenger of detritus and biofilm rather than a dependable algae-control animal.',
      caution: 'Research-only candidate, not a stocking approval. Its small size and scavenging behaviour do not make it a substitute for suitable feeding or aquarium maintenance. Do not buy it as a guaranteed algae eater or assume it will consume every type of leftover food. Keep only in a mature, stable marine aquarium with suitable natural food and refuges; protect it from fish and invertebrates that eat small snails. Species-specific long-term care, lifespan, breeding success, feeding frequency and minimum aquarium size are not established. South African marine invertebrate home keeping remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1).',
      sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=511780',
      batch: 91,
      references: [
        'https://www.marinespecies.org/aphia.php?p=taxdetails&id=511780',
        'https://www.cmar.csiro.au/data/caab/taxon_report.cfm?caab_code=24203051',
        'https://reeflings.com/species/euplica-scripta',
        'https://www.aquaportail.com/especies/ficha/invertebrado/1243/euplica-versicolor',
        'https://www.godac.jamstec.go.jp/bismal/e/view/9016820',
        'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf',
        'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
        'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf',
        'https://cites.org/eng/app/appendices.php'
      ],
      researchNotes: [
        'Current WoRMS search results recognise Euplica scripta (Lamarck, 1822) and list Euplica versicolor (G. B. Sowerby I, 1832) as a synonym. CSIRO CAAB independently records Euplica scripta as accepted and lists Euplica versicolor, Columbella versicolor and Pyrene versicolor among its synonyms. An older BISMAL record reverses the relationship, showing the nomenclatural history is not uniform across databases. For AA, use the current WoRMS accepted name and retain the former trade name as a searchable alias.',
        'Reeflings describes the Dotted Dove Shell as a small marine gastropod in family Columbellidae and gives an estimated average size of 1.5 cm. AquaPortail reports 1–2 cm. Use approximately 1–2 cm as a provisional size range; no verified maximum adult size was established.',
        'Aquarium sources describe this species as a detritus/biofilm scavenger and report that it may consume leftover food particles. AquaPortail explicitly cautions that its small size means it should not be expected to make a meaningful contribution to algae control. Do not market it as a dedicated algae-eating cleaner.',
        'Reeflings reports a mature, stable marine aquarium, hiding/foraging areas in live rock or substrate, and vulnerability to aggressive tankmates that prey on small invertebrates. Its specific minimum-volume and water-parameter figures are single-source husbandry claims and are not adopted as AA requirements.',
        'No dependable species-specific evidence was found for lifespan, routine captive breeding, precise feeding frequency, feeding portions, or a minimum aquarium footprint. The reported larval development is planktonic; do not present casual home breeding as established.',
        'Duplicate screen completed before insertion: accepted name Euplica scripta, aliases Euplica versicolor, Columbella versicolor, Pyrene versicolor, Dotted Dove Shell, Dotted Dove Snail, Lettered Dove Shell and Dove Snail were searched in the active catalogue research source. No accepted-name, alias or ID collision was found.',
        'Pre-add prohibited-list screen: the AA legal-exclusion register, NEMBA 2020 List 10 and the 2016 prohibited marine invertebrate List 11 were checked by accepted name, recorded synonyms and relevant family/order/class names. No exact listing or applicable higher-taxon match was identified. MLRA Regulations Annexure 9 and Marine TOPS Notice 476/2017 were checked by accepted name, aliases and Columbellidae/Gastropoda; no relevant listing was identified. CITES appendices were checked by species name and relevant taxon; no listing was identified in the reviewed appendix material. This is a narrow schedule comparison, not blanket legal clearance.',
        'The Marine Living Resources Act Regulation 55(1) permit question remains unresolved for marine molluscs. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retail-sourced and captive-bred aquarium specimens. Import, collection, domestic trade, provincial movement, municipal requirements and source-country export rules remain separate checks. Do not collect it from the sea or release aquarium livestock into natural waters.'
      ],
      reviewedOn: '2026-12-31',
      status: 'Research candidate — not verified for stocking advice'
    },

    {
      id: 'za-marine-nassarius-arcularia',
      commonName: 'Mud Snail',
      scientificName: 'Nassarius arcularia',
      category: 'Snails and molluscs',
      subcategory: 'Sand and detritus snails',
      waterTypes: ['Marine'],
      aliases: ['Nassarius arcularius', 'Nassa arcularia', 'Arcularia Mud Snail', 'Nassarius Mud Snail'],
      summary: 'A small Indo-Pacific marine scavenging snail that spends much of its time buried in sand and emerges when it detects food.',
      caution: 'Research-only candidate, not a stocking approval. It is a meaty-food scavenger, not an algae eater. Provide suitable sand for burrowing and offer appropriate marine meaty foods in controlled portions; remove uneaten food. Do not rely on it to remove waste or replace maintenance. Saltcorner warns that hermit crabs may prey on Nassarius snails. Reported size varies from about 1.5 cm to 4 cm; use the larger reported range when checking tankmate size and predation risk. South African marine invertebrate home keeping remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1).',
      sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=140491',
      batch: 93,
      references: [
        'https://www.cmar.csiro.au/data/caab/taxon_report.cfm?caab_code=24202132',
        'https://www.gbif.org/taxon/45RK9',
        'https://www.tfhmagazine.com/articles/saltwater/nassarius-arcularius',
        'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2809',
        'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf',
        'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
        'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf',
        'https://cites.org/eng/app/appendices.php',
        'https://www.dffe.gov.za/fim_rightspermit_importsexports'
      ],
      researchNotes: [
        'Taxonomy and duplicate check: WoRMS/CSIRO and GBIF recognise Nassarius arcularia (Linnaeus, 1758) as the accepted name. Nassarius arcularius is a common alternate spelling and is retained as a searchable alias, not a second species. The accepted name and aliases were checked against the current AA marine catalogue and research-candidate source; no collision was found.',
        'Tropical Fish Hobbyist describes this species as a tropical Indo-Pacific mud snail inhabiting shallow intertidal areas where mud and organic matter accumulate. It reports 18–40 mm. Saltcorner gives about 1.5 cm and describes a small sand-burrowing scavenger. The source range is retained rather than presenting one exact adult size.',
        'Species-specific aquarium references describe it as an effective scavenger of detritus and uneaten meaty foods. It remains buried until food enters the water and then emerges to forage. It does not eat algae, so it must not be marketed as an algae-control snail.',
        'Pre-add legal screen completed before insertion: AA legal-exclusion register; NEMBA 2020 List 10; NEMBA 2016 List 11; MLRA Regulations Annexure 9; Marine TOPS Notice 476/2017; and current CITES appendices. No exact accepted-name/synonym listing or applicable higher-taxon match was identified in the schedules checked. This is a narrow schedule comparison, not blanket legal clearance.',
        'Marine Living Resources Act Regulation 55(1) remains unresolved for marine molluscs. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retail-sourced and captive-bred specimens. DFFE marine ornamental import authorisation and source-country export requirements are separate checks. Never collect this snail from the sea or release aquarium livestock into natural waters.'
      ],
      reviewedOn: '2026-12-31',
      status: 'Research candidate — not verified for stocking advice'
    },
    {
      id: 'za-marine-monetaria-moneta',
      commonName: 'Money Cowrie',
      scientificName: 'Monetaria moneta',
      category: 'Snails and molluscs',
      subcategory: 'Other marine gastropods',
      waterTypes: ['Marine'],
      aliases: ['Cypraea moneta', 'Money Cowrie Snail', 'Money Cowry', 'Cowrie Money Snail'],
      summary: 'A small Indo-Pacific cowrie reported in the marine aquarium trade. Aquarium sources describe nocturnal grazing on algae, biofilm and organic material.',
      caution: 'Research-only candidate, not a stocking approval. Keep only in a mature, stable marine aquarium with established rockwork and enough natural grazing material. Supplemental algae-based foods may be needed if natural food is limited. Retailer claims of universal reef safety and very small minimum tank volumes are not adopted as AA recommendations. Protect it from fish and invertebrates that prey on snails. South African marine invertebrate home keeping remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1).',
      sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Monetaria+moneta',
      batch: 93,
      references: [
        'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Monetaria+moneta',
        'https://www.abyssaquatics.co.uk/product/cowrie-money/',
        'https://shirleyaquatics.co.uk/product/money-cowrie/',
        'https://mantarea.com/product/monetaria-moneta-all-sizes/',
        'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf',
        'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
        'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf',
        'https://cites.org/eng/app/appendices.php',
        'https://www.dffe.gov.za/fim_rightspermit_importsexports'
      ],
      researchNotes: [
        'WoRMS accepts Monetaria moneta (Linnaeus, 1758). The former combination Cypraea moneta and several infraspecific names are treated as synonyms or included forms under the accepted species; Cypraea moneta is retained as a searchable alias. No separate record is created for historical combinations or colour forms.',
        'Aquarium retailers report a typical size around 2–3 cm and maximum sizes between about 3 and 4.5 cm. These are trade-source figures and are not treated as a rigorously established maximum. Natural-history and aquarium descriptions associate the species with shallow Indo-Pacific reef flats and rocky areas.',
        'Aquarium sources describe the species as a nocturnal grazer/scavenger using algae films, biofilm and detritus. A natural-history study also reports feeding on algae and sponges, so do not reduce its natural diet to microalgae alone or promise universal reef safety. LiveAquaria reports film algae, diatoms, hair algae and some cyanobacteria in aquaria, with supplemental seaweed or vegetable-based food advised if natural algae becomes scarce. Exact feeding frequency, portion size, captive lifespan and dependable breeding conditions remain unestablished. Do not promise that it will control hair algae or keep an aquarium clean by itself.',
        'Pre-add legal screen completed before insertion: AA legal-exclusion register; NEMBA 2020 List 10; NEMBA 2016 List 11; MLRA Regulations Annexure 9; Marine TOPS Notice 476/2017; and current CITES appendices. No exact accepted-name/synonym listing or applicable higher-taxon match was identified in the schedules checked. This is a narrow schedule comparison, not blanket legal clearance.',
        'Marine Living Resources Act Regulation 55(1) remains unresolved for marine molluscs. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retail-sourced and captive-bred specimens. DFFE marine ornamental import authorisation and source-country export requirements are separate checks. Never collect this cowrie from the sea or release aquarium livestock into natural waters.'
      ],
      reviewedOn: '2026-12-31',
      status: 'Research candidate — not verified for stocking advice'
    },
    {
      id: 'za-marine-monetaria-annulus',
      commonName: 'Ringed Money Cowrie',
      scientificName: 'Monetaria annulus',
      category: 'Snails and molluscs',
      subcategory: 'Other marine gastropods',
      waterTypes: ['Marine'],
      aliases: ['Cypraea annulus', 'Erosaria annulus', 'Gold Ring Cowrie', 'Ring Cowrie', 'Ringed Cowry'],
      summary: 'A small tropical Indo-Pacific cowrie with a distinctive yellow-orange ring marking. Aquarium references describe nocturnal grazing and scavenging.',
      caution: 'Research-only candidate, not a stocking approval. Sources disagree about diet, describing it as herbivorous, omnivorous or carnivorous in different retailer fields. Treat it as a grazer/scavenger with unresolved diet detail, not a proven algae-only feeder. Cowries as a group may nip clams or coral polyps; do not label this species universally reef safe. Keep only in a mature, stable marine system with natural food and protect it from predators. South African marine invertebrate home keeping remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1).',
      sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Monetaria+annulus',
      batch: 93,
      references: [
        'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Monetaria+annulus',
        'https://www.liveaquaria.com/products/ring-cowrie',
        'https://www.faunamarincorals.de/en/Monetaria-annulus-Ringed-Money-Cowry/FMC-3253',
        'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf',
        'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
        'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf',
        'https://cites.org/eng/app/appendices.php',
        'https://www.dffe.gov.za/fim_rightspermit_importsexports'
      ],
      researchNotes: [
        'WoRMS accepts Monetaria annulus (Linnaeus, 1758). Cypraea annulus and Erosaria annulus are former combinations and are retained as searchable aliases. The species remains separate from Monetaria moneta; the two cowries are not merged.',
        'Fauna Marin reports an adult size around 2–4 cm and an Indo-Pacific distribution, including shallow tidal, sandy, muddy and seagrass habitats. These are secondary aquarium-reference data and should be treated as approximate.',
        'Diet evidence is inconsistent. Fauna Marin describes an omnivore taking algae, carrion and fouling organisms, while LiveAquaria presents conflicting diet labels within the same listing. The record therefore avoids an exact dietary classification and does not prescribe a fixed feeding schedule.',
        'Some cowrie species have been reported to nibble clams or coral polyps. A seller describes M. annulus as coral-friendly, but this is not sufficient to guarantee safety in every aquarium. Compatibility should be monitored with clams and sessile invertebrates.',
        'Pre-add legal screen completed before insertion: AA legal-exclusion register; NEMBA 2020 List 10; NEMBA 2016 List 11; MLRA Regulations Annexure 9; Marine TOPS Notice 476/2017; and current CITES appendices. No exact accepted-name/synonym listing or applicable higher-taxon match was identified in the schedules checked. This is a narrow schedule comparison, not blanket legal clearance.',
        'Marine Living Resources Act Regulation 55(1) remains unresolved for marine molluscs. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retail-sourced and captive-bred specimens. DFFE marine ornamental import authorisation and source-country export requirements are separate checks. Never collect this cowrie from the sea or release aquarium livestock into natural waters.'
      ],
      reviewedOn: '2026-12-31',
      status: 'Research candidate — not verified for stocking advice'
    },
    {
      id: 'za-marine-turbo-setosus',
      commonName: 'Rough Turban Snail',
      scientificName: 'Turbo setosus',
      category: 'Snails and molluscs',
      subcategory: 'Grazing snails',
      waterTypes: ['Marine'],
      aliases: ['Rough Turban', 'Turbo Algae Snail', 'Lunatica vericulum', 'Turbo maoa'],
      summary: 'An Indo-Pacific reef-associated turban snail that grazes algae and detritus on shallow reef surfaces.',
      caution: 'Research-only candidate, not a stocking approval. SeaLifeBase reports a maximum shell length of about 8.5 cm, larger than the up-to-6-cm figure in one aquarium retailer listing; use the larger size for planning. It needs a mature marine aquarium with sufficient natural algae and stable conditions. Do not assign a universal tank-volume minimum, group size, feeding schedule or guaranteed algae-control result. South African marine invertebrate home keeping remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1).',
      sourceUrl: 'https://www.marinespecies.org/aphia.php?id=413432&p=taxdetails',
      batch: 93,
      references: [
        'https://www.marinespecies.org/aphia.php?id=413432&p=taxdetails',
        'https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Turbo&SpeciesName=setosus&print=&sps=',
        'https://www.faunamarincorals.de/en/Turbo-setosus/FMC-2900',
        'https://www.conchology.be/?CODsp=5066000934&Genus=Turbo&species=setosus&t=2204&variety=',
        'https://pacific-data.sprep.org/system/files/Assessing_tropical_marine_invertebrates.pdf#page=78',
        'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf',
        'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
        'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf',
        'https://cites.org/eng/app/appendices.php',
        'https://www.dffe.gov.za/fim_rightspermit_importsexports'
      ],
      researchNotes: [
        'WoRMS accepts Turbo setosus Gmelin, 1791 (AphiaID 413432). It records Lunatica vericulum as a synonym and Turbo maoa as an unaccepted name. The accepted name and aliases were checked against the active AA catalogue; no collision was found.',
        'SeaLifeBase reports a maximum shell length around 8.5 cm, reef association, shallow habitat from 0–5 m, Indo-Pacific distribution and herbivorous/detritus-feeding biology. A marine-aquarium retailer reports a smaller maximum of about 6 cm. Use the larger documented value for planning.',
        'Fauna Marin describes T. setosus as an algae-grazing marine aquarium snail and recommends a mature aquarium with established algae. These are trade-care notes, not controlled long-term captive studies. No dependable species-specific lifespan, feeding frequency, portion size or captive-breeding evidence was established.',
        'Pre-add legal screen completed before insertion: AA legal-exclusion register; NEMBA 2020 List 10; NEMBA 2016 List 11; MLRA Regulations Annexure 9; Marine TOPS Notice 476/2017; and current CITES appendices. No exact accepted-name/synonym listing or applicable higher-taxon match was identified in the schedules checked. This is a narrow schedule comparison, not blanket legal clearance.',
        'Marine Living Resources Act Regulation 55(1) remains unresolved for marine molluscs. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retail-sourced and captive-bred specimens. DFFE marine ornamental import authorisation and source-country export requirements are separate checks. Never collect this snail from the sea or release aquarium livestock into natural waters.'
      ],
      reviewedOn: '2026-12-31',
      status: 'Research candidate — not verified for stocking advice'
    },
    {
      id: 'za-marine-astralium-calcar',
      commonName: 'Spurred Turban Snail',
      scientificName: 'Astralium calcar',
      category: 'Snails and molluscs',
      subcategory: 'Grazing snails',
      waterTypes: ['Marine'],
      aliases: ['Astraea calcar', 'Spurred Turban', 'Spiny Star Astraea'],
      summary: 'An Indo-West Pacific turban snail found on rocky shores and shallow subtidal reef habitat. Aquarium sources describe it as an algae grazer.',
      caution: 'Research-only candidate, not a stocking approval. SeaLifeBase reports a maximum shell length around 6 cm. Provide established algae-bearing rockwork and stable marine conditions; acclimatise gradually because aquarium sources warn about sensitivity to sudden parameter changes. No independently validated minimum tank size, feeding frequency or universal reef-safe guarantee is assigned. South African marine invertebrate home keeping remains NOT CHECKED YET pending written DFFE clarification of MLRA Regulation 55(1).',
      sourceUrl: 'https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4114632/',
      batch: 93,
      references: [
        'https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4114632/',
        'https://sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Astralium&SpeciesName=calcar&print=&sps=',
        'https://www.saltwaterfish.com/product-spurred-turban-snail',
        'https://www.marinespecies.org/aphia.php?p=taxlist&pid=503&rComp=%3E%3D&tRank=220',
        'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf',
        'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf',
        'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf',
        'https://cites.org/eng/app/appendices.php',
        'https://www.dffe.gov.za/fim_rightspermit_importsexports'
      ],
      researchNotes: [
        'NOAA COPEPEDIA and WoRMS-linked records recognise Astralium calcar (Linnaeus, 1758) as an accepted species (AphiaID 413386). The former combination Astraea calcar is retained as a searchable alias. No accepted-name or alias collision was found in the current AA catalogue.',
        'SeaLifeBase reports a maximum shell length around 6 cm, marine benthic habitat at about 3–12 m and an Indo-West Pacific distribution from the Andaman Sea to Melanesia, north to southern Japan and south to New Caledonia. It occurs on rocky shores and shallow subtidal habitat.',
        'A specialist aquarium retailer describes the species as a peaceful herbivorous algae grazer and lists it for marine aquaria. The retailer volume and reef-safety claims are not independently validated and are not adopted as AA rules. No species-specific feeding frequency, captive lifespan or breeding evidence was established.',
        'Pre-add legal screen completed before insertion: AA legal-exclusion register; NEMBA 2020 List 10; NEMBA 2016 List 11; MLRA Regulations Annexure 9; Marine TOPS Notice 476/2017; and current CITES appendices. No exact accepted-name/synonym listing or applicable higher-taxon match was identified in the schedules checked. This is a narrow schedule comparison, not blanket legal clearance.',
        'Marine Living Resources Act Regulation 55(1) remains unresolved for marine molluscs. Home keeping/possession is NOT CHECKED YET pending written DFFE clarification for imported, retail-sourced and captive-bred specimens. DFFE marine ornamental import authorisation and source-country export requirements are separate checks. Never collect this snail from the sea or release aquarium livestock into natural waters.'
      ],
      reviewedOn: '2026-12-31',
      status: 'Research candidate — not verified for stocking advice'
    },


  {
    id: 'neritina-pulligera',
    commonName: 'Military Helmet Nerite',
    scientificName: 'Neritina pulligera',
    aliases: ['Military Helmet Nerite Snail', 'Dusky Nerite', 'Steel Helmet Snail'],
    category: 'Snails and molluscs',
    subcategory: 'Nerite-type snails',
    waterTypes: ['Freshwater'],
    summary: 'A dark-shelled nerite recorded from shallow coastal streams in KwaZulu-Natal and Mozambique. South African aquarium sellers list it by species name.',
    caution: 'Adults are kept in freshwater and occur in freshwater and brackish habitats. Breeding: eggs hatch into free-swimming larvae that drift into brackish and marine water; the larvae cannot complete development in an ordinary freshwater aquarium. Keep adult Military Helmet Nerites under Freshwater. Brackish/marine larval development is not a recommendation to keep the adults in those systems.',
    sourceUrl: 'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-182-02.pdf#page=79',
    batch: 96,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Neritina_pulligera.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Neritina_pulligera.jpg',
    imageCredit: 'Kacper Aleksander',
    imageLicense: 'CC BY-SA 4.0',
    imageStatus: 'needs_review',
    imageReviewedAt: '2026-12-31',
    imageNotes: 'Commons file and CC BY-SA 4.0 attribution verified. The image endpoint resolves, but the photograph itself was not visually confirmed in this review; keep as a provisional candidate.',
    references: [
      'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-182-02.pdf#page=79',
      'https://www.fishi-pedia.com/molluscs/neritina-pulligera',
      'https://commons.wikimedia.org/wiki/File:Neritina_pulligera.jpg',
      'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf#page=43',
      'https://cites.org/eng/app/appendices.php',
      'https://checklist.cites.org/'
    ],
    researchNotes: [
      'The species is recorded from shallow coastal streams along Mozambique and KwaZulu-Natal as far south as Durban. Its shell is dark with a usually orange inner aperture band; reported size reaches about 22.5 × 29.9 mm.',
      'A secondary aquarium account describes a peaceful algae-grazing nerite and gives broad captive ranges of 18–30°C and pH 6.8–7.2. These values are single-source guidance, not a multi-source consensus.',
      'A South African retailer lists Military Helmet Nerite Snail under the exact scientific name Neritina pulligera and showed it as available during this review. This supports local trade availability, not captive breeding or legal permission.',
      'The 2020 NEMBA List 9 of invasive freshwater invertebrates was checked by accepted scientific name; Neritina pulligera is not one of the 12 listed taxa. Absence from this list is not blanket legal clearance.',
      'Neritid larvae may have a free-swimming phase and require conditions different from adult freshwater habitat. Species-specific larval salinity and captive breeding are not established here.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'vittina-natalensis',
    commonName: 'Zebra Nerite',
    scientificName: 'Vittina natalensis',
    aliases: ['Spotted Nerite', 'Zebra / Spotted Nerite', 'Neritina natalensis', 'Naritina natalensis'],
    category: 'Snails and molluscs',
    subcategory: 'Nerite-type snails',
    waterTypes: ['Freshwater'],
    summary: 'A nerite recorded from coastal lowland streams in Mozambique and KwaZulu-Natal. Older sources and shop labels may use Neritina natalensis.',
    caution: 'Adults are kept in freshwater. Breeding: reliable successful aquarium breeding has not been established for this exact species. Related nerites may have planktonic larvae that develop at a different salinity, but do not claim a confirmed brackish requirement for Zebra Nerite without species-specific evidence. Keep it under Freshwater and do not change adult salinity to try to trigger breeding.',
    batch: 96,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Neritina_natalensis.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Neritina_natalensis.jpg',
    imageCredit: 'TakisA1',
    imageLicense: 'CC BY-SA 4.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-31',
    imageNotes: 'Viewed image shows a live nerite snail in an aquarium; Commons description identifies Neritina natalensis, the former combination used for Vittina natalensis. CC BY-SA 4.0 attribution verified.',
    references: [
      'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-182-02.pdf#page=79',
      'https://www.aquainfo.nl/en/article/vittina-natalensis-zebra-nerite-snail/',
      'https://commons.wikimedia.org/wiki/File:Neritina_natalensis.jpg',
      'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf#page=43',
      'https://cites.org/eng/app/appendices.php',
      'https://checklist.cites.org/'
    ],
    researchNotes: [
      'The former combination Neritina natalensis is recorded from coastal lowlands of Mozambique and KwaZulu-Natal southwards to the Umzimkulu River. Current taxonomic usage is Vittina natalensis; Neritina natalensis is retained as a searchable former combination.',
      'Cautious aquarium guidance gives approximately 2–3 cm, 22–26°C and pH 7–8, but reliable species-specific long-term care and breeding information is limited and some guidance is extrapolated from related nerites.',
      'A South African shop lists Zebra Nerite under the former name Neritina natalensis, matching the accepted combination Vittina natalensis. Separate assorted nerite products remain mixed-species listings and must not be used as proof of a particular taxon.',
      'The 2020 NEMBA List 9 of invasive freshwater invertebrates was checked by accepted name and former combination; neither is listed. This is not blanket legal clearance.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'pomacea-diffusa',
    commonName: 'Mystery Snail',
    scientificName: 'Pomacea diffusa',
    aliases: ['Spike-topped Apple Snail'],
    category: 'Snails and molluscs',
    subcategory: 'Mystery and apple snails',
    waterTypes: ['Freshwater'],
    summary: 'A South American apple snail sold in the aquarium trade as a mystery or spike-topped apple snail. It lays egg clutches above the waterline.',
    caution: 'Research-only candidate, not a stocking approval. A South African retailer reports adults around 5–7 cm, 18–28°C and pH 7–8; these are single-retailer care values, not a multi-source consensus. South African freshwater mollusc research reports Pomacea species imported through the aquarium trade and warns of potential invasion risk if they reach natural waters. A 2025 ecological risk assessment reports P. diffusa as introduced but not invasive in South Africa; that species-specific report does not remove the genus-level containment concern. Prevent escape and never release or dump eggs, snails or aquarium water into natural waters. South African home keeping remains NOT YET CHECKED across all provinces.',
    sourceUrl: 'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-182-02.pdf#page=83',
    batch: 96,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pomacea_diffusa_%282%29.JPG?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Pomacea_diffusa_live.jpg',
    imageCredit: 'RealGatba',
    imageLicense: 'CC0 1.0',
    imageStatus: 'needs_review',
    imageReviewedAt: '2026-12-31',
    imageNotes: 'Replaced with a newer Wikimedia Commons photograph explicitly captioned and structured as Pomacea diffusa, by RealGatba, CC0 1.0. Source metadata and licence verified; keep provisional until visual inspection of the image itself.',
    references: [
      'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-182-02.pdf#page=83',
      'https://www.fws.gov/sites/default/files/documents/2025-04/ecological-risk-screening-summary-spike-topped-applesnail.pdf#page=5',
      'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf#page=43',
      'https://commons.wikimedia.org/wiki/File:Pomacea_diffusa_live.jpg',
      'https://cites.org/eng/app/appendices.php',
      'https://checklist.cites.org/'
    ],
    researchNotes: [
      'A South African shop lists Assorted Apple Snails under Pomacea diffusa and reports an adult size of 5–7 cm, temperature 18–28°C, pH 7–8 and egg laying above the waterline. The page was out of stock when checked; it is evidence of a South African shop listing, not current stock.',
      'South African freshwater mollusc research says Pomacea and Marisa were imported through the aquarium trade. It notes that the genera were then confined to artificial environments but had potential to invade natural waters in southern Africa.',
      'A 2025 ecological risk screening summary cites Appleton and Miranda (2015) for Pomacea diffusa as introduced but not invasive in South Africa. This species-specific report is not a legal clearance and does not negate the genus-level warning.',
      'The official NEMBA 2020 List 9 of invasive freshwater invertebrates was checked; Pomacea diffusa is not among the 12 listed taxa. The absence of a listing does not prove that import, trade or home keeping is permitted.',
      'Do not confuse Pomacea diffusa with other apple snails, including invasive Pomacea species. Shop stock must be identified at species level; generic Golden Apple Snail labels are not sufficient.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },


  {
    id: 'melanoides-tuberculata',
    commonName: 'Malaysian Trumpet Snail',
    scientificName: 'Melanoides tuberculata',
    aliases: ['Red-rimmed Melania', 'Malayan Snail', 'Malaysian Burrowing Snail', 'Melanoides tuberculatus'],
    category: 'Snails and molluscs',
    subcategory: 'Malaysian trumpet snails',
    waterTypes: ['Freshwater'],
    summary: 'A burrowing, cone-shelled snail that feeds on detritus and leftover food. It is recorded from freshwater habitats across eastern South Africa and can also tolerate brackish water.',
    caution: 'Research-only candidate, not a stocking approval. The species is indigenous in parts of South Africa; the trade name “Malaysian” does not mean that all South African populations are exotic. Shells can reach about 45 mm. It reproduces mainly by parthenogenesis and carries developing young internally, so numbers can rise quickly when excess food is available. It burrows in sand or soft substrate and feeds on detritus and leftovers; it is not a dedicated algae cleaner. Freshwater with brackish compatibility; do not list it as a marine aquarium snail. Do not confuse it with Quilted Melania (*Tarebia granifera*), a different NEMBA-listed invasive species. Never release or move aquarium stock into natural waters.',
    sourceUrl: 'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-182-02.pdf#page=91',
    batch: 97,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Melanoides_tuberculatus.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Melanoides_tuberculatus.jpg',
    imageCredit: 'Michal Maňas',
    imageLicense: 'CC BY 2.5',
    imageStatus: 'needs_review',
    imageReviewedAt: '2026-12-31',
    imageNotes: 'Exact-species Wikimedia Commons image. The file caption uses the older spelling Melanoides tuberculatus and includes arrows identifying pallial tentacles; the accepted catalogue name is Melanoides tuberculata. Visual suitability review remains pending.',
    references: [
      'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-182-02.pdf#page=91',
      'https://www.scielo.org.za/j/wsa/a/NQ49VhgcXD6vjZsGMR5dj4G/?lang=en',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC4196252/',
      'https://www.practicalfishkeeping.co.uk/features/should-i-worry-about-the-snails-in-my-substrate/',
      'https://commons.wikimedia.org/wiki/File:Melanoides_tuberculatus.jpg',
      'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf#page=43',
      'https://cites.org/eng/app/appendices.php',
      'https://checklist.cites.org/'
    ],
    researchNotes: [
      'South African freshwater records show the species across much of the eastern side of the country, with records extending from Limpopo through KwaZulu-Natal toward the Eastern Cape. It is indigenous in parts of South Africa, although some isolated records may represent movement beyond its usual range.',
      'The species reaches about 45 mm shell height. It is predominantly parthenogenetic and ovoviviparous; females carry developing young and release small live juveniles. Population growth can be rapid when food is abundant.',
      'It spends much of the day buried in loose substrate and emerges to feed, especially at night. Aquarium husbandry accounts describe detritus, biofilm and leftover food as the main food sources. Its burrowing can disturb compacted substrate, but it should not be sold as a dedicated algae eater.',
      'A South African hobbyist breeder lists the exact scientific name Melanoides tuberculata and showed 290 available on the review date; collection-only terms were displayed. This confirms a local breeder listing, not the origin of broodstock or a permanent stock guarantee.',
      'Pre-add legal screen: the AA legal-exclusion register and NEMBA 2020 List 9 were checked. Melanoides tuberculata is not among the 12 List 9 taxa; Quilted Melania, Tarebia granifera, is listed separately and must not be confused with this species. Absence from List 9 is not blanket legal clearance.',
      'The current CITES Appendices (valid from 5 March 2026) and the official CITES Checklist were searched for Melanoides tuberculata, the older spelling Melanoides tuberculatus and the family Thiaridae. No exact species or applicable higher-taxon listing was identified. CITES is an international-trade screen, not South African home-keeping permission.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },


  {
    id: 'filopaludina-martensi',
    commonName: 'White Wizard Snail',
    scientificName: 'Filopaludina martensi',
    aliases: ['White Wonder Snail'],
    category: 'Snails and molluscs',
    subcategory: 'Other freshwater molluscs',
    waterTypes: ['Freshwater'],
    summary: 'A large, live-bearing freshwater snail from Southeast Asia. It grazes surfaces and can filter-feed, so it needs a mature aquarium with a steady supply of fine food.',
    caution: 'Research-only candidate, not a stocking approval. Adult size is reported around 4–6 cm. Aquarium guidance centres on about 20–28°C and neutral to alkaline, mineral-rich water; some sources allow a wider pH range. It grazes surfaces and can filter-feed, so very clean aquaria may not provide enough suspended food and fine supplementary foods may be needed. It is not a fast algae-cleaner and should not be placed in a sterile or food-poor tank. It is live-bearing and does not lay egg clutches. Freshwater only; no marine category. South African home keeping remains NOT YET CHECKED across all provinces.',
    sourceUrl: 'https://www.gbif.org/species/7711008',
    batch: 98,
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Filopaludina_martensi_shell.png?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Filopaludina_martensi_shell.png',
    imageCredit: 'Wilhelm Kobelt',
    imageLicense: 'Public Domain',
    imageStatus: 'needs_review',
    imageReviewedAt: '2026-12-31',
    imageNotes: 'Exact-species public-domain shell illustration from 1909, not a photograph of a live snail. A Canva live-animal image job has been started separately; no generated image is marked as complete until the result is available and reviewed.',
    references: [
      'https://www.gbif.org/species/7711008',
      'https://marinespecies.org/aphia.php?p=taxlist&tName=Filopaludina+martensi',
      'https://e-journal.unair.ac.id/JIPK/article/view/30243',
      'https://thescientificfishkeeper.co.uk/2023/09/17/introducing-aquarium-snails/',
      'https://commons.wikimedia.org/wiki/File:Filopaludina_martensi_shell.png',
      'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf#page=43',
      'https://cites.org/eng/app/appendices.php',
      'https://checklist.cites.org/'
    ],
    researchNotes: [
      'The accepted species is Filopaludina martensi (von Frauenfeld, 1864). Taxonomic databases also recognize subspecies, but South African shop listings identify the snail only to species; no subspecies is assigned in this record.',
      'The species is native to Southeast Asian inland freshwater habitats, including canals, ponds, rivers, streams and creeks. It is an introduced aquarium-trade animal in South Africa, not a South African native snail.',
      'South African trade listings identify White Wizard Snail as Filopaludina martensi. A current comparison listing showed one seller in stock and another sold out; a separate local breeder also displayed it among available in-store livestock. Availability changes and is not a legal clearance.',
      'Adult size reports vary from about 4 cm to about 6 cm. Aquarium guidance generally falls around 20–28°C and neutral to alkaline water; published pH ranges differ. Do not present a single minimum tank volume as a species-wide rule.',
      'This species can graze surfaces and filter-feed. It needs access to fine suspended food, biofilm and detritus; a very clean aquarium may not provide enough food. Some aquarium keepers report difficulty maintaining it long term when the available food is insufficient.',
      'It is viviparous: young develop within the parent and are born alive. Reproduction is slower than that of common pest snails, but exact birth intervals should not be promised.',
      'Pre-add screen: no exact match was found in NEMBA 2020 List 9 or the AA legal-exclusion register. The official CITES Checklist was searched for Filopaludina martensi and the family Viviparidae; no exact species or applicable higher-taxon listing was identified. These screens do not grant blanket home-keeping or import permission.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'planorbella-duryi',
    commonName: 'Ramshorn Snail',
    scientificName: 'Planorbella duryi',
    aliases: ['Seminole Ramshorn', 'Florida Ramshorn', 'Helisoma duryi', 'Planorbis duryi'],
    category: 'Snails and molluscs',
    subcategory: 'Ramshorn snails',
    waterTypes: ['Freshwater'],
    summary: 'A small, air-breathing freshwater snail with a flat, coiled shell. It grazes algae, biofilm and detritus in aquariums.',
    caution: 'Research-only candidate, not a stocking approval. South African shops list this species by name. Adults are usually around 2–3 cm; one South African listing gives 1–2 cm sale size. Aquarium guidance commonly falls around 20–28°C and pH 6.5–8.0, but these are broad retailer ranges, not a verified multi-source optimum. It eats soft algae, biofilm, leftover food and decaying plant matter; excess feeding can drive population growth. It lays egg masses and does not reproduce by self-fertilisation, so do not claim that a single snail will establish a breeding population. It is an introduced North American species recorded in South Africa through the aquarium trade; research reports it as established but not invasive in the country. Prevent escape and never release aquarium snails, eggs, plants or water into natural waters. South African home keeping remains NOT YET CHECKED across all provinces.',
    sourceUrl: 'https://nathab.co.za/product/ramshorn-snail/',
    batch: 99,
    references: [
      'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=129831',
      'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-182-02.pdf#page=105',
      'https://bioone.org/journals/African-Invertebrates/volume-56/issue-1/afin.056.0102/Two-Asian-Freshwater-Snails-Newly-Introduced-into-South-Africa-and/10.5733/afin.056.0102.pdf',
      'https://onlinelibrary.wiley.com/doi/10.1111/aje.70146',
      'https://nathab.co.za/product/ramshorn-snail/',
      'https://valleyaquariums.co.za/product/ramshorn-snail/',
      'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf#page=43',
      'https://www.iucngisd.org/gisd/pdf.php?sc=1920#page=1'
    ],
    researchNotes: [
      'NCBI Taxonomy lists Planorbella duryi as the current species name and Helisoma duryi as a homotypic synonym. The Water Research Commission Freshwater Invertebrate Guide 6 treats Helisoma duryi as an alien species introduced into southern Africa via the aquarium industry; the former name is therefore retained as a searchable alias.',
      'Nathab identifies its Ramshorn Snail as Planorbella duryi and showed stock during this review. Valley Aquariums separately lists Ramshorn Snails but only identifies them as freshwater Planorbidae, so that second listing supports the general trade presence, not species identity.',
      'The Water Research Commission describes Helisoma duryi as rare in natural wetland systems despite being common in aquaria and ornamental ponds. It suggests inability to reproduce by self-fertilisation may limit establishment; do not claim that a lone snail can breed by itself.',
      'A 2015 South African study of introduced freshwater snails classifies Helisoma duryi as established but not invasive in South Africa. A 2025 KwaZulu-Natal natural-history collections study also identifies Planorbella duryi as non-invasive in its KZN records. These findings do not remove the need to prevent escape or release.',
      'The 2020 NEMBA List 9 of invasive freshwater invertebrates was checked by current name and synonym; Planorbella duryi and Helisoma duryi are not listed. Absence from List 9 is not blanket permission to import, keep, sell or move the species.',
      'The IUCN Global Invasive Species Database records alien-range information for Planorbella duryi in southern Africa, while its entry does not provide a detailed risk assessment. This is treated as an additional alien-range signal, not proof that the species is invasive in South Africa.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },

  ).map(candidate => {
  if (['Anemones', 'Corals', 'Other marine invertebrates', 'Other freshwater invertebrates', 'Marine plants and algae', 'Other verified brackish organisms'].includes(candidate.category)) return candidate;
  const existingCaution = candidate.caution || '';
  if (['za-marine-nassarius-margaritifer', 'za-marine-lithopoma-phoebium', 'za-marine-babylonia-formosae'].includes(candidate.id)) return candidate;
  const limpopoNote = /LIMPOPO/i.test(existingCaution)
    ? ''
    : 'LIMPOPO — Section 57 applies to live aquatic biota, including fish, invertebrates and aquatic plants. Importing, conveying within the Province, buying, selling, donating or receiving as a gift requires a permit unless the exact species is on the MEC Gazette species list under section 57(1)(c); that list has not been located, so transaction and movement status is NOT YET CHECKED. Section 102 annual Gazette notices concern person-specific exemptions and are separate from the species list. Simple home possession is not listed in section 57(1)(c). Section 61 requires permits for the Schedule 10 invertebrates (baboon spiders) and for other invertebrates only for entomology, commercial or collection purposes; this aquarium candidate is not a Schedule 10 spider. Home keeping: NOT CHECKED YET pending the MEC aquatic-biota exemption list and species-specific confirmation. Schedule 9 aquatic growths have separate possession and cultivation controls. Releasing into an aquatic system requires a permit except for return to the same system where caught. Managed breeding or production may need an aquaculture permit.';
  if (candidate.category === 'Fish') {
    const gautengNote = /GAUTENG/i.test(existingCaution)
      ? ''
      : 'GAUTENG — Sections 79–81 of Ordinance 12 of 1983 do not create a general permit requirement to keep a lawfully sourced aquarium fish at home. Section 83 requires reasonable cause to believe a fish was caught lawfully; keep source proof. Import into Gauteng requires a permit, selling live freshwater fish requires the seller to hold a permit, and releasing live fish into waters requires a permit except return to the same waters where caught.';
    const northernCapeNote = candidate.scientificName === 'Cyprinus carpio' || /NORTHERN CAPE/i.test(existingCaution)
      ? ''
      : 'NORTHERN CAPE — LIVE FISH POSSESSION PERMIT REQUIRED: Section 43(1) of the Northern Cape Nature Conservation Act 9 of 2009 requires a permit to possess, import, export or transport this live fish or spawn because it is not listed in Schedule 6. Section 41 separately requires a permit to release live fish into an aquatic system.';
    const freeStateNote = /FREE STATE/i.test(existingCaution)
      ? ''
      : 'FREE STATE — Home keeping: NOT YET CHECKED against Regulation 12 of the Nature Conservation Regulations. If this exact fish is on the Department of Agriculture’s Consolidated List for Freshwater Fish, a permit is required to keep it in captivity, import it, sell it alive or release it. The exact list was not located. Section 28 separately requires a permit to import live fish, sell live freshwater fish or release live fish into waters.';
    return { ...candidate, caution: [existingCaution, gautengNote, limpopoNote, northernCapeNote, freeStateNote].filter(Boolean).join(' ') };
  }
  if (candidate.category === 'Crustaceans' || candidate.category === 'Snails and molluscs') {
    const freeStateNote = /FREE STATE/i.test(existingCaution)
      ? ''
      : 'FREE STATE — AQUATIC ANIMAL OTHER THAN FISH: PERMIT REQUIRED to import this aquatic animal into the Province, sell it alive or place/release it in any waters under Regulation 14. Home keeping: NOT CHECKED YET; Regulation 14 does not list simple home possession as a separate activity. Other national and provincial rules still apply.';
    const ekurhuleniMunicipalNote = /EKURHULENI/i.test(existingCaution)
      ? ''
      : 'EKURHULENI (INCLUDING GERMISTON) — HOME KEEPING: NOT CHECKED YET for non-domestic aquarium invertebrates. Public Health By-law sections 95 and 96(3) use broad animal/wild-animal wording and restrict animals other than approved pets on erven in proclaimed townships. The by-law pet definition does not expressly include fish, amphibians, molluscs or crustaceans, and no aquarium exemption or approved-pet list was located. Section 117 may add premises approval and enclosure requirements. This is not proof of a ban; obtain written City clarification before assuming home keeping is permitted.';
    const easternWesternCapeInvertebrateNote = /EASTERN CAPE|WESTERN CAPE/i.test(existingCaution)
      ? ''
      : 'EASTERN CAPE AND WESTERN CAPE — HOME KEEPING: PERMIT NEEDED. Section 31 of the Nature and Environmental Conservation Ordinance 19 of 1974 requires a permit to keep a non-domestic wild animal in captivity. The definition of wild animal includes live invertebrates, including captive-bred specimens. Section 44(1)(a) separately requires a permit to import, export or transport a wild animal in or through either Province.';
    const kwaZuluNatalInvertebrateNote = /KWAZULU-NATAL|KWA-ZULU-NATAL/i.test(existingCaution)
      ? ''
      : 'KWAZULU-NATAL — EXOTIC INVERTEBRATES: PERMIT REQUIRED to import an exotic invertebrate into the Province under section 104A. Section 102 requires a permit to keep protected indigenous invertebrates; other indigenous invertebrates may be kept without that permit subject to care conditions. Home keeping: NOT CHECKED YET until this species’ indigenous/protected status and any other applicable rules are confirmed.';
    const mpumalangaInvertebrateNote = /MPUMALANGA/i.test(existingCaution)
      ? ''
      : candidate.category === 'Crustaceans'
        ? 'MPUMALANGA — EXOTIC CRUSTACEANS: NOT CHECKED YET. Schedule 6 lists all exotic crustacean species, but section 34 applies to an “exotic animal”, which section 1 defines as a live vertebrate excluding fish; crustaceans are invertebrates. Section 35 and Schedule 7 apply only to the listed invertebrates (specified baboon spiders). The Schedule 6 wording and statutory definition do not align clearly, so do not state that section 34 conclusively requires a permit for ornamental shrimp or crayfish, and do not assume they are unrestricted. Written clarification from Mpumalanga Tourism and Parks Agency is needed before advising on home keeping, import or trade.'
        : 'MPUMALANGA — MOLLUSCS: Section 35 and Schedule 7 require permits for listed invertebrates; Schedule 7 lists specified baboon spiders, not the current aquarium mollusc candidates. No general home-possession permit was identified for these mollusc candidates under sections 34–35; this is not a full clearance and other rules still apply.';
    const gautengNorthWestInvertebrateNote = /GAUTENG|NORTH WEST/i.test(existingCaution)
      ? ''
      : 'GAUTENG AND NORTH WEST — Sections 44–45 of Nature Conservation Ordinance 12 of 1983 apply the exotic-animal permit rule to live exotic vertebrates and the invertebrate permit rule to Schedule 7 species (specified baboon spiders and butterflies). The current aquarium mollusc/crustacean candidates do not match Schedule 7. No general home-possession permit was identified for these candidates under those provisions; this is not a complete legal clearance. Marine invertebrates remain subject to the separate Marine Living Resources Act Regulation 55(1) check.';
    const northernCapeInvertebrateNote = /NORTHERN CAPE/i.test(existingCaution)
      ? ''
      : 'NORTHERN CAPE — WILD INVERTEBRATE HOME KEEPING: PERMIT REQUIRED. Section 1 of the Northern Cape Nature Conservation Act 9 of 2009 defines a wild animal to include any live vertebrate or invertebrate, indigenous or exotic, including animals born or kept in captivity. Section 17(1) requires a permit to keep a wild animal in captivity. Schedule 5 pet species does not list aquarium molluscs or crustaceans. Section 26(1) separately requires a permit to import, export or transport a wild animal in the Province, and section 41 requires a permit to release a live fish or other animal into an aquatic system. A national possession exemption does not remove this separate provincial captivity-permit rule.';
    const citesInvertebrateNote = /CITES 2026 — the current invertebrate research-candidate set/i.test(existingCaution)
      ? ''
      : 'CITES 2026 — the current invertebrate research-candidate set, including recorded synonyms and relevant higher taxa, was compared against Appendices I, II and III valid from 5 March 2026 in the dated batch-specific legal-screen reports. No exact species or applicable higher-taxon match was identified for this candidate in the recorded review. CITES controls international trade; check the source country of the specimen, export documentation and South African import requirements separately.';
    const marineInvertebratePermitNote = candidate.waterTypes?.includes('Marine') && !/MARINE LIVING RESOURCES ACT/i.test(existingCaution)
      ? 'SOUTH AFRICA — MARINE INVERTEBRATE PERMIT CHECK: The Marine Living Resources Act defines “fish” to include marine molluscs, crustaceans, corals, sponges and echinoderms. Regulation 55(1) requires a permit to fish for, collect, disturb, keep, control, sell or possess any invertebrate fish. For this Marine-tagged candidate, ordinary home keeping/possession is NOT CHECKED YET until DFFE confirms how the rule applies to imported, retail-sourced and captive-bred aquarium specimens and which permit authorises private home keeping. Regulation 55(1) does not itself use the words buying or importing; those activities need separate checks. Do not collect it from the sea or assume shop availability authorises possession.'
      : '';
    return { ...candidate, caution: [existingCaution, citesInvertebrateNote, limpopoNote, freeStateNote, ekurhuleniMunicipalNote, easternWesternCapeInvertebrateNote, kwaZuluNatalInvertebrateNote, mpumalangaInvertebrateNote, gautengNorthWestInvertebrateNote, northernCapeInvertebrateNote, marineInvertebratePermitNote].filter(Boolean).join(' ') };
  }
  return candidate;
}).filter(candidate => candidate.id !== 'cambarellus-diminutus').concat(FRESHWATER_FISH_RESEARCH_CANDIDATES_84, FRESHWATER_FISH_RESEARCH_CANDIDATES_90, FRESHWATER_FISH_RESEARCH_CANDIDATES_91, FRESHWATER_FISH_RESEARCH_CANDIDATES_92, FRESHWATER_FISH_RESEARCH_CANDIDATES_93, FRESHWATER_FISH_RESEARCH_CANDIDATES_95, FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_97, FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_101, FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_102, FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_103, FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_104, FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_105, ...MARINE_MOLLUSC_RESEARCH_CANDIDATES_94, ...MARINE_ANEMONE_RESEARCH_CANDIDATES_106) as CatalogueResearchCandidate[];