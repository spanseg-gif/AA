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
import { FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_106 } from './freshwater-mollusc-research-candidates-106';
import { FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_107 } from './freshwater-mollusc-research-candidates-107';
import { CATALOGUE_DETAILED_PROFILES } from './catalogue-profiles';
import batch001Markdown from '../../research/catalogue/master-intake/batch-001-organism-information.md?raw';
import batch002Markdown from '../../research/catalogue/master-intake/batch-002-organism-information.md?raw';
import researchImageCandidates from './research-image-candidates.json';
import { CORYDORAS_RESEARCH_ADDITIONS } from './corydoras-research-additions';
import { MARINE_CORAL_RESEARCH_CANDIDATES_107 } from './marine-coral-research-candidates-107';
import { MARINE_CRUSTACEAN_RESEARCH_CANDIDATES_110 } from './marine-crustacean-research-candidates-110';
import { MARINE_ECHINODERM_RESEARCH_CANDIDATES_110 } from './marine-echinoderm-research-candidates-110';
import { MARINE_CORAL_RESEARCH_CANDIDATES_108 } from './marine-coral-research-candidates-108';

export type CatalogueResearchCandidate = {
  id: string;
  commonName: string;
  scientificName: string;
  category: 'Fish' | 'Snails and molluscs' | 'Crustaceans' | 'Anemones' | 'Corals' | 'Other marine invertebrates' | 'Other freshwater invertebrates' | 'Marine plants and algae' | 'Other verified brackish organisms';
  subcategory: string;
  summary?: string;
  caution?: string;
  sourceUrl?: string;
  batch?: 1 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 83 | 84 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111;
  aliases?: string[];
  references?: string[];
  researchNotes?: string[];
  reviewedOn?: string;
  waterTypes?: ('Freshwater' | 'Brackish' | 'Marine')[];
  primaryWaterType?: 'Freshwater' | 'Brackish' | 'Marine';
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
  researchUpdateBatch?: 92 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109;
  waterTypeReferences?: string[];
  profile?: FishDetailedProfile;
  originalResearch?: string;
  status: 'Research candidate — not verified for stocking advice' | 'Researched profile — care guidance available';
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
{ id: 'clithon-corona', commonName: 'Crown Nerite', scientificName: 'Clithon corona', waterTypes: ['Freshwater'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.zobodat.at/pdf/ANNA_86B_0145-0204.pdf#page=13', 'https://www.sealifebase.ca/Ecology/SpeciesEcologySummary.php?GenusName=Clithon&SpeciesName=corona&StockCode=40042', 'https://www.researchgate.net/publication/332603564_Kerr_A_M_2013_Annotated_checklist_of_the_aquatic_snails_of_the_Mariana_Islands_Micronesia_University_of_Guam_Marine_Laboratory_Technical_Report_147_1-16'], category: 'Snails and molluscs', subcategory: 'Nerite-type snails', summary: 'Neritid snail with taxonomic and life-cycle details requiring species-specific confirmation.', caution: 'Adults are kept in freshwater and may tolerate brackish conditions. Breeding: eggs do not hatch successfully in ordinary freshwater; the larvae need a brackish-water planktonic stage before settling. This is a breeding requirement, not a reason to move adult Crown Nerites out of Freshwater. Exact larval conditions can vary and successful captive breeding should not be promised.', sourceUrl: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=537759', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Clithon_corona,_Horned_nerite_snail_from_the_Philippines_01.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Clithon_corona,_Horned_nerite_snail_from_the_Philippines_01.jpg", imageCredit: "Obsidian Soul", imageLicense: "CC0 1.0 Universal", imageNotes: "Photograph caption identifies Clithon corona; candidate attached immediately. Rights are marked CC0 on the Commons file page; final visual suitability review remains pending.", batch: 4, references: ['https://mczbase.mcz.harvard.edu/name/Clithon%20corona', 'https://www.zobodat.at/pdf/ANNA_86B_0145-0204.pdf#page=13', 'https://www.sealifebase.ca/Ecology/SpeciesEcologySummary.php?GenusName=Clithon&SpeciesName=corona&StockCode=40042', 'https://keys.lucidcentral.org/keys/v3/freshwater_molluscs/key/australian_freshwater_molluscs/Media/Html/entities/clithon_spp.htm', 'https://www.mdpi.com/2673-4133/1/1/2'], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ['Taxonomic authority data records Clithon corona (Linnaeus, 1758) as a Neritidae species occurring in brackish and freshwater habitats.', 'The ecological study cited in the Batch 56 water-type review reports Clithon corona in lower coastal streams and at stream mouths, including observations in seawater; this is habitat occurrence evidence, not proof of a complete marine life cycle.', 'A freshwater-mollusc field key describes Clithon nerites generally in lower reaches of tidal streams, with small oval egg capsules; it explicitly warns that species identification in the genus can be problematic. Treat genus-level biology as contextual, not as species-specific proof.', 'Species accounts describe free-swimming veliger larvae. Research on freshwater nerites, including Clithon corona, describes larvae being carried downstream to the sea and young snails returning upstream through estuaries; this is not a captive-breeding protocol.', 'Earlier reports from more saline settings are habitat observations, not a recommendation to transfer or maintain this species in a marine aquarium.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
{ id: 'faunus-ater', commonName: 'Black Devil Snail', scientificName: 'Faunus ater', aliases: ['Lava Snail'], waterTypes: ['Freshwater'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://du.lv/wp-content/uploads/2023/12/Acta_23_2_5_Greke.pdf#page=2', 'https://nopr.niscpr.res.in/bitstream/123456789/45162/1/IJMS%2047%2810%29%202002-2007.pdf'], category: 'Snails and molluscs', subcategory: 'Other freshwater molluscs', summary: 'A large tropical snail from lower rivers and estuaries that can live in freshwater or brackish aquariums.', caution: 'Adults can be kept in freshwater and may also tolerate brackish water. Breeding: this is an egg-laying snail; specialist aquarium references report that its free-swimming larvae need marine conditions, while the published reproductive biology remains limited. Do not imply that it will breed successfully in a normal freshwater aquarium. Keep its adult aquarium listing under Freshwater, with brackish compatibility noted; do not list it as a marine adult snail.', sourceUrl: 'https://du.lv/wp-content/uploads/2023/12/Acta_23_2_5_Greke.pdf#page=2', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Faunus_aterr.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Faunus_aterr.jpg", imageCredit: "-serwacy01-", imageLicense: "CC BY-SA 4.0", imageNotes: "Commons caption identifies Faunus ater. Attribution and ShareAlike terms recorded; final visual suitability review remains pending.", batch: 4, references: ['https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/11/app/uploads/2017/06/2011nis115-121.pdf#page=1',  'https://nopr.niscpr.res.in/bitstream/123456789/45162/1/IJMS%2047%2810%29%202002-2007.pdf'], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ['Field records describe Faunus ater from mouths and lower reaches of freshwater streams and rivers with brackish influence, including estuaries, lagoons and tidal mudflats; freshwater and slightly brackish adult habitat is documented.', 'The species is egg-laying. A free-swimming larval stage is suggested by its wide distribution, but its reproductive biology has not been studied in detail; do not present marine larval development as fully proven.', 'Adults reach around 6 cm. They feed on silt, mud and detrital material and should not be treated as dedicated algae eaters.', 'The scientific literature describes coarse-substrate grazing morphology but notes that the ecology is still incompletely understood; distinguish this from aquarium-trade feeding descriptions.', 'South African listings demonstrate local trade availability only, not local nativeness or proof of long-term compatibility with every freshwater or brackish aquarium.'], reviewedOn: '2026-12-20', status: 'Research candidate — not verified for stocking advice' },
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
{"id":"apistogramma-agassizii","commonName":"Agassiz's dwarf cichlid","scientificName":"Apistogramma agassizii","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Amazon-basin dwarf cichlid from slow tributaries, backwaters and leaf-litter habitats; clear-, black- and white-water populations occur. Males are larger and more colourful; locality-linked colour forms and trade strains should retain provenance.","caution":"Adult-size sources conflict: FishBase gives 4.35 cm standard length, while an Embrapa ornamental-fish review reports males up to about 8 cm and females 5 cm. Do not hard-code one maximum without explaining the measurement/source difference. Territorial breeding females guard eggs and fry; provide caves, cover and soft substrate. Wild water chemistry varies by locality.","sourceUrl":"https://www.seriouslyfish.com/species/apistogramma-agassizii/", references: ["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Apistogramma&speciesname=agassizii","https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1177428/1/AmazonianOrnamentalFish.pdf"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; Amazon basin.","FishBase reports pH 5–7 and hardness 0–12 dH; wild populations vary.","A 60 × 30 cm footprint is cited for a pair; larger quarters are needed for groups or multiple territories.","Cave/substrate spawner; female provides parental care. Male may need separation if female aggression becomes dangerous in a small aquarium.","FishBase reports global IUCN Least Concern, assessed 2020."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"pseudomugil-gertrudae","commonName":"Spotted blue-eye","scientificName":"Pseudomugil gertrudae","category":"Fish","subcategory":"Other freshwater fish","summary":"Small blue-eye native to northern Australia, southern New Guinea and the Aru Islands. It occupies shallow, slow or still, heavily vegetated creeks, swamps, lagoons and backwaters; populations vary geographically and some are sold with locality labels.","caution":"Delicate, peaceful and easily outcompeted by boisterous tankmates. Use a mature, stable, well-oxygenated aquarium with fine foods and plant cover; a 45 × 30 cm footprint is a cited minimum. FishBase records freshwater and brackish occurrence, but this does not mean routine brackish maintenance is required. Keep locality forms distinct where provenance is known.","sourceUrl":"https://www.seriouslyfish.com/species/pseudomugil-gertrudae", references: ["https://www.fishbase.org/summary/Pseudomugil-gertrudae.html"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; FishBase also records brackish occurrence. Do not prescribe added salt without a specific locality/husbandry basis.","FishBase maximum: 3.8 cm standard length; recorded habitat temperatures 23–30 °C and pH 5.2–6.7. Aquarium sources report broader tolerance.","Group fish; keep with similarly small, peaceful species. Fine live/frozen foods and suitably small prepared foods.","Eggs are scattered/attached among fine plants or spawning media; adults may eat eggs and fry.","FishBase reports global IUCN Least Concern, assessed 2019."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"iriatherina-werneri","commonName":"Threadfin rainbowfish","scientificName":"Iriatherina werneri","category":"Fish","subcategory":"Other freshwater fish","summary":"Threadfin rainbowfish from northern Australia and southern New Guinea, especially vegetated lagoon margins, grassy swamps and slow-flowing streams. Usually 3–4 cm in aquaria, with males developing elongated display fins.","caution":"Exceptionally peaceful and timid; its small mouth and gentle feeding behaviour make it vulnerable to food competition. Keep a group of at least five in a mature, planted aquarium around 60 cm or longer, with gentle tankmates and appropriately tiny foods. Aquarium parameters are based mainly on long-term hobby observations, not a single narrow wild-water range.","sourceUrl":"https://www.rainbowfish.angfa.org.au/rainbowfish_species/iriatherina/iriatherina_werneri.html", references: ["https://rainbowfish.angfa.org.au/rainbowfish_species/iriatherina/iriatherina_werneri.html"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; natural habitats include slow, clear streams, swamps and lagoons with dense marginal vegetation.","Common aquarium guidance: 23–28 °C, pH 6.0–7.0; ANGFA documents successful maintenance over a much wider range, illustrating variation.","Group of five or more; avoid fast, assertive community fish.","Feeds on planktonic algae/diatoms and tiny invertebrates; captive foods include Artemia nauplii, Daphnia, copepods, microworm and small floating prepared foods.","Spawns among fine-leaved plants; eggs can be collected and raised separately."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"carinotetraodon-travancoricus","commonName":"Dwarf pea puffer","scientificName":"Carinotetraodon travancoricus","category":"Fish","subcategory":"Puffers", "waterTypes":['Freshwater'],"summary":"Malabar or dwarf pea puffer, a tiny freshwater species endemic to Kerala in southern India. It inhabits sluggish, heavily vegetated inland waters and reaches about 25 mm standard length.","caution":"Not a reliably peaceful community fish: individuals may nip fins, compete poorly for food or prey on snails and small crustaceans. Needs a mature, clean aquarium, dense planting and broken sightlines. Shellfish, small snails, worms and other live/frozen foods are important; do not assume it will thrive on dry food alone. Group aggression varies, so avoid presenting one universal group size or sex ratio as guaranteed safe.","sourceUrl":"https://www.seriouslyfish.com/species/carinotetraodon-travancoricus", references: ["https://pubmed.ncbi.nlm.nih.gov/39344425/","https://www.cambridge.org/core/journals/zygote/article/abs/embryonic-development-of-the-worlds-smallest-puffer-fish-carinotetraodon-travancoricus-a-threatened-freshwater-fish-of-the-western-ghats-biodiversity-hotspot/6766B6CD122577723189D82C2310EFFF"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; Kerala, India; slow, densely vegetated inland waters.","Aquarium reference range: 22–28 °C, pH 6.8–8.0, hardness 5–25 dGH. Sensitive to deteriorating water quality.","Puffer teeth grow continuously; suitable hard-shelled foods help wear them down, alongside a varied diet.","A 2024 peer-reviewed breeding study reports batch spawning of 1–5 eggs per day, low fecundity and hatching after roughly 108–116 hours under study conditions.","The study describes the species as threatened; check current official conservation assessments before assigning a formal category."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"melanotaenia-boesemani","commonName":"Boeseman's rainbowfish","scientificName":"Melanotaenia boesemani","category":"Fish","subcategory":"Other freshwater fish","summary":"Boeseman's rainbowfish is endemic to the Ayamaru lake region and nearby lakes in West Papua, Indonesia. An active schooling rainbowfish that uses open swimming space alongside dense aquatic vegetation; adult males develop blue-and-orange colouration.","caution":"Do not recommend a small aquarium based on juvenile shop size. FishBase records up to 9 cm standard length and Seriously Fish recommends a long footprint around 120 × 30 cm; keep a proper group. Global IUCN status is Endangered (2019), so favour traceable captive-bred stock and do not imply wild collection is conservation-neutral.","sourceUrl":"https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Melanotaenia&SpeciesName=boesemani&pda=1&sps=", references: ["https://www.seriouslyfish.com/species/melanotaenia-boesemani","https://fluvalaquatics.com/uk/wp-content/uploads/2024/01/Species-Spotlight_Boesmani-Rainbow_EN.pdf"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; restricted natural range in the Ajamaru/Aitinjo lake region of West Papua.","FishBase: maximum 9 cm standard length; pH 7–8, hardness 9–19 dH; group of five or more. Fluval gives 24–27 °C, pH 7–8 and 8–20 dH.","Active swimmer; use a long aquarium with open swimming lanes and planted margins. A 120 cm footprint is recommended by Seriously Fish.","Generally peaceful with robust, similarly sized fish; very small or timid tankmates may be intimidated.","Global IUCN status: Endangered, assessed 4 December 2019. Captive-bred sourcing is prudent."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"boraras-maculatus","commonName":"Dwarf rasbora","scientificName":"Boraras maculatus","category":"Fish","subcategory":"Rasboras","summary":"Dwarf rasbora (also called pygmy rasbora), a miniature schooling cyprinid from the Malay Peninsula and Sumatra. It favours quiet, acidic forest streams and shaded, vegetated freshwater habitats.","caution":"Adults are only about 2–2.5 cm standard length, but still need swimming space and a group; a 45 × 30 cm footprint is a cited minimum. Use a mature, stable, gently filtered aquarium, small foods and peaceful tankmates. Singapore's local conservation listing must not be mistaken for a global IUCN category.","sourceUrl":"https://www.seriouslyfish.com/species/boraras-maculatus", references: ["https://www.nparks.gov.sg/florafaunaweb/fauna/2/8/284","https://www.fishbase.org/summary/Boraras-maculatus.html"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; Malay Peninsula and Sumatra; quiet, acidic forest streams.","SeriousFish recommends at least a 45 × 30 cm base; low flow, dense planting, floating cover and dimmer light suit its habitat.","Keep in a group; tiny live/frozen foods and appropriately sized prepared foods are needed.","NParks records the species as rare and Critically Endangered in Singapore's 2008 Red Data Book; this is a local assessment, not a global IUCN assessment."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
{"id":"nannostomus-beckfordi","commonName":"Beckford's pencilfish","scientificName":"Nannostomus beckfordi","category":"Fish","subcategory":"Other freshwater fish","summary":"Beckford's pencilfish, a widespread northern South American species from Guyana, Suriname, French Guiana, parts of the Amazon drainage and the Orinoco region. It inhabits sluggish tributaries, small rivers and swampy, vegetated waters with woody structure and leaf litter.","caution":"Can reach about 6.5 cm standard length. Keep a social group in a covered, planted aquarium; males display and spar, so provide visual breaks and adequate space. It is less demanding than many pencilfish, but its small mouth and feeding zone mean tiny foods and peaceful tankmates are important.","sourceUrl":"https://www.seriouslyfish.com/species/nannostomus-beckfordi", references: ["https://www.fishbase.se/summary/Nannostomus-beckfordi.html"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; northern South America.","Seriously Fish gives a minimum base of about 45 × 30 cm and maximum size around 65 mm standard length.","Natural habitat: sluggish tributaries, small rivers and swampy waters with dense plants, submerged wood and leaf litter.","Many aquarium specimens are commercially farmed; wild populations show locality-linked colour variation. Preserve locality information where available.","Micropredator; offer small live/frozen invertebrates and suitably sized prepared foods. Males establish display territories."], "reviewedOn":"2026-12-19", "batch":6,"status":"Research candidate — not verified for stocking advice"},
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
  waterTypes: ["Freshwater"],
  researchNotes: ["Water type: Freshwater-capable and brackish-compatible. Seriously Fish confirms it can be maintained in freshwater, while TF&A recommends brackish for adults. Keep Freshwater as the sole primary catalogue category and do not duplicate in Brackish Water."],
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
{"id":"brachygobius-sp","commonName":"Bumblebee goby (unidentified species)","scientificName":"Brachygobius sp.","category":"Fish","subcategory":"Gobies","summary":"Bumblebee goby, a small freshwater/brackish goby from western Borneo and nearby Natuna Islands in Indonesia. It inhabits lowland coastal streams, mangroves, estuaries and tidal creeks; some populations also occur in peat-swamp blackwater.","caution":"FishBase reports up to 4.2 cm total length. Bumblebee gobies are frequently misidentified; B. doriae is often confused with B. sabanus, B. nunus and B. xanthozona. Use a species-specific setup with small live/frozen foods, soft substrate and cover; it can be territorial and is often a poor community fish. Do not apply one salinity value to every population: freshwater and brackish occurrence are both documented.","sourceUrl":"https://www.seriouslyfish.com/species/brachygobius-doriae", references: ["https://www.seriouslyfish.com/species/brachygobius-doriae","https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=458&genusname=Brachygobius&speciesname=doriae","https://www.practicalfishkeeping.co.uk/fishkeeping-answers/how-do-i-set-up-for-these-gobies/"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Water types: freshwater and brackish; western Borneo and Natuna Islands, Indonesia.","Maximum 4.2 cm total length; pH around 8, hardness 9–19 dH in FishBase.","Lowland coastal streams, mangroves, estuaries, tidal creeks; some peat-swamp populations in highly acidic blackwater.","Species identification difficult; often confused with B. sabanus, B. nunus and B. xanthozona. B. xanthozona is extremely rare and often misapplied in aquarium trade.","Small live/frozen foods important; group keeping can work but males/territories need cover; species-specific setup preferred.","Global IUCN Least Concern, assessed 28 August 2018."], reviewedOn: '2026-12-19', "batch":11,"status":"Research candidate — not verified for stocking advice"},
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
{"id":"guianacara-dacrya","commonName":"Dacrya acara","scientificName":"Guianacara dacrya","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Dacrya acara, a freshwater Guianan cichlid described from tributaries of the Essequibo River and Rio Branco drainage in Guyana and northern Brazil. It inhabits clear-water streams with moderate current and seasonally flooded lagoons, usually over sand near large rocks.","caution":"Can reach about 12 cm standard length. Diagnostic markings are subtle: an infraorbital stripe fades across the cheek in adults and the midlateral bar is thin. It is a benthopelagic cichlid from well-oxygenated, low-conductivity waters; avoid assuming the same chemistry as all Guianacara. Global IUCN status Least Concern (2020).","sourceUrl":"https://www.fishbase.net.br/Fieldguide/FieldGuideSummary.php?GenusName=Guianacara&SpeciesName=dacrya&pda=1&sps=", references: ["https://www.cichlidae.com/reference.php?id=3221","https://www.fishbase.net.br/Fieldguide/FieldGuideSummary.php?GenusName=Guianacara&SpeciesName=dacrya&pda=1&sps="], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; Guyana and northern Brazil, Essequibo, Takutu and Ireng/Rio Branco drainage.","Maximum 11.98 cm standard length; IUCN Least Concern, assessed 18 November 2020.","Clear-water streams with moderate current; seasonally flooded lagoons in Rupununi savannas; sandy substrate with large rocks and leaf litter.","Collected water: 24.8–28.5 °C, dissolved oxygen 5.3–6.56 mg/L, conductivity 27.1–34.5 µS.","Distinctive infraorbital stripe fades across cheek in adults; thin midlateral bar and white dorsal-fin spots help distinguish from congeners.","Preserve locality; do not confuse with G. owroewefi or G. sphenozona."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"guianacara-owroewefi","commonName":"Owroewefi acara","scientificName":"Guianacara owroewefi","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Owroewefi acara, a freshwater Guianan cichlid from the Marowijne, Saramacca and Coppename basins in Suriname and the Marowijne basin in French Guiana. It inhabits river zones near cascades as well as quiet, shallow, sunny waters.","caution":"FishBase reports up to 10.7 cm standard length. It feeds on small invertebrates and spawns in rock crevices; males defend the nest and parental care can continue for 1–3 months. Keep a suitable pair/group with rocky structure and hiding places. Global IUCN status Least Concern (2020).","sourceUrl":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Guianacara&SpeciesName=owroewefi&pda=1&sps=", references: ["https://www.fishbase.org/summary/47058","https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=60223"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; Marowijne, Suriname, Saramacca and Coppename basins, plus Marowijne in French Guiana.","Maximum 10.7 cm standard length; IUCN Least Concern, assessed 28 December 2020.","River habitats around cascades and quiet, shallow sunny water; small invertebrate feeder.","Spawning in rock crevices; male defends nest; parental food supply/protection reported for 1–3 months.","Keep locality and species identity distinct from G. dacrya, G. sphenozona and G. oelemariensis."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"guianacara-sphenozona","commonName":"Sphenozona acara","scientificName":"Guianacara sphenozona","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Sphenozona acara, a freshwater Guianan cichlid from the Sipaliwini and middle Corantijn drainages in Suriname, with possible occurrence in the Essequibo basin of Guyana. It is one of several closely related Guianacara species with overlapping regional distributions.","caution":"FishBase reports up to 8.5 cm standard length. The species is distinct from G. dacrya and G. owroewefi; identification relies on detailed head markings, midlateral spot/bar position and dorsal-fin characters. Species-specific aquarium care data are limited, so use general Guianacara husbandry only as provisional guidance. Global IUCN status Least Concern (2020).","sourceUrl":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=740&genusname=Guianacara&speciesname=sphenozona", references: ["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=740&genusname=Guianacara&speciesname=sphenozona","https://www.fishbase.se/identification/SpeciesList.php?genus=Guianacara"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; Sipaliwini and middle Corantijn drainages, Suriname; possible Essequibo occurrence in Guyana.","Maximum 8.5 cm standard length; IUCN Least Concern, assessed 28 December 2020.","Guianacara identification requires diagnostic characters; sphenozona differs from G. dacrya and G. owroewefi in infraorbital stripe and midlateral marking.","Species-specific temperature, pH, diet and captive breeding data were not recovered in this pass.","Keep as a valid distinct species; avoid merging with G. dacrya or G. owroewefi."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"gymnocorymbus-ternetzi","commonName":"Black skirt tetra","scientificName":"Gymnocorymbus ternetzi","aliases":["GloFish tetra","fluorescent tetra","GloFish long-fin tetra","long-fin fluorescent tetra"],"category":"Fish","subcategory":"Tetras","summary":"Black skirt tetra (black widow tetra), a freshwater characin from the Paraguay and Guaporé river basins in South America. It is a hardy, captive-bred shoaling fish; long-finned and pale/golden varieties are ornamental forms of the same species.","caution":"Reaches about 6 cm standard length. Fin-nipping can occur when kept in undersized groups; Seriously Fish recommends at least 12 to contain squabbling within the shoal. Use 20–26 °C, pH 6–7 and 5–20 dGH. Avoid artificially dyed specimens, which are subjected to stressful procedures and may have reduced welfare.","sourceUrl":"https://www.seriouslyfish.com/species/gymnocorymbus-ternetzi", references: ["https://www.seriouslyfish.com/species/gymnocorymbus-ternetzi"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; Paraguay and Guaporé river basins, South America.","Maximum around 6 cm standard length; 20–26 °C, pH 6–7, hardness 5–20 dGH.","Peaceful, lively shoaler; group of at least 12 reduces fin-nipping and keeps squabbling within the group.","Omnivorous; flakes/granules plus Daphnia, bloodworm and other small live/frozen foods.","Egg scatterer; adults eat eggs, so remove after spawning; eggs hatch in 18–36 hours.","Long-finned, golden/leucistic and artificially dyed forms occur; avoid dyed fish.","GloFish fluorescent lines are genetically modified colour forms of this same species, not separate species. Record regular-fin and long-fin forms as variants; documented colours include green, orange, pink, red, purple and blue.","GloFish tetra and long-fin tetra are the same species; long-fin differs in fin length, not species identity."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"gymnogeophagus-caaguazuensis","commonName":"Caaguazú eartheater","scientificName":"Gymnogeophagus caaguazuensis","category":"Fish","subcategory":"Cichlids", "waterTypes":['Freshwater'],"summary":"Caaguazú eartheater, a small freshwater cichlid known only from Paraguay, described from the lower Rio Paraguay drainage in Caaguazú province. It inhabits small rivulets with bare sandy bottoms among rocks; seasonal flow may be strong in the rainy season and pools nearly stagnant in the dry season.","caution":"Maximum about 8.63 cm standard length, one of the smallest Gymnogeophagus. It is Endangered globally (2020) and has a very restricted range; do not recommend wild collection. It is a larvophile maternal mouthbrooder: eggs are laid on stones and guarded until hatching, then the female incubates larvae in her mouth. Water at the type locality was 24.2 °C and pH 7.9 in February; do not impose generic tropical cichlid parameters.","sourceUrl":"https://www.fishbase.org/summary/64523", references: ["https://www.fishbase.org/summary/64523","https://www.aquariumglaser.de/en/25-perchlike-fishes/gymnogeophagus-caaguazuensis-4/"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; Paraguay only, lower Rio Paraguay drainage in Caaguazú province.","Maximum 8.63 cm standard length; global IUCN Endangered, assessed 16 December 2020.","Bare sandy bottoms among rocks in small rivulets; strong current in rainy season, stagnant pools/ponds in dry season.","Type-locality February water: 24.2 °C, pH 7.9, conductivity 240 µS.","Larvophile maternal mouthbrooder: eggs deposited/guarded on stones until hatch, then female incubates larvae in mouth.","Conservation-sensitive, highly restricted range; captive-bred provenance only."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"gymnothorax-polyuranodon","commonName":"Freshwater moray","scientificName":"Gymnothorax polyuranodon","category":"Fish","subcategory":"Moray eels","summary":"Freshwater moray, a large Indo-West Pacific eel found in freshwater streams, estuaries and marine habitats, often in lower stream reaches within 20–30 km of the coast. Field studies show adults and juveniles occupy freshwater and mildly brackish habitats year-round; one elver record was from marine salinity.","caution":"Can reach at least 90 cm. It is a nocturnal predator of fish and invertebrates, not a typical aquarium eel. Its life cycle and reproduction remain poorly understood, and aquarium husbandry evidence is sparse. Requires a very large, escape-proof, specialised system with robust filtration and appropriately sized meaty foods; it will eat tankmates. Do not recommend it for ordinary home aquaria.","sourceUrl":"https://australian.museum/learn/animals/fishes/freshwater-moray-gymnothorax-polyuranodon-bleeker-1853/", references: ["https://pubmed.ncbi.nlm.nih.gov/21722111/","https://australian.museum/learn/animals/fishes/freshwater-moray-gymnothorax-polyuranodon-bleeker-1853/","https://fishesofaustralia.net.au/Home/species/3814"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Water types: freshwater and mildly brackish adult habitats; elver record from marine salinity. Do not assume a full marine phase for adults.","At least 90 cm total length; some documented aquarium individuals 65–73.5 cm TL.","2011 field study analysed 36 records: 81% from freshwater streams; adults inhabit freshwater year-round; elver record from estuary at salinity 33.4.","Nocturnal predator eating fish, crabs, shrimp and other invertebrates.","Lower reaches of freshwater streams and estuaries; in Australia limited to northern Queensland streams; wider range Indo-West Pacific.","Large escape-prone eel; specialist, very large aquarium only; species-specific captive care/reproduction remains poorly documented."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"gyrinocheilus-aymonieri","commonName":"Chinese algae eater (sucking loach)","scientificName":"Gyrinocheilus aymonieri","category":"Fish","subcategory":"Other freshwater fish","summary":"Sucking loach, widely sold as Chinese or Indian algae eater, but native to Cambodia, Thailand, Laos and Vietnam—not China or India. It inhabits flowing streams and tributaries with boulders, gravel, sand and submerged wood, grazing on biofilm.","caution":"Can reach 28 cm standard length and live more than 15 years; Seriously Fish recommends a base around 150 × 45 cm. Adults become territorial and may attach to other fish to rasp their protective slime coat, causing wounds and stress. It is not a suitable general community 'cleaner' fish; keep singly in most home aquaria and plan for adult size.","sourceUrl":"https://www.seriouslyfish.com/species/gyrinocheilus-aymonieri", references: ["https://www.seriouslyfish.com/species/gyrinocheilus-aymonieri","https://www.fishkeeping.co.uk/modules/caresheets/caresheet.php?caresheetID=126"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; Mae Klong, Chao Phraya, Mekong and Dong Nai basins in Thailand, Laos, Cambodia and Vietnam.","Maximum 280 mm standard length; base 150 × 45 cm; 22–26 °C, pH 6–8, hardness 2–20 dGH.","Stream grazer on biofilm over rocks, gravel, sand and submerged wood.","Long-lived (>15 years); adults territorial and largely unsuitable for general community tanks.","May attach to other fish and rasp their slime coat, causing injury; especially risky for slow, flat-bodied or bottom-dwelling tankmates.","Trade names Chinese/Indian algae eater are geographic misnomers; not native to China or India."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
{"id":"haludaria-fasciata","commonName":"Melon barb","scientificName":"Haludaria fasciata (supplier historical labels include Puntius fasciatus)","category":"Fish","subcategory":"Barbs","summary":"Melon barb, a small freshwater cyprinid endemic to the Western Ghats of southern India, from Goa and Karnataka through Kerala to Tamil Nadu. It occurs in hill streams, rivers, irrigation canals, ponds and lakes, preferring shallow, quieter zones with submerged vegetation or leaf litter.","caution":"Reaches about 7 cm standard length. Keep a group of at least 8–10 in a base around 90 × 30 cm; it is peaceful but a vigorous feeder and may outcompete timid fish. Colour and bar patterns vary geographically, and the taxonomic status of some populations remains unresolved; do not mix locality forms casually. Accepted name Haludaria fasciata; historical supplier labels include Puntius fasciatus.","sourceUrl":"https://www.seriouslyfish.com/species/haludaria-fasciata", references: ["https://www.seriouslyfish.com/species/haludaria-fasciata","https://www.aquariumglaser.de/en/fisharchive/haludaria-fasciata-formerly-barbus-fasciatus-b-melanampyx/"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Freshwater; endemic Western Ghats, India: Goa, Karnataka, Kerala and Tamil Nadu.","Maximum 70 mm standard length; base 90 × 30 cm; 22–26 °C, pH 6–7.5, hardness 2–10 dGH.","Shallow quiet zones in streams, rivers, ponds, lakes and canals; vegetation/leaf litter cover.","Peaceful schooling fish; group 8–10; vigorous feeder may outcompete timid tankmates.","Colour/bar pattern varies by locality; genetic differences likely and hybridisation may already have occurred in trade.","Historical combinations include Barbus/Puntius fasciatus; accepted name Haludaria fasciata."], reviewedOn: '2026-12-19', "batch":13,"status":"Research candidate — not verified for stocking advice"},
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
{ id: 'za-marine-strombus-mutabilis',  scientificName: 'Strombus mutabilis', aliases: ['Strombus mutabilis', 'Mutable conch', 'Maculastrombus mutabilis'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Strombus+mutabilis'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'A 2015 South African marine-aquarium forum thread identifies this as a likely local Strombus; the identification and accepted genus require current taxonomic checking.',  sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Strombus_mutabilis_%289274040516%29.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Strombus_mutabilis_(9274040516).jpg", imageCredit: "Harry Rose (Macleay Grass Man)", imageLicense: "CC BY 2.0", imageNotes: "Commons file identifies Strombus mutabilis; accepted name reconciliation and final visual suitability review remain pending.", batch: 14,    
      caution: "Natural-history evidence supports an algae-feeding stromb, but there is no dependable species-specific aquarium temperature, minimum volume, feeding schedule or long-term survival record. Treat the local aquarium observation as anecdotal.",
      researchNotes: ["CIESM reports size up to about 35 mm, sheltered back-reef habitat, algae feeding and planktotrophic larvae.","The South African forum contributor reported local specimens grazing hair algae on seagrass and macroalgae without damaging the plants; this is anecdotal, not a controlled trial or independently confirmed local identification.","Taxonomy is not aligned across sources: CIESM uses Strombus mutabilis and lists Canarium mutabile, while GBIF/Catalogue of Life in the existing record accepts Maculastrombus mutabilis. Retain current ID and make variants searchable pending reconciliation.","No species-specific captive survival, breeding or numeric care targets found."],
      references: ["https://www.ciesm.org/atlas/Strombusmutabilis.html","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/","https://www.vliz.be/imisdocs/publications/391449.pdf#page=494","https://www.sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Strombus&SpeciesName=mutabilis&pda=&sps="], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Variable stromb",},
{ id: 'za-marine-diloma-sinensis',  scientificName: 'Diloma sinensis',  waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails',   sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14,    
      aliases: ["Oxystele sinensis","Diloma sinensis","Trochus sinensis"],
      summary: "South African intertidal top shell on rocky shores, often in wave-exposed splash-zone habitat. Shell references report roughly 15–26 mm; sources describe grazing on microalgae and rock biofilm.",
      caution: "Field ecology supports a rocky-shore grazer, not a proven tropical reef-aquarium species. No dependable captive temperature, feeding schedule, minimum volume or long-term survival data found.",
      researchNotes: ["NCBI Taxonomy lists Oxystele sinensis as the current name and Diloma sinensis as a synonym; the existing ID is retained and both names remain searchable.","South African vetigastropod catalogue records it along the coast from Mbashe to the Cape Peninsula in the intertidal zone.","Jeffreys Bay Shell Museum reports about 15–26 mm, rocky often wave-exposed intertidal habitat and grazing on microalgae and biofilm.","Separate sexes and external spawning are reported; this does not establish captive breeding or a suitable aquarium temperature.","No species-specific long-term home-aquarium maintenance evidence found."],
      references: ["https://jeffreysbayshellmuseum.wordpress.com/2025/06/13/diloma-sinensis-oxystele-sinensis-an-overview/","https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=336182","https://www.biotaxa.org/Zootaxa/article/download/zootaxa.4049.1.1/53929#page=59","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Rosy-base top shell",},
{ id: 'za-marine-monodonta-australis',  scientificName: 'Monodonta australis', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'Listed in a South African marine-snail discussion among potential algae-grazing species.',  sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14,    
      caution: "These are wild Transkei observations, not an aquarium breeding calendar or care guide. No species-specific captive survival, water range, tank size or feeding schedule is established.",
      researchNotes: ["Lasiak (1987) records Monodonta australis on the upper littoral of the Transkei coast, specimens 13–30 mm, with an approximately even male/female ratio.","In the 1982–83 field study, spawning occurred February–June; gonadal development increased with rising sea temperature and there was a short inactive winter period.","The study identifies trochids as intertidal grazers but does not quantify a species-specific aquarium diet or captive husbandry.","Do not convert the local seasonal reproductive cycle into a universal captive spawning schedule."],
      references: ["https://mpaforum.org.za/wp-content/uploads/2016/08/Pondoland-MPA-Lesiak-1987.pdf#page=1","https://marinebiodiversity.org.bd/species/monodonta-australis/","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Southern top shell",},
{ id: 'za-marine-turbo-coronatus',  scientificName: 'Turbo coronatus',  waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Turbo+coronatus'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails',   sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14,    
      aliases: ["Lunella coronata","Turbo coronatus","Crowned Moon Turban","Crowned Turbo Snail"],
      summary: "Indo-Pacific crowned turban snail, about 40–55 mm across in aquarium and natural-history sources. Grazes hair algae, film algae, diatoms and some turf/complex algae on rock and glass.",
      caution: "A strong, heavy grazer that can shift loose rocks or coral frags. Retailer water targets are guidance, not controlled tolerance limits; secure aquascaping and provide enough natural algae.",
      researchNotes: ["BiSMaL recognises Lunella coronata as the accepted name and lists Turbo coronatus as a synonym; existing record ID retained to avoid a duplicate.","NEMESIS reports a native range from the Red Sea and South Africa east to Japan, Korea and Indonesia; rocky/gravelly intertidal habitat; herbivorous feeding on attached algae and plant detritus; shell diameter up to about 55 mm.","Reef Cleaners reports about 40 mm, grazing hair algae, film algae, diatoms and some turf/complex macroalgae on rocks and glass; warns it can move loose objects and recommends edible filamentous macroalgae or seaweed sheets if natural food is insufficient.","Interaquaristik gives 34–35 PSU, pH 8.1–8.4, 23–27°C and a 60 cm tank length. These are retailer care targets, not controlled physiological limits.","NEMESIS reports separate sexes, external fertilisation, gelatinous egg masses and planktotrophic larvae; no home-aquarium larval-rearing protocol found."],
      references: ["https://invasions.si.edu/nemesis/species_summary/-188","https://www.reefcleaners.org/crown-turban-snail?Itemid=286","https://www.godac.jamstec.go.jp/bismal/e/view/9023605","https://www.interaquaristik.de/tiere/meerwasser/niedere-tiere/meerwasser-schnecken/kronenturbanschnecke-lunella-coronata/a-87454"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      
      commonName: "Crowned turban snail",
      profile: {"identification":"Heavy, turban-shaped shell with flattened sculptured whorls; reported shell diameter about 40–55 mm. Accepted name Lunella coronata; Turbo coronatus is a synonym.","origin":"Indo-Pacific, from the Red Sea and East Africa to South Africa and eastward through the Indo-Pacific.","habitat":"Rocky and gravelly intertidal shores and shallow reef surfaces.","aquariumRequirements":"Mature, stable marine aquarium with abundant grazing surfaces. Secure rockwork and coral frags because the snail is heavy and can move loose objects. One retailer suggests a tank at least 60 cm long; this is guidance, not a universal biological minimum.","substrate":"Rock, live rock and glass for grazing; stable rockwork and crevices for shelter.","filtration":"Stable, well-oxygenated marine water and mature biological filtration.","lighting":"Normal marine day-night cycle; sufficient light to support natural algal growth.","waterParameters":"One aquarium retailer lists salinity 34–35 PSU and pH 8.1–8.4; these are trade targets, not controlled tolerance limits.","temperature":"One aquarium retailer lists 23–27°C; treat as guidance, not a proven physiological tolerance range.","feeding":"Grazes hair algae, film algae, diatoms and some turf/complex algae, including some Caulerpa and Dictyota. If natural growth is insufficient, provide edible filamentous macroalgae or seaweed sheets. No fixed daily ration established.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid pufferfish, triggerfish and shell-crushing crabs; protect loose coral frags and unstable rockwork.","commonProblems":"Starvation in algae-poor aquaria; dislodging loose rock or coral frags; confusion with other turban snails sold under generic names.","communitySuitability":{"verdict":"Suitable with monitoring","reason":"Multiple aquarium sources describe successful algae grazing, but adult size, food demand and strength require a mature tank and secure aquascaping."},"reproduction":{"breedingConditions":"Separate sexes and external fertilisation are reported; no repeatable home-aquarium spawning and larval-rearing protocol established.","eggsOrYoung":"Eggs are laid in gelatinous masses; larvae are planktotrophic in natural-history accounts.","parentalCare":"No parental care reported."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium feeding sources available. Temperature, salinity and tank length are retailer guidance rather than experimental limits."},
    
      status: "Researched profile — care guidance available",
    },
{ id: 'za-marine-stomatella-rosacea',  scientificName: 'Stomatella rosacea', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'Listed in a South African marine-snail discussion among small gastropods of aquarium interest.',  sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14,    
      caution: "Do not copy algae-grazing or reef-safe claims from other Stomatella species. No species-specific aquarium diet, long-term survival or breeding evidence found.",
      researchNotes: ["Harvard MCZbase, using WoRMS authority data, recognises Stomatella rosacea (Pease, 1868) as a marine gastropod.","Hardy's Internet Guide reports shell size around 6–12 mm and localities in the Marquesas and Wallis and Futuna.","No species-specific diet, habitat microzone, captive survival, breeding or reef-safety evidence established; do not infer behaviour from Stomatella auricula."],
      references: ["https://mczbase.mcz.harvard.edu/name/Stomatella%2Brosacea","https://conchology.be/?family=TROCHIDAE+STOMATELLINAE&fullspecies=rosacea&shellID=55744&t=263","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Rosy Stomatella",},
{ id: 'za-marine-trochus-nigropunctatus',  scientificName: 'Trochus nigropunctatus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'Listed in a South African marine-snail discussion as a potential grazing gastropod.',  sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Naturalis_Biodiversity_Center_-_RMNH.MOL.143595_-_Trochus_nigropunctatus_Reeve,_1861_-_Trochidae_-_Mollusc_shell.jpeg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Naturalis_Biodiversity_Center_-_RMNH.MOL.143595_-_Trochus_nigropunctatus_Reeve,_1861_-_Trochidae_-_Mollusc_shell.jpeg", imageCredit: "Naturalis Biodiversity Center / Wikimedia Commons", imageLicense: "CC0 1.0", imageNotes: "Naturalis preserved-shell specimen. Commons file page records CC0 1.0 and requests source mention as Naturalis Biodiversity Center/Wikimedia Commons; final visual suitability review remains pending.", batch: 14,    
      caution: "Local range and shell size are documented, but species-specific diet, temperature range, aquarium survival and reef compatibility are not. Do not assume generic Trochus care applies.",
      researchNotes: ["Hardy's Internet Guide records East London to Mozambique and shell size 20–80 mm.","COPEPEDIA links the taxon to WoRMS Aphia 0216348 and lists it as accepted; retrieved sources disagree on the authority year.","No specific feeding, reproduction or captive-care evidence found. A preserved-shell image is not evidence of aquarium suitability."],
      references: ["https://www.conchology.be/?family=TROCHIDAE+TROCHINAE&fullspecies=Trochus+nigropunctatus&shellID=11143&t=263","https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4089464/","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Black-spotted top shell",},
{ id: 'za-marine-trochus-cariniferus',  scientificName: 'Trochus cariniferus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'Listed in a South African marine-snail discussion as a potential grazing gastropod.',  sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14,    
      caution: "Species-specific diet, breeding, temperature range and captive survival remain unverified. Do not apply care values from other Trochus species.",
      researchNotes: ["Hardy's Internet Guide records Durban through East Africa and the Indian Ocean, shell size 10–30 mm.","The guide lists Infundibulum baccatus as a synonym; COPEPEDIA links the species to WoRMS Aphia 0216340 and marks the name accepted.","No species-specific diet, microhabitat, reproductive biology or aquarium-survival evidence was established."],
      references: ["https://www.conchology.be/?family=TROCHIDAE+TROCHINAE&fullspecies=Trochus+cariniferus&shellID=14271&t=263","https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4089458/","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Ridged top shell",},
{ id: 'za-marine-diloma-tabularis',  scientificName: 'Diloma tabularis',  waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails',   sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14,    
      aliases: ["Oxystele tabularis","Diloma tabularis","Diloma tabulare","Trochus (Oxystele) tabularis"],
      summary: "South African intertidal trochid grazer, abundant across the Transkei shore in a field study. Specimens measured about 7–16 mm across; spawning was intermittent through the year, with activity increasing during part of the study.",
      caution: "Wild intertidal biology does not establish tropical aquarium suitability. No species-specific captive temperature, tank size, feeding schedule or long-term survival data found.",
      researchNotes: ["Taxonomic sources in the existing record recognise Oxystele tabularis (Krauss, 1848); Diloma tabulare is an earlier combination. Existing ID retained and older names remain searchable.","Lasiak (1987) records it as abundant throughout the Transkei intertidal zone and a conspicuous intertidal trochid grazer.","The study examined specimens 7–16 mm across and found approximately equal numbers of males and females.","Spawning was asynchronous and intermittent; activity was more intense between April and September. This is a local 1982–83 wild-population observation, not a captive schedule.","No aquarium suitability or reef-safety conclusion is established."],
      references: ["https://mpaforum.org.za/wp-content/uploads/2016/08/Pondoland-MPA-Lesiak-1987.pdf#page=1","https://www.marinespecies.org/aphia.php?p=taxlist&tName=Diloma","https://www.biotaxa.org/Zootaxa/article/download/zootaxa.4049.1.1/53929#page=59"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Tabular top shell",},
{ id: 'za-marine-nerita-albicilla', commonName: 'Oxpalate nerite', scientificName: 'Nerita albicilla', aliases: ['Nerita albicilla', 'White-mouth nerite'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://conchsoc.org/sites/default/files/MolluscWorld/MolluscWorld_5.pdf#page=10'], category: 'Snails and molluscs', subcategory: 'Reef-associated snails', summary: 'A small Indo-West Pacific intertidal nerite found on rocky shores, platforms, pools and crevices. Aquarium references describe it as an algae grazer, but field evidence also places it in shallow, variable shore conditions.', caution: 'Research update only; not stocking or collection approval. Aquarium sources describe algae grazing, but its intertidal ecology and sensitivity to salinity shifts mean acclimation and stable marine salinity matter. Provide natural film/attached algae; supplement with suitable marine algae food only if grazing is insufficient. Do not claim universal reef safety, a guaranteed algae-cleaning capacity, or a fixed tank-size requirement from single-source advice. South African home keeping remains NOT CHECKED YET pending applicable permit clarification; do not collect wild specimens based on this profile.', sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Nerita_albicilla_%289274058332%29.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Nerita_albicilla_(9274058332).jpg", imageCredit: "Harry Rose (Macleay Grass Man)", imageLicense: "CC BY 2.0", imageNotes: "Commons file identifies Nerita albicilla; final visual suitability review remains pending.", batch: 14, references: ['https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nerita+albicilla', 'https://www.reeflex.net/tiere/2195_Nerita_albicilla.htm', 'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=3855', 'https://www.surg.org.au/species/nerita-albicilla-linnaeus-1758/', 'https://www.sealifebase.org/summary/Nerita-albicilla.html', 'https://www.conchsoc.org/sites/default/files/MolluscWorld/MolluscWorld_5.pdf#page=10', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf'], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ['SeaLifeBase reports a marine, benthic Indo-Pacific species with a recorded depth range of 0–7 m and maximum shell height of about 3.5 cm.', 'It is reported from rocky shores, upper/mid-tidal pools, damp or submerged rocks and crevices, sometimes among exposed-shore mussel beds.', 'SeaLifeBase records a mixed plants/detritus-and-animal feeding category; do not simplify this to an exclusively algae-grazing diet.', 'The South African field account discusses Nerita textilis separately and does not verify N. albicilla as a South African native record; keep the forum\'s local identification provisional.', 'No captive-care, reef-safety or tropical-temperature recommendation is established by the ecological records.', 'WoRMS recognises Nerita albicilla Linnaeus, 1758 as the accepted name (AphiaID 216254). Alternate representation Nerita (Theliostyla) albicilla is recorded as a synonym/alternate form; additional names in Reeflex include Nerita asinina, N. fasciata, N. imperfecta, N. ustulata and N. venusta. Retain these as taxonomic search aliases only where verified; do not treat every unavailable historical name as a valid accepted synonym.', 'Reeflex reports an aquarium profile of 2–2.5 cm, algae diet, intertidal and rocky-shore habitat, and a suggested 50 L aquarium. The Solitary Islands Underwater Research Group reports common shell height around 16 mm and a maximum of 24 mm. Saltcorner gives a larger size estimate of 4 cm; retain this as a conflicting upper report, not the typical size. Do not hard-code 50 L as a universal minimum because it is a single-source aquarium recommendation.', 'Saltcorner describes grazing on filamentous algae, cyanobacteria, diatoms and film algae, with dried seaweed/nori or vegetable-based tablet food as a possible supplement when natural algae is inadequate. It also warns of sensitivity to salinity changes. Reeflex describes the species as algivorous. The ecological SeaLifeBase record is broader and includes detritus/animal material; the exact captive diet is therefore not proven to be exclusively algae.', 'The species occupies shallow intertidal rocky shores, tide pools and mangrove-associated habitat, with exposure and changing shore conditions. This ecological context is important: do not infer that it is automatically suited to every tropical reef tank or to abrupt salinity change.', 'Pre-update duplicate check: accepted name Nerita albicilla and alternate name Nerita (Theliostyla) albicilla were matched to the existing canonical record za-marine-nerita-albicilla. No new catalogue entry was created. Existing alias Nerita albicilla retained; avoid creating a second species record under Ox-palate/Ox-tongue common-name variants.', 'Pre-update legal screen: checked the AA legal-exclusion register and the official Marine TOPS Notice 476/2017 text for Nerita; no exact Nerita listing was found in the Gazette text. This is not a full legal clearance or proof that all provincial/municipal rules are satisfied. MLRA Regulation 55(1) and the DFFE marine-invertebrate home-possession interpretation remain unresolved; home keeping stays NOT CHECKED YET. Do not collect or trade wild specimens on the strength of this screen.'], reviewedOn: '2026-12-31', researchUpdateBatch: 92, status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-cerithium-citrinum',  scientificName: 'Cerithium citrinum', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?id=216692&p=taxdetails'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'Listed in a South African marine-snail discussion as a small marine gastropod of aquarium interest.',  sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Cerithium_citrinum_001.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Cerithium_citrinum_001.jpg", imageCredit: "H. Zell (Llez)", imageLicense: "CC BY-SA 3.0; also offered under GFDL 1.2+", imageNotes: "Commons file identifies Cerithium citrinum and describes a juvenile shell. Retain ShareAlike attribution; final visual suitability review remains pending.", batch: 14,    
      caution: "The Smithsonian monograph is a taxonomic/ecological source, not an aquarium care guide. Diet, adult size, temperature range, feeding schedule and captive survival remain unverified; it is easily confused with other Cerithium and even predatory muricids.",
      researchNotes: ["Houbrick's Smithsonian monograph recognises Cerithium citrinum Sowerby, 1855 and documents specimens from Durban and other western Indian Ocean localities.","The monograph describes it as uncommon, occurring subtidally in lagoons and back reefs among sand and rubble patches associated with marine seagrass beds.","Its range extends from East Africa, Madagascar and southern India across the Indian Ocean and into the western Pacific.","Houbrick notes frequent misidentification as Cerithium columna or C. rostratum; local hobbyists also warn it can be confused with predatory Muricidae.","No species-specific aquarium diet, long-term survival or validated water parameters established."],
      references: ["https://repository.si.edu/server/api/core/bitstreams/d0cec2fc-e168-4d2b-8515-b0594662f592/content#page=51","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/","https://www.marinespecies.org/aphia.php?id=216692&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Citrus cerith",},
{ id: 'za-marine-rhinoclavis-sinensis', commonName: 'Obelisk vertagus', scientificName: 'Rhinoclavis sinensis', aliases: ['Rhinoclavis sinensis', 'Obelisk vertagus', 'Obelisk creeper'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.vliz.be/imisdocs/publications/391449.pdf#page=460', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Rhinoclavis+sinensis'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: "A large Indo-Pacific cerith snail, usually 3–7 cm, that burrows in sandy areas near reefs or lives among seaweed on coral rubble. It is also known as the Obelisk Creeper or Knobbled Horn Shell.", caution: "Natural-history sources establish a marine, shallow-reef and sand-associated species, but do not establish long-term home-aquarium suitability. Do not infer an exact aquarium diet from Cerithiidae family-level feeding descriptions or present it as a proven cleanup snail.", sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14, references: ["https://www.vliz.be/imisdocs/publications/391449.pdf#page=460","https://sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Rhinoclavis&SpeciesName=sinensis&pda=&sps=","https://wildsingapore.com/wildfacts/mollusca/gastropoda/cerithiidae/obelisk.htm","https://singapore.biodiversity.online/mollusca-gastropoda-cerithiidae-rhinoclavis-sinensis"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["FAO and SeaLifeBase report a marine Indo-Pacific species reaching about 7 cm, on reef flats and lagoons over sand and coral rubble from the intertidal to about 23 m.","WildSingapore reports 3–7 cm shell length and individuals burrowing in sand near reefs or among seaweed on coral rubble. It also records predation by other snails and crabs.","SeaLifeBase describes Cerithiidae as herbivore-deposit feeders at family level. That is not a measured species-specific captive diet.","Regional biodiversity records include South Africa, but that does not authenticate any particular hobbyist specimen.","No species-specific aquarium survival, minimum tank size, feeding frequency or captive breeding evidence was established."], researchUpdateBatch: 102,
    reviewedOn: '2027-01-01', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-scutus-unguis', commonName: 'Duckbill limpet', scientificName: 'Scutus unguis', aliases: ['Scutus unguis', 'Duckbill limpet', 'Clawed shield limpet', 'Black keyhole limpet'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Scutus'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: "A marine fissurellid (keyhole-limpet relative) found on intertidal rocky shores and coral reefs, often under rocks. Its exact diet is not established in the available species accounts.", caution: "Not recommended as a routine cleanup animal. Species-specific diet and long-term aquarium care are not established; family-level feeding possibilities (sponges, algae and detritus) must not be presented as a proven diet for this species.", sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Scutus_unguis.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Scutus_unguis.jpg", imageCredit: "Philippe Bourjon and Elisabeth Morcel; uploaded by FredD", imageLicense: "CC BY-SA 4.0", imageNotes: "Commons file identifies Scutus unguis; attribution and ShareAlike terms recorded. Final visual suitability review remains pending.", batch: 14, references: ["https://www.nparks.gov.sg/florafaunaweb/fauna/1/8/183","https://marinebiodiversity.org.bd/species/scutus-unguis/","https://www.planktonplus.de/Scutus-Unguis-Spaltnapfschnecke/431","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["NParks describes Scutus unguis on intertidal rocky shores and coral reefs, often under rocks, and explicitly states that its diet is unknown.","The Bangladesh Marine Biodiversity Portal supports its marine mollusc identity; family-level fissurellid diet may include sponges, algae and detritus, but this is not a species-specific feeding result.","A German aquarium retailer reports up to 6 cm and a 200 L aquarium suggestion, but this is single-source trade advice and does not establish long-term captive success.","The South African aquarium forum entry is an informal observation and should not be treated as proof of aquarium suitability."], researchUpdateBatch: 104,
    reviewedOn: "2027-01-01", status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-nassarius-gaudiosus',  scientificName: 'Nassarius gaudiosus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+gaudiosus'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'Listed in a South African marine-snail discussion among marine gastropods.',  sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14,    
      caution: "The field source is mainly shell and habitat documentation. Species-specific diet and aquarium survival are unknown; do not automatically classify it as a reliable aquarium scavenger based only on its family.",
      researchNotes: ["Underwater Kwaj reports shells up to about 15 mm and living animals from shallow intertidal reef habitat, living in sand beneath rocks; many shells observed were occupied by hermit crabs.","The South African discovery forum lists the species, but local identification and captive observations are not independently verified.","No species-specific feeding, reproductive, temperature or home-aquarium maintenance evidence found; family-level Nassariidae scavenging is not enough to assign a definitive diet."],
      references: ["https://www.underwaterkwaj.com/shell/nassarius/Nassarius-gaudiosus.htm","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/","https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+gaudiosus"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Sand Nassarius",},

{ id: 'za-marine-clanculus-atricatena',  scientificName: 'Clanculus atricatena', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.conchology.be/?family=TROCHIDAE+TROCHINAE&fullspecies=Clanculus+atricatena&shellID=11864&t=263'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'A contributor to the South African marine-snail discussion described this taxon as a sponge eater.',  sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Clanculus_atricatena_002.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Clanculus_atricatena_002.jpg", imageCredit: "Jan Delsing", imageLicense: "Public domain (author-released)", imageNotes: "Commons file page identifies Clanculus atricatena from South Africa; Jan Delsing released the work into the public domain. Original source is BioLib.cz; final visual suitability review remains pending.", batch: 14,    
      caution: "Do not label it reef-safe or an algae-control snail. Potential sponge feeding is an anecdotal warning only; exact diet and captive survival remain unverified.",
      researchNotes: ["National Museum Wales type catalogue verifies Clanculus atricatena Tomlin, 1921 and records the type locality as Durban, South Africa.","Hardy's Internet Guide reports shell size around 15–20 mm and a range from the southern Transkei to East Africa.","A South African hobbyist reports it as a sponge eater, but this is anecdotal and not a confirmed species-wide diet.","No species-specific habitat microzone, feeding trial, reproductive biology or aquarium survival evidence established."],
      references: ["https://gbmolluscatypes.ac.uk/specimens/1074/Clanculus-atricatena","https://www.conchology.be/?family=TROCHIDAE+TROCHINAE&fullspecies=Clanculus+atricatena&shellID=11864&t=263","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Durban clanculus",},
{ id: 'za-marine-dactylastele-burnupi',  scientificName: 'Dactylastele burnupi', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Calliostoma'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'A contributor to the South African marine-snail discussion reported damage to zoanthids.',  sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/41/Adolphe_Millot_mollusques_troque_de_Burch.jpg", imageStatus: 'cleared', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Adolphe_Millot_mollusques_troque_de_Burch.jpg", imageCredit: "Adolphe Millot — historic shell illustration, circa 1900", imageLicense: "Public domain — Creative Commons Public Domain Mark 1.0", imageNotes: "Wikimedia Commons file metadata identifies Dactylastele burnupi as the depicted taxon and records the work as public domain in its country of origin and other countries under the applicable author-life term. This is a historic shell illustration, not a live specimen photograph; 207 × 143 px.", batch: 14,    
      caution: "A South African hobbyist reports damage to zoanthids, but this is not independently confirmed. Do not recommend it for zoanthid aquaria or describe it as reef-safe until feeding ecology is established.",
      researchNotes: ["Hardy's Internet Guide records Dactylastele burnupi from KwaZulu-Natal, South Africa, and reports shell size 8–15 mm.","Conchological records support the regional taxon and small shell size but do not establish detailed habitat, diet, reproduction or aquarium survivability.","The South African forum contributor reported damage to zoanthids; this remains anecdotal and is a potential caution, not a confirmed species-wide feeding rule.","No species-specific captive feeding, temperature, tank-size or breeding protocol found."],
      references: ["https://www.conchology.be/?family=CALLIOSTOMATIDAE+CALLIOSTOMATINAE&fullspecies=burnupi&shellID=16189&t=263","https://conchology.be/index.php?CODsp=5062000337&Genus=Dactylastele&species=burnupi&t=2204&variety=","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Burnup's top shell",},
{ id: 'za-marine-hydatina-physis', commonName: 'Rose-petal bubble shell', scientificName: 'Hydatina physis', aliases: ['Hydatina physis', 'Rose-petal bubble shell', 'Striped paper bubble'], waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://opistobranquis.info/en/guia/acteonimorpha/hydatina-physis/'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: "A tropical marine bubble-shell snail, about 4 cm, found on shallow sandy flats, seagrass beds and rock pools. It is a specialist predator of cirratulid polychaete worms, not an algae grazer.", caution: "Not recommended as a routine home-aquarium or cleanup-crew animal. Its specialised live-worm diet is difficult to provide reliably in a typical display aquarium; do not substitute prepared food or algae without evidence.", sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Hydatina_physis.png?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Hydatina_physis.png", imageCredit: "Samuel Chow", imageLicense: "CC BY 2.0", imageNotes: "Commons caption identifies Hydatina physis. Candidate appears to be an individual specimen; final visual suitability review remains pending.", batch: 14, references: ["https://www.surg.org.au/species/hydatina-physis-linnaeus-1758/","https://www.sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Hydatina&SpeciesName=physis&pda=&sps=","https://mun.ca/osc/media/production/memorial/academic/faculty-of-science/ocean-sciences/media-library/amercier/Pages_from_Hydrobiologia_2006.pdf#page=1"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["SeaLifeBase reports a benthic marine gastropod with depth range around 0–20 m and maximum shell height near 4 cm.","Field accounts describe shallow sand flats, seagrass beds and rock pools; it is often nocturnal and may burrow superficially in sand or mud.","The Solitary Islands Underwater Research Group reports that it probes crevices and worm tubes for cirratulid polychaete worms using an eversible muscular feeding tube. This is specialised predation, not general scavenging.","A 2006 Hydrobiologia paper notes that the biology remains incompletely known despite its broad distribution.","Its specialised live-worm diet makes reliable long-term feeding in an ordinary aquarium uncertain; do not market it as a cleanup snail."], researchUpdateBatch: 102,
    reviewedOn: '2027-01-01', status: 'Research candidate — not verified for stocking advice' },
{ id: 'za-marine-nerita-textilis',  scientificName: 'Nerita textilis', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/imis.php?module=ref&refid=225194'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods', summary: 'Listed in the South African discussion with a report of poor survival in warm aquaria.',  sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageStatus: 'no_match_found', imageReviewedAt: '2026-12-21', imageNotes: "No exact-species image candidate was attached in this discovery batch; continue image discovery.", batch: 14,    
      caution: "A South African hobbyist reports poor survival in warm aquaria, but no measured thermal limit was found. Do not recommend it for tropical marine tanks without species-specific captive temperature and survival evidence.",
      researchNotes: ["South African field account describes Nerita textilis on exposed splash-zone cliffs in East Africa and reports upper mid-tidal crevices in South Africa.","Conchology records specimens from Natal, Park Rynie and Transkei, with shell sizes around 28–46 mm.","A South African hobby forum contributor says specimens often die in warm aquaria; this is an unverified warning, not a measured temperature threshold.","No reliable species-specific aquarium temperature range, captive feeding schedule or long-term survival protocol found."],
      references: ["https://conchsoc.org/sites/default/files/MolluscWorld/MolluscWorld_5.pdf#page=10","https://www.conchology.be/index.php?CODsp=5088000020&Genus=Nerita&species=textilis&t=2204&variety=","https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: "Research candidate — not verified for stocking advice",
      commonName: "Textile nerite",},
{ id: 'za-marine-conus-ebraeus',  scientificName: 'Conus ebraeus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://sealifebase.org/summary/Conus-ebraeus.html'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods',   sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/CONEHEBRAIQUE.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:CONEHEBRAIQUE.jpg", imageCredit: "Didier Descouens", imageLicense: "CC BY-SA 3.0", imageNotes: "Commons caption identifies Conus ebraeus. This is a venomous cone snail record and remains hazard-held; image is for identification/reference only, not an aquarium recommendation.", batch: 14, 
  
    summary: "Indo-Pacific cone snail reported up to about 6.2 cm, found on shallow sand and rock flats and lagoon reefs. Species-level sources identify it as a worm-hunting predator that feeds on polychaetes.",
  
    caution: "Not suitable for home aquarium keeping. Reeflex classifies it as highly toxic, while SeaLifeBase's species card lists it as harmless; because cone-snail stings can be medically serious, treat live animals as potentially dangerous and do not handle them.",
  
    researchNotes: ["SeaLifeBase reports a maximum shell length around 6.2 cm, benthic marine habitat, Indo-Pacific distribution, shallow sand/rock flats and lagoon reefs, and a vermivorous diet.","Reeflex reports 2.5–6.2 cm, polychaete-worm prey and classifies the species as unsuitable for aquarium keeping and highly toxic.","DORIS describes polychaete prey, particularly eunicid and nereid worms, and documents its specialised predatory feeding behaviour.","There is a direct conflict in human-hazard reporting: SeaLifeBase lists 'harmless', whereas Reeflex flags high toxicity. The Australian Museum warns that cone snails can sting people and advises immediate medical attention after a sting. Use the conservative handling warning; do not infer that SeaLifeBase's generic threat field guarantees safety.","No repeatable home-aquarium husbandry, reliable captive feeding schedule or breeding protocol was established. SeaLifeBase describes it as a non-broadcast spawner."],
  
    references: ["https://www.sealifebase.ca/FieldGuide/FieldGuideSummary.php?c_code=392&genusname=Conus&speciesname=ebraeus","https://en.reeflex.net/tiere/11431_Conus_ebraeus.htm","https://doris.ffessm.fr/Especes/Conus-ebraeus-Cone-hebraique-4597","https://australian.museum/learn/animals/molluscs/cone-shells-conus/","https://sealifebase.org/summary/Conus-namocanus.html"], 'https://tropicalfishandaquariums.com/shrimp/'],
  
    profile: {"identification":"Black-and-white patterned cone shell; reported maximum shell length around 6.2 cm.","origin":"Indo-Pacific, including the western Indian Ocean and South African region.","habitat":"Shallow marine sand and rock flats and lagoon reef areas; SeaLifeBase reports 0–3 m in its depth summary.","aquariumRequirements":"Not recommended for home aquarium keeping. Species-specific captive care is not established, and sources conflict on the level of human hazard. Treat any live specimen as potentially dangerous and do not handle it.","substrate":"Natural habitat includes sand and rock flats; no captive substrate specification established.","filtration":"No aquarium filtration requirements established.","lighting":"No aquarium lighting requirements established.","waterParameters":"No species-specific aquarium water targets established.","temperature":"No validated aquarium temperature range established.","feeding":"A vermivorous predator of polychaete worms, particularly eunicid and nereid worms. No safe or repeatable home-aquarium feeding protocol established.","suitableTankmates":"No suitable community tankmates established; predatory feeding and keeper-safety concerns make community stocking inappropriate.","incompatibleSpecies":"Do not house with animals intended as cleanup crew; the species is a specialised predator. Live handling is not advised.","commonProblems":"Potentially dangerous sting; specialist live-worm diet; no verified captive longevity or maintenance protocol.","communitySuitability":{"verdict":"Not suitable for home aquarium","reason":"Specialist predatory diet, no established captive husbandry and conflicting but serious human-hazard reports."},"reproduction":{"breedingConditions":"SeaLifeBase describes non-broadcast spawning; no repeatable home-aquarium breeding protocol found.","eggsOrYoung":"Species-specific captive egg and larval care not established.","parentalCare":"No parental care information found."},"southAfricaStatus":"","researchStatus":"Natural-history and diet data available. Captive husbandry is not established; human-hazard sources conflict, so conservative non-handling guidance is used."},
  
    researchUpdateBatch: 107,
  
    reviewedOn: "2027-01-01",
  
    status: "Research candidate — not verified for stocking advice",
  },
{ id: 'za-marine-conus-namocanus',  scientificName: 'Conus namocanus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Conus+namocanus'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods',   sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Conus_namocanus_1.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Conus_namocanus_1.jpg", imageCredit: "Almed2", imageLicense: "CC BY-SA 3.0", imageNotes: "Commons file page identifies Conus namocanus; author Almed2 and CC BY-SA 3.0 are recorded. Final visual suitability review remains pending. Venomous cone snail hazard hold remains.", batch: 14, 
  
    summary: "Large Indo-Pacific cone snail with shell references reporting about 40–100 mm and localities from the Red Sea through the Transkei coast and Oman. Species-specific prey, captive diet and aquarium husbandry remain undocumented in the reviewed sources.",
  
    caution: "Do not recommend for home aquaria. It is a cone snail; genus-level sources warn that live cone snails can deliver venomous stings. Do not handle live specimens. No species-specific captive safety or husbandry protocol was found.",
  
    researchNotes: ["Hardy's Internet Guide reports shell size around 40–100 mm and localities from the Red Sea to the Transkei coast of South Africa and Oman; it lists Conus laevigatus as a synonym.","SeaLifeBase's current summary gives a narrower recorded distribution (Seychelles) and confirms a tropical benthic marine species; it notes non-broadcast spawning but does not supply a species-specific diet or size range.","The distribution summaries differ in geographic coverage; retain the broader shell-reference locality range as a record, not proof of continuous occupancy at every point.","No species-specific prey, feeding frequency, aquarium temperature, minimum volume, long-term captive survival or breeding-in-captivity protocol was found.","The Australian Museum describes cone snails as venomous predators and advises immediate medical attention after a sting. This is genus-level safety context; no species-specific human-toxicity rating was found for C. namocanus."],
  
    references: ["https://conchology.be/?family=CONIDAE+CONINAE&fullspecies=Conus+(Rhizoconus)++namocanus&shellID=682&t=263","https://sealifebase.org/summary/Conus-namocanus.html","https://australian.museum/learn/animals/molluscs/cone-shells-conus/"], 'https://tropicalfishandaquariums.com/shrimp/'],
  
    profile: {"identification":"Large cone shell; shell references report about 40–100 mm.","origin":"Shell references report the Red Sea, Transkei coast of South Africa and Oman; SeaLifeBase's summary currently lists Seychelles, so geographic coverage differs between sources.","habitat":"Tropical benthic marine species; species-specific substrate and depth details remain limited.","aquariumRequirements":"Not recommended for home aquarium keeping. No species-specific captive husbandry or feeding protocol was found. As a cone snail, treat a live specimen as potentially hazardous and do not handle it.","substrate":"Unknown at species level in the reviewed sources.","filtration":"No aquarium filtration requirements established.","lighting":"No aquarium lighting requirements established.","waterParameters":"No species-specific aquarium water targets established.","temperature":"No species-specific aquarium temperature range established.","feeding":"Species-specific prey and diet remain unknown. Do not assume the diet of another Conus species applies.","suitableTankmates":"No community tankmates established.","incompatibleSpecies":"No compatibility information established; avoid community stocking because feeding ecology and keeper hazard are unresolved.","commonProblems":"Large adult size; unknown prey requirements; no captive maintenance data; genus-level sting hazard.","communitySuitability":{"verdict":"Not suitable for routine home aquarium","reason":"No species-specific husbandry or diet evidence, large shell size and unresolved keeper-safety risk."},"reproduction":{"breedingConditions":"SeaLifeBase describes non-broadcast spawning; no home-aquarium protocol found.","eggsOrYoung":"Species-specific egg and larval development not established.","parentalCare":"No parental care information found."},"southAfricaStatus":"","researchStatus":"Shell taxonomy, reported size and locality records available; diet, captive care and species-specific human-hazard rating remain unresolved."},
  
    researchUpdateBatch: 107,
  
    reviewedOn: "2027-01-01",
  
    status: "Research candidate — not verified for stocking advice",
  },
{ id: 'za-marine-conus-biliosus',  scientificName: 'Conus biliosus', waterTypes: ['Marine'], waterTypeReviewBatch: 56, waterTypeReferences: ['https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/'], category: 'Snails and molluscs', subcategory: 'Other marine gastropods',   sourceUrl: 'https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/', imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Conus_biliosus_1.jpg?width=900", imageStatus: 'needs_review', imageReviewedAt: '2026-12-21', imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Conus_biliosus_1.jpg", imageCredit: "Almed2", imageLicense: "CC BY-SA 3.0", imageNotes: "Commons file page identifies Conus biliosus; author Almed2 and CC BY-SA 3.0 are recorded. Final visual suitability review remains pending. Venomous cone snail hazard hold remains.", batch: 14, 
  
    summary: "Indo-West Pacific cone snail, reported around 25–64 mm, found in shallow subtidal marine habitat. It is a carnivorous predator; research sources report feeding on polychaete worms, while another species account suggests molluscan prey.",
  
    caution: "Not suitable for home aquarium keeping. Reeflex classifies it as highly toxic and not suitable for aquarium maintenance. Do not handle live specimens. Its precise prey range is not fully consistent across sources.",
  
    researchNotes: ["SeaLifeBase reports a maximum shell length around 5.2 cm and Indo-West Pacific distribution; Hardy's Internet Guide reports about 25–64 mm and western Indian Ocean/Sri Lankan localities.","Reeflex reports 2.5–6.4 cm, shallow subtidal marine habitat, predatory feeding and classifies the species as unsuitable for aquarium keeping and highly toxic.","A 2007 radular-morphology study, citing Kohn (1978), reports that Conus biliosus feeds on eunicid and nereid polychaete worms.","Reeflex also suggests that this species is believed to feed mostly on marine molluscs, including other cone snails. The sources therefore conflict on the primary prey category; do not publish a single exclusive diet without stronger evidence.","A 1991 Journal of Molluscan Studies paper describes egg capsules and planktotrophic veliger development from a Pakistan study; this is reproductive biology, not a repeatable home-aquarium breeding protocol.","SeaLifeBase's threat-to-humans field reports 'harmless', conflicting with Reeflex's high-toxicity warning. The Australian Museum warns cone snails can sting people; treat live specimens conservatively and do not handle them."],
  
    references: ["https://www.sealifebase.org/summary/94324","https://reeflex.net/tiere/18367_Conus_biliosus.htm","https://www.mapress.com/mr/content/v27/2007f/n3p122.pdf#page=6","https://academic.oup.com/mollus/article-abstract/57/2/239/1026153","https://australian.museum/learn/animals/molluscs/cone-shells-conus/","https://sealifebase.org/summary/Conus-namocanus.html"], 'https://tropicalfishandaquariums.com/shrimp/'],
  
    profile: {"identification":"Bilious cone shell, reported around 25–64 mm.","origin":"Indo-West Pacific, with records from India, the western Indian Ocean, South Africa and parts of the western Pacific.","habitat":"Shallow subtidal marine habitat; Reeflex reports 0–30 m.","aquariumRequirements":"Not recommended for home aquarium keeping. Reeflex specifically labels the species unsuitable for aquarium maintenance and highly toxic. Do not handle live specimens.","substrate":"Species-specific substrate preference not established in reviewed sources.","filtration":"No aquarium filtration requirements established.","lighting":"No aquarium lighting requirements established.","waterParameters":"No multi-source species-specific aquarium water targets established.","temperature":"Reeflex lists 26.4–29.3°C, but this is a single-source habitat/trade reference and not a validated captive tolerance range.","feeding":"Carnivorous predator. A radular study reports feeding on eunicid and nereid polychaete worms; Reeflex also suggests molluscan prey including other cone snails. Exact primary diet remains uncertain and no captive feeding schedule is established.","suitableTankmates":"No suitable community tankmates established; predatory feeding and keeper-safety concerns make community stocking inappropriate.","incompatibleSpecies":"Do not assume compatibility with other molluscs or worms; live handling is not advised.","commonProblems":"Potentially dangerous sting; specialist prey needs; no verified home-aquarium husbandry or long-term captive record.","communitySuitability":{"verdict":"Not suitable for home aquarium","reason":"High human-hazard warning, predatory diet and explicit aquarium-unsuitable rating in Reeflex."},"reproduction":{"breedingConditions":"A Pakistan field study documented egg capsules and spawning; no repeatable home-aquarium protocol established.","eggsOrYoung":"Planktotrophic veliger larvae were reported in the 1991 study; this does not establish a captive rearing method for home aquaria.","parentalCare":"No parental care information found."},"southAfricaStatus":"","researchStatus":"Species-specific size, distribution, predatory diet and egg/larval biology documented; home-aquarium husbandry is not recommended."},
  
    researchUpdateBatch: 107,
  
    reviewedOn: "2027-01-01",
  
    status: "Research candidate — not verified for stocking advice",
  },
{"id":"monodactylus-argenteus","commonName":"Silver moony","scientificName":"Monodactylus argenteus","category":"Fish","subcategory":"Scats and monos","waterTypes":["Freshwater","Brackish","Marine"],"summary":"Silver moony, a strongly euryhaline Indo-West Pacific fish that occurs in marine coastal waters, estuaries, mangroves and freshwater tidal reaches. In South Africa it is recorded in estuaries, including juveniles entering freshwater sections; adults leave estuaries and breed at sea.","caution":"FishBase reports up to 27 cm standard length; South African regional literature reports a maximum around 19 cm SL, showing geographic/source variation. Keep a school in a very large aquarium. Juveniles tolerate freshwater and brackish water, but adults do best in full-strength seawater; do not assume permanent freshwater suitability. It is an active omnivore and small tankmates may be eaten.","sourceUrl":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156A&genusname=Monodactylus&speciesname=argenteus", references: ["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156A&genusname=Monodactylus&speciesname=argenteus","https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf","https://ornamentalfish.org/what-we-do/advice-information/care-sheets/brackish-fish/how-to-look-after-monos-scats-archerfish/"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Water types: freshwater, brackish and marine; Indo-West Pacific, including South African estuaries.","FishBase maximum 27 cm SL; SA regional monograph reports about 19 cm SL. Adults mature around 13 cm SL and breed at sea.","Strongly euryhaline; juveniles enter estuaries and sometimes freshwater; adults leave freshwater as they mature.","OATA guidance: juveniles may be kept brackish, adults do best in full-strength seawater; use a planned gradual salinity transition.","Schooling species; keep a group of at least five in a large aquarium with open swimming space and strong filtration.","Omnivorous; zooplankton, amphipods, filamentous algae and other plant matter; small fish may be eaten."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"selenotoca-multifasciata","commonName":"Spotbanded scat","scientificName":"Selenotoca multifasciata","category":"Fish","subcategory":"Scats and monos","waterTypes":["Brackish","Marine"],"summary":"Spotbanded or striped scat, an Indo-West Pacific euryhaline fish from Sulawesi to Australia and New Caledonia. Juveniles commonly enter freshwater streams; adults school over sandy estuary and river-mouth areas, mangrove creeks and lower freshwater reaches.","caution":"FishBase reports up to 40 cm standard length, while Australian Museum sources report around 28 cm SL; preserve this size discrepancy. It occurs in freshwater, brackish and marine water and is amphidromous; salinity must be planned by life stage. Venom glands occur at the bases of the fin spines, which can inflict painful wounds. Handle only with suitable tools and care.","sourceUrl":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=598&genusname=Selenotoca&speciesname=multifasciata", references: ["https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=598&genusname=Selenotoca&speciesname=multifasciata","https://australian.museum/learn/animals/fishes/striped-scat-selenotoca-multifasciata/","https://fishesofaustralia.net.au/Home/species/2213","https://ornamentalfish.org/what-we-do/advice-information/care-sheets/brackish-fish/how-to-look-after-monos-scats-archerfish/"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Water types: freshwater, brackish and marine; amphidromous; Sulawesi to Australia and New Caledonia.","FishBase maximum 40 cm SL; Australian sources report around 28 cm SL. Keep both source figures visible.","Adults school in sandy estuaries and river mouths; juveniles commonly enter freshwater streams; mangrove creeks and lower freshwater reaches.","Omnivorous; small benthic invertebrates and detritus.","Venom glands at bases of fin spines; punctures cause painful wounds. Treat as venomous and do not handle bare-handed.","OATA recommends adults in full marine water; juveniles can be brackish. Plan gradual life-stage transition."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"toxotes-jaculatrix","commonName":"Banded archerfish","scientificName":"Toxotes jaculatrix","category":"Fish","subcategory":"Archerfish","waterTypes":["Brackish","Marine"],"aliases":["Toxotes jaculator"],"summary":"Banded archerfish, an Indo-West Pacific species from India and Southeast Asia to northern Australia and Pacific islands. It inhabits mangrove swamps and estuaries, but also occurs in freshwater rivers, lakes and ponds; its main habitats are brackish mangrove and estuarine systems.","caution":"Can reach about 30 cm standard length and requires a large, tall aquarium (Seriously Fish cites 120 × 60 cm base). It is a strong jumper and needs a tight lid. It shoots jets of water at insects above the surface, so provide surface access and suitable feeding opportunities. It is primarily brackish; do not confuse it with the more freshwater-tolerant T. chatareus or T. microlepis.","sourceUrl":"https://www.seriouslyfish.com/species/toxotes-jaculatrix", references: ["https://www.seriouslyfish.com/species/toxotes-jaculatrix","https://www.denverzoo.org/wp-content/uploads/2018/09/Archerfish.pdf"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Water types: freshwater, brackish and marine records; primary habitat mangroves and estuaries.","Maximum 30 cm standard length; base 120 × 60 cm; large/tall aquarium required.","Primary habitats are brackish mangrove swamps and estuaries; also occurs in freshwater rivers, lakes and ponds.","Shoots jets of water to dislodge insects above water; needs surface access and appropriate live/insect foods.","Powerful jumper; tight-fitting lid essential. Slow flow and mangrove roots/salt-tolerant plants suit a brackish setup.","Distinguish from T. chatareus and T. microlepis, which are more readily maintained in freshwater."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"toxotes-microlepis","commonName":"Smallscale archerfish","scientificName":"Toxotes microlepis","category":"Fish","subcategory":"Archerfish","waterTypes":["Freshwater","Brackish"],"summary":"Smallscale archerfish, a freshwater/brackish Indo-Mekong species from the Mekong and Chao Phraya basins, Malay Peninsula, Sumatra and Borneo. Unlike the banded archerfish, it occurs well upstream from estuaries and is more commonly found along freshwater river margins with overhanging vegetation.","caution":"FishBase reports up to 15 cm standard length. It is a surface-oriented predator of terrestrial insects, zooplankton, crustaceans and aquatic insect larvae. Provide a long, well-covered aquarium with open swimming space; it can jump and small tankmates may be eaten. Do not assume full-strength brackish water is required simply because it is an archerfish.","sourceUrl":"https://www.fishbase.se/summary/Toxotes-microlepis", references: ["https://www.fishbase.se/summary/Toxotes-microlepis"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Water types: freshwater and brackish; Mekong and Chao Phraya basins, Malay Peninsula, Sumatra and Borneo.","Maximum 15 cm standard length; more common upstream from estuary than other archerfish.","Found along flowing and standing waters with overhanging vegetation; large rivers and freshwater margins.","Feeds on terrestrial insects, zooplankton, crustaceans and aquatic insect larvae.","Surface predator; secure lid and appropriate feeding area required; small fish may be prey.","Do not transfer T. jaculatrix brackish requirements to this more freshwater-tolerant species."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"toxotes-chatareus","commonName":"Spotted archerfish (seven-spot archerfish)","scientificName":"Toxotes chatareus","category":"Fish","subcategory":"Archerfish","waterTypes":["Freshwater","Brackish","Marine"],"summary":"Spotted or seven-spot archerfish, an Indo-West Pacific species with a very broad range from South Asia to northern Australia. It inhabits freshwater rivers, streams, lakes and ponds as well as brackish mangroves and estuaries; unlike T. jaculatrix it adapts readily to freshwater aquaria.","caution":"Can reach about 40 cm total length and requires a large aquarium (Seriously Fish cites 120 × 60 cm base for an adult). It is a powerful jumper and predator; small tankmates may be eaten. Avoid soft, acidic water: specialist reports associate long-term maintenance in such conditions with kidney problems. It can be kept in freshwater; do not force brackish salinity without a reason.","sourceUrl":"https://www.seriouslyfish.com/species/toxotes-chatareus", references: ["https://www.seriouslyfish.com/species/toxotes-chatareus","https://www.australian.museum/learn/animals/fishes/sevenspot-archerfish-toxotes-chatareus/","https://www.rainbowfish.angfa.org.au/archerfishes/toxotes_chatareus.html"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Water types: freshwater, brackish and marine records; Indo-West Pacific.","Seriously Fish reports 40 cm standard length and 120 × 60 cm base; Australian Museum reports about 40 cm total length—source measurements differ.","Freshwater rivers, streams, lakes and ponds as well as mangroves/estuaries; freshwater aquarium is possible.","Avoid soft, acidic water; ANGFA reports kidney problems after long-term maintenance in acidic conditions.","Powerful jumper; tight lid essential. Small tankmates may be prey; keep singly or with similarly sized archerfish.","Do not confuse with T. jaculatrix, which is primarily mangrove/brackish."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"brachygobius-doriae","commonName":"Bumblebee goby","scientificName":"Brachygobius doriae","category":"Fish","subcategory":"Gobies","waterTypes":["Brackish"],"summary":"Small Southeast Asian goby associated with coastal and estuarine habitats; aquarium trade identity is sometimes confused with other striped Brachygobius species.","caution":"Confirm the species rather than relying on the common name. Many individuals are reluctant to accept dry foods and may be outcompeted; salinity and feeding guidance should be species-specific.","sourceUrl":"https://www.fishbase.se/summary/Brachygobius-doriae.html", reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"stigmatogobius-sadanundio","commonName":"Knight goby","scientificName":"Stigmatogobius sadanundio","category":"Fish","subcategory":"Gobies","waterTypes":["Freshwater","Brackish"],"summary":"Knight goby, a small freshwater/brackish goby recorded from South and Southeast Asia to Fiji. It inhabits estuaries but is more often found in freshwater; aquarium sources report it may be more active in mildly brackish water, while successful hard alkaline freshwater maintenance is also documented.","caution":"Can reach about 9 cm standard length. It is territorial, especially around the bottom, and may eat small fish or nip long fins. A base around 75 × 30 cm is cited; provide soft sand, caves and hiding places. Salinity reports conflict: some sources recommend SG around 1.005, while others report good results in hard alkaline freshwater. Do not make brackish water an absolute requirement.","sourceUrl":"https://www.seriouslyfish.com/species/stigmatogobius-sadanundio", references: ["https://www.seriouslyfish.com/species/stigmatogobius-sadanundio"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Water types: freshwater and brackish; Pakistan, India, Bangladesh, Sri Lanka, Thailand, Cambodia, Malaysia, Singapore, Indonesia and Fiji.","Maximum 9 cm standard length; base 75 × 30 cm.","More often found in freshwater than brackish estuaries; aquarium sources disagree on salinity preference. Some recommend SG ~1.005; others report successful hard alkaline freshwater.","Soft sand, caves and crevices; territorial bottom-dweller, may eat small fish and nip slow/long fins.","Can be kept in groups with ample hiding places but conspecific territoriality remains.","Avoid pairing with other territorial bottom fish; choose hardy tankmates occupying different levels."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"dichotomyctere-ocellatus","commonName":"Figure-eight puffer","scientificName":"Dichotomyctere ocellatus","category":"Fish","subcategory":"Puffers","waterTypes":["Freshwater"],"aliases":["Tetraodon biocellatus"],"summary":"Figure-eight puffer, a small freshwater/brackish puffer from Cambodia, Malaysia and Indonesia. It occurs in rivers and coastal waters, most often in freshwater but also frequently in brackish conditions; it is not a marine puffer.","caution":"Reaches about 8 cm standard length and needs a mature, clean aquarium (base around 75 × 30 cm). It is sensitive to deteriorating water quality and nips fins of slow or long-finned fish. Single specimens usually live longer in captivity than groups. It eats shellfish, snails, worms and other invertebrates; provide hard-shelled foods to wear down continuously growing teeth. Some aquarium sources report longer lifespan around SG 1.005, but freshwater maintenance is also possible.","sourceUrl":"https://www.seriouslyfish.com/species/dichotomyctere-ocellatus/", references: ["https://www.seriouslyfish.com/species/dichotomyctere-ocellatus/"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Water type: Freshwater primary category; brackish-compatible. Seriously Fish confirms freshwater maintenance, while TF&A recommends low-end brackish for long-term care. Do not duplicate this fish in Brackish Water.","Maximum 80 mm standard length; base 75 × 30 cm; 22–26 °C, pH 6.5–7.5, hardness 5–12 dGH.","Most often freshwater but frequent brackish occurrence; can be maintained in freshwater, though SG ~1.005 is reported to improve longevity in captivity.","Active puffer; sandy substrate, plants, roots, branches and open swimming space; very sensitive to poor water quality.","Diet includes shellfish, snails, worms and frozen/live invertebrates; hard foods help wear down teeth.","Fin-nips slow/long-finned fish; single fish often outlive groups. Former trade name Tetraodon biocellatus."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
{"id":"gobioides-broussonnetii","commonName":"Violet goby (dragon goby)","scientificName":"Gobioides broussonnetii","category":"Fish","subcategory":"Gobies","waterTypes":["Brackish","Marine"],"summary":"Violet goby or dragon goby, a large eel-like goby from estuaries and coastal rivers around the southern United States, Central America, Caribbean and northeastern South America. It is often found over muddy substrates and may also enter freshwater and offshore waters near estuaries.","caution":"Can reach 62.5 cm standard length; even a 120 × 60 cm aquarium may be inadequate for a full-grown specimen. Seriously Fish recommends brackish water at least one-quarter marine strength, preferably SG 1.005–1.015. It is peaceful but not suitable for a general community tank; it is easily outcompeted for food and can be territorial toward conspecifics. Feed a varied diet including vegetable matter as well as live/frozen foods.","sourceUrl":"https://www.seriouslyfish.com/species/gobioides-broussonnetii/", references: ["https://www.seriouslyfish.com/species/gobioides-broussonnetii/"], 'https://tropicalfishandaquariums.com/shrimp/'], researchNotes: ["Water types: brackish primary; records in estuaries, freshwater and open water off estuaries. Range southern USA, Central America, Caribbean and NE South America.","Maximum 62.5 cm standard length; Seriously Fish says 120 × 60 cm is a minimum but may still be inadequate for a full adult.","Estuarine, muddy substrates; burrowing and benthic feeding.","Brackish water at least 1/4 marine strength, preferably SG 1.005–1.015; high oxygen and clean water required.","Peaceful but not a general community fish; easily outcompeted at feeding time and somewhat belligerent toward conspecifics.","Diet: frozen/live bloodworm, brine shrimp, tubifex plus algae wafers, nori or spirulina; vegetable matter essential long term."], reviewedOn: '2026-12-19', "batch":15,"status":"Research candidate — not verified for stocking advice"},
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
  references: ['https://www.fishbase.org/summary/Allenbatrachus-grunniens.html','https://www.aquaristatlas.com/oddballs/allenbatrachus-grunniens/','https://www.aquariumglaser.de/en/16-toadfishes/allenbatrachus-grunniens-2/'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.my/FieldGuide/FieldGuideSummary.php?GenusName=Monodactylus&SpeciesName=kottelati','https://www.aquaristatlas.com/oddballs/monodactylus-kottelati/'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.org/summary/4807','https://www.aquaristatlas.com/oddballs/cynoglossus-puncticeps/'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.se/summary/Datnioides-polota.html','https://www.aquaristatlas.com/oddballs/datnioides-polota/','https://www.seriouslyfish.com/species/datnioides-polota/'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Polynemus&SpeciesName=paradiseus','https://www.aquaristatlas.com/oddballs/polynemus-paradiseus/'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.se/summary/Platystacus-cotylephorus.html','https://www.seriouslyfish.com/species/platystacus-cotylephorus/','https://www.sheddaquarium.org/animals/banded-banjo','https://www.aquariumglaser.de/en/10-catfishes/platystacus-cotylephorus-3/'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.seriouslyfish.com/species/pseudomugil-cyanodorsalis/','https://www.fao.org/4/x2400e/x2400e05.pdf','https://aquainfo.nl/en/article/pseudomugil-cyanodorsalis-neon-blue-eye/','https://www.rainbowfish.angfa.org.au/keeping_and_caring/aquatic_plants.html'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.se/summary/Pseudomugil-inconspicuus','https://www.fao.org/4/x2400e/x2400e05.pdf','https://www.rainbowfish.angfa.org.au/blue_eye_species/pseudomugil_inconspicuus.html','https://aquainfo.nl/en/article/pseudomugil-inconspicuus-inconspicuous-blue-eye/'], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: ['Found in mangrove swamps and saline creeks, including brackish and marine coastal waters; it adapts well to freshwater and may occur in large schools.','Usually no longer than approximately 3.5 cm.','A planktivorous species that is rare in the aquarium hobby and has proved delicate to maintain; captive breeding has not been reliably achieved.','No species-specific captive SG/ppt, temperature, pH, hardness, aquarium footprint or feeding schedule is verified. Do not copy Neon Blue-eye parameters.','Natural spawning is reported around the early wet season in its region, but detailed captive egg and fry care remains unresolved.','Not recommended as a routine home-aquarium community fish pending reliable captive husbandry evidence. South African legal status remains unresolved.', 'For Aquarium Adventures browsing, use Freshwater as the primary home because specialist species guidance says it adapts well to freshwater; retain brackish/mangrove habitat as a compatibility note, not a second listing.'],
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
  references: ['https://www.fishbase.org/summary/13480','https://www.seriouslyfish.com/species/ariopsis-seemanni','https://www.scotcat.com/factsheets/ariopsis_seemanni.htm','https://fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Ariopsis&SpeciesName=seemanni&pda=1&sps='], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: ['Occurs around Pacific river mouths and coastal brackish/marine waters and also enters medium and large rivers. Juveniles move upstream into freshwater after male mouthbrooding; adults return toward coastal marine habitat.','Maximum published size is approximately 44.4 cm TL; specialist aquarium guidance describes adults around 35 cm SL and recommends a 240 × 60 cm base (~864 L).','Published environmental records include 22–26°C, pH 6.8–8.0 and 8–30 dH; these are not a single captive target. Adult marine conditions and juvenile freshwater use must be distinguished.','Large, active catfish requiring exceptional swimming space, strong filtration and oxygenation. Not suitable for ordinary community aquariums.','Males mouthbrood and carry young upstream into freshwater rivers. Captive breeding and fry-rearing protocols are not established.','Dorsal and pectoral spines are venomous and can cause painful injuries. Captive lifespan and South African legal status remain unresolved.', 'Aquarium water-type assignment remains pending: sources agree that adults use coastal brackish/marine habitats and juveniles enter freshwater, but they do not establish a single dependable long-term captive salinity or a clear Brackish-versus-Marine primary home.'],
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
  references: ['https://www.fishbase.org/summary/14508','https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Polynemus&SpeciesName=multifilis&print=&sps='], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.org/summary/14480','https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156&genusname=Bostrychus&speciesname=sinensis','https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Four-eyed-Sleeper.pdf'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.seriouslyfish.com/species/butis-butis/'], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: ['Naturally inhabits coastal brackish estuaries, lagoons and mangroves and can enter tidal freshwater rivers.','Maximum published size is approximately 12 cm SL. Specialist aquarium guidance gives a 75 × 30 cm base for one specimen.','Published aquarium guidance: 22–27°C, pH 7.0–8.5 and 10–20 dGH. Brackish water is preferred; no mandatory exact SG target is established.','Nocturnal ambush predator, territorial and generally best kept singly. Small fish and invertebrates are prey.','Aquarium foods include prawn, mussel, squid, chironomid larvae, Artemia and Mysis. Avoid mammal/bird meat and feeder fish.','Aquarium breeding is not thought to have occurred; captive lifespan and South African legal status remain unresolved.', 'For Aquarium Adventures browsing, use Brackish as the primary home: specialist aquarium guidance prefers brackish water. Freshwater river entry and reported marine tolerance are secondary, not a second directory listing.'],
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
  references: ['https://www.fishbase.org/summary/Eleotris-fusca','https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=540&genusname=Eleotris&speciesname=fusca'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.se/summary/Mugilogobius-tigrinus','https://www.ciba.res.in/events/icar-ciba-has-developed-breeding-and-seed-production-protocols-for-two-high-value-brackishwater-ornamental-fish-species-tiger-dwarf-goby-and-chiseltooth-goby-under-captivity/','https://mcmerwe.co.za/shop/tiger-goby-mugilogobius-tigrinus/','https://eng.reeflex.net/tiere/5234_Mugilogobius_tigrinus.htm'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=608&genusname=Mangarinus&print=1&speciesname=waterousi','https://www.ciba.res.in/events/icar-ciba-has-developed-breeding-and-seed-production-protocols-for-two-high-value-brackishwater-ornamental-fish-species-tiger-dwarf-goby-and-chiseltooth-goby-under-captivity/'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.org/summary/Butis-koilomatodon.html','https://www.aquariumglaser.de/en/25-perchlike-fishes/25f-perchlike-fishes-6-gobies/butis_koilomatodon_en/','https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/eleotridae/02.html'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/gobiidae/84.html','https://www.wildsingapore.com/wildfacts/vertebrates/fish/gobiidae/javanicus.htm'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.org/summary/Ambassis-gymnocephalus.html','https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/chandidae/01.html'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.org/summary/Ambassis-nalua.html','https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Ambassis&SpeciesName=nalua&print=&sps='], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Ambassis&SpeciesName=macracanthus&print=&sps=','https://www.fishbase.se/summary/Ambassis-macracanthus'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.org/summary/15776','https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Acentrogobius&pda=1&print=&speciesname=viridipunctatus','https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/gobiidae/05.html'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Ambassis&SpeciesName=natalensis&print=&sps=','https://www.fishbase.org/summary/Ambassis-natalensis'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  references: ['https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=42557','https://www.fishbase.se/summary/Neovespicula-depressifrons','https://www.practicalfishkeeping.co.uk/features/leaf-goblinfish-neovespicula-depressifrons/','https://www.aquariumglaser.de/en/fisharchive/neovespicula-depressifrons-4/'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
  
  
  sourceUrl: 'https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23',
  batch: 60,
  

  caution: "Provide spare gastropod shells in several sizes. Individuals may attack snails or other hermits to obtain shells; crowding and food shortage increase conflict.",

  researchNotes: ["TFH reports rocky intertidal habitat, nocturnal activity, about 2.5 cm size and the listed aquarium guidance.","Saltcorner describes a small reef grazer of detritus, microalgae and slime algae; Practical Fishkeeping warns of shell theft and recommends spare shells.", "Tropical Fish & Aquariums lists Reef Hermit Crab (Clibanarius tricolor) at 1.5–2.5 cm, 24–27°C and pH 8.1–8.4, with a 10 US gallon editorial starting estimate. It emphasises spare shells and marine-only conditions. This supports the existing marine classification and shell-provisioning guidance; the volume is not a validated universal minimum."],

  references: ["https://www.tfhmagazine.com/articles/saltwater/clibanarius-tricolor","https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23","https://www.practicalfishkeeping.co.uk/features/essential-cleaners-for-the-reef-tank/",
      'https://tropicalfishandaquariums.com/crabs-crayfish/'], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Small western Atlantic hermit crab, about 2–2.5 cm, grazing microalgae and slime algae and scavenging detritus on rocky intertidal and reef surfaces.","origin":"Western Atlantic: Florida, Gulf of Mexico and Caribbean.","habitat":"Rocky intertidal areas and shallow reef rock, rubble and sand margins.","aquariumRequirements":"Mature marine aquarium with algae, hiding places and multiple clean empty shells; no validated minimum volume.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"SG 1.023–1.025; pH 8.1–8.2 (TFH guidance).","temperature":"24–28°C (TFH aquarium guidance).","feeding":"Grazes microalgae and slime algae and scavenges detritus. Supplement marine algae and small meaty foods if natural food is limited; no fixed ration established.","suitableTankmates":"Peaceful reef fish and invertebrates too large to be prey; monitor shell competition.","incompatibleSpecies":"Small snails and other hermits may be attacked or displaced; avoid crustacean-eating predators.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Provide spare gastropod shells in several sizes. Individuals may attack snails or other hermits to obtain shells; crowding and food shortage increase conflict."},"reproduction":{"breedingConditions":"Female hermits brood eggs; larvae are released into the water column. No home breeding protocol.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
{
  id: 'paguristes-cadenati',
  commonName: 'Scarlet reef hermit crab',
  scientificName: 'Paguristes cadenati',
  category: 'Crustaceans',
  subcategory: 'Hermit crabs',
  waterTypes: ['Marine'],
  aliases: ['Scarlet leg hermit crab', 'Red-legged hermit crab', 'Red reef hermit crab'],
  
  
  sourceUrl: 'https://www.aquarium.org/animals/red-reef-hermit-crab/',
  batch: 60,
  

  caution: "Needs empty shells in different sizes. Hermits may compete with or attack snails for shells; avoid dense stocking and do not rely on it as complete algae control.",

  researchNotes: ["Naturalis records size to 3 cm and Caribbean reef habitat around 8–30 m.","Practical Fishkeeping describes algae and detritus feeding, including filamentous algae and cyanobacteria; Saltcorner notes scavenging and rock grazing."],

  references: ["https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?id=6428","https://www.practicalfishkeeping.co.uk/features/essential-cleaners-for-the-reef-tank/","https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Small Caribbean red reef hermit crab, reaching about 3 cm; scavenges organic matter and grazes algae on reef faces, rock and coral rubble.","origin":"Caribbean and western Atlantic.","habitat":"Coral reefs, reef faces and coral rubble, recorded around 8–30 m.","aquariumRequirements":"Mature marine aquarium with algae, detritus, hiding spaces and spare shells; minimum volume not established.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"No controlled species-specific range established.","temperature":"No controlled species-specific range established.","feeding":"Scavenges organic matter and uneaten foods and grazes algae, including filamentous algae and cyanobacteria. Supplement if algae is scarce; no fixed ration established.","suitableTankmates":"Peaceful reef animals that will not prey on small hermits.","incompatibleSpecies":"Snails and other hermits may be attacked or displaced during shell competition.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Needs empty shells in different sizes. Hermits may compete with or attack snails for shells; avoid dense stocking and do not rely on it as complete algae control."},"reproduction":{"breedingConditions":"Females brood eggs and release planktonic larvae; no repeatable home breeding protocol.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
{
  id: 'ciliopagurus-strigatus',
  commonName: 'Halloween hermit crab',
  scientificName: 'Ciliopagurus strigatus',
  category: 'Crustaceans',
  subcategory: 'Hermit crabs',
  waterTypes: ['Marine'],
  aliases: ['Striped hermit crab', 'Orange-legged hermit crab', 'Trizopagurus strigatus', 'Triptopagurus strigatus'],
  
  
  sourceUrl: 'https://www.surg.org.au/species/ciliopagurus-strigatus-herbst-1804/',
  batch: 60,
  

  caution: "Not a generic tiny clean-up hermit. Its flattened body and claws fit narrow shell apertures; provide suitable shells. Long-term aquarium compatibility is incompletely documented.",

  researchNotes: ["Surg records Indo-Pacific distribution, reef habitat to 20 m, 40 mm total length and broad diet.","Flattened body and claws allow occupation of shells with narrow apertures, often cone shells."],

  references: ["https://www.surg.org.au/species/ciliopagurus-strigatus-herbst-1804/","https://library.sprep.org/sites/default/files/2021-03/guide-decapod-crustaceans-south-pacific.pdf#page=170"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Indo-Pacific reef hermit crab with red and yellow banding, recorded on reef and coral bottoms to at least 20 m; may reach about 4 cm total length.","origin":"Indo-Pacific, East Africa and Red Sea east to Hawaii and Australia.","habitat":"Inshore/offshore reefs, coral bottoms and outer reef slopes to at least 20 m.","aquariumRequirements":"If maintained, use mature marine conditions, secure reef rock and narrow-aperture shells in several sizes.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"No species-specific aquarium range found.","temperature":"No species-specific aquarium range found.","feeding":"Field sources report live and dead animal material, algae and detritus. Captive frequency and portions are not documented.","suitableTankmates":"Only robust peaceful reef animals after monitoring.","incompatibleSpecies":"Small snails and crustaceans may be vulnerable to opportunistic predation or shell competition.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Not a generic tiny clean-up hermit. Its flattened body and claws fit narrow shell apertures; provide suitable shells. Long-term aquarium compatibility is incompletely documented."},"reproduction":{"breedingConditions":"No species-specific home-aquarium breeding protocol found.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
{
  id: 'mithraculus-sculptus',
  commonName: 'Emerald crab',
  scientificName: 'Mithraculus sculptus',
  category: 'Crustaceans',
  subcategory: 'Marine crabs',
  waterTypes: ['Marine'],
  aliases: ['Green clinging crab', 'Mithrax crab', 'Jade crab'],
  
  
  sourceUrl: 'https://www.tfhmagazine.com/articles/saltwater/mithraculus-mithrax-sculptus',
  batch: 60,
  

  caution: "Do not promise bubble-algae removal or call it universally reef-safe. It needs ongoing green-food availability; hungry individuals may nip corals, other invertebrates or small fish.",

  researchNotes: ["Fishkeeper reports 6.5 cm leg span, Caribbean distribution and retail water guidance.","Fishkeeper and LiveAquaria describe algae grazing and supplemental feeding; both warn of attacks on corals/invertebrates when food is scarce.","Home spawning is reported, but successful larval rearing to adulthood is not established.", "Tropical Fish & Aquariums lists Emerald Crab (Mithraculus sculptus) at 2.5–5 cm, 24–27°C and pH 8.1–8.4, with a 20 US gallon editorial starting estimate. It mentions bubble-algae consumption but also warns that food shortage can lead to coral or invertebrate nipping. This agrees with the existing caution not to describe it as universally reef-safe or guaranteed bubble-algae control."],

  references: ["https://www.fishkeeper.co.uk/fish/marine/crabs-shrimp/emerald-crab","https://www.liveaquaria.com/products/emerald-crab?variant=48283020099827","https://www.practicalfishkeeping.co.uk/features/essential-cleaners-for-the-reef-tank/",
      'https://tropicalfishandaquariums.com/crabs-crayfish/'], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Caribbean emerald crab, reaching about 6.5 cm across the leg span. Grazes green algae, including some bubble algae, but is an opportunistic omnivore.","origin":"Caribbean and western Atlantic.","habitat":"Algae-covered rocky shores, reef rubble and seagrass beds.","aquariumRequirements":"Mature marine aquarium with live rock, grazing algae and hiding spaces; minimum volume not established.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"SG 1.020–1.025; pH 8.1–8.4 (retail guidance).","temperature":"22–28°C (retail guidance).","feeding":"Primarily grazes green algae, including some bubble algae; supplement with marine algae/nori and occasional small meaty foods. No fixed ration validated.","suitableTankmates":"Robust reef fish and invertebrates too large to be prey; monitor sessile invertebrates.","incompatibleSpecies":"Small fish, corals and sessile invertebrates may be attacked by opportunistic individuals, especially when underfed.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Do not promise bubble-algae removal or call it universally reef-safe. It needs ongoing green-food availability; hungry individuals may nip corals, other invertebrates or small fish."},"reproduction":{"breedingConditions":"Home spawning reported; larvae are difficult to rear and successful rearing to adulthood is not reported in cited care source.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
{
  id: 'lybia-tessellata',
  commonName: 'Boxer crab',
  scientificName: 'Lybia tessellata',
  category: 'Crustaceans',
  subcategory: 'Marine crabs',
  waterTypes: ['Marine'],
  aliases: ['Mosaic boxer crab', 'Pom-pom crab'],
  
  
  sourceUrl: 'https://www.surg.org.au/species/lybia-tessellata-latreille-1812/',
  batch: 60,
  

  caution: "Its carried-anemone relationship is central to its natural behaviour. DORIS reports aquarium specimens often survive only a few months; not a dependable long-term home-aquarium species.",

  researchNotes: ["DORIS documents 2 cm maximum carapace width, habitat, diet, egg brooding and carried anemones.","A 2013 experiment describes the association as kleptoparasitic: crabs remove food from anemones and suppress anemone growth.","DORIS reports aquarium specimens generally survive only a few months."],

  references: ["https://doris.ffessm.fr/Especes/Lybia-tessellata-Crabe-boxeur-a-mosaique-2343","https://www.surg.org.au/species/lybia-tessellata-latreille-1812/","https://www.sciencedirect.com/science/article/pii/S0022098113002827"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Tiny Indo-Pacific boxer crab, usually under 2 cm across the carapace, found under rocks and in shallow coral rubble. Carries a small anemone in each claw.","origin":"Tropical Indo-Pacific from the Red Sea to Polynesia and southern Japan to Australia/New Caledonia.","habitat":"Shallow coral reefs, detrital areas and beneath rocks; mostly crepuscular.","aquariumRequirements":"Not recommended for routine home-aquarium keeping; specialised host-anemone and feeding needs and poor reported aquarium survival.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"No validated captive range found.","temperature":"No validated captive range found.","feeding":"Natural diet includes small invertebrates, shrimp, algae and detritus; it can collect food using the anemones it carries. No reliable captive feeding schedule.","suitableTankmates":"No routine community recommendation.","incompatibleSpecies":"Predators and animals likely to take carried anemones or attack the crab.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"No","reason":"Its carried-anemone relationship is central to its natural behaviour. DORIS reports aquarium specimens often survive only a few months; not a dependable long-term home-aquarium species."},"reproduction":{"breedingConditions":"Females brood eggs about 13–15 days; planktonic larvae. No captive protocol.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — specialist-only; not recommended for community aquaria",
},
{
  id: 'stenorhynchus-seticornis',
  commonName: 'Yellowline arrow crab',
  scientificName: 'Stenorhynchus seticornis',
  category: 'Crustaceans',
  subcategory: 'Marine crabs',
  waterTypes: ['Marine'],
  aliases: ['Arrow crab', 'Yellowline arrow crab'],
  
  
  sourceUrl: 'https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?epi=7&id=6440',
  batch: 60,
  

  caution: "Not a harmless clean-up crab. It may eat ornamental shrimp, feather-duster worms and beneficial polychaetes; large specimens may threaten small slow-moving fish.",

  researchNotes: ["Fishkeeper reports leg span over 20 cm, Caribbean distribution, reef habitat to 180 m and attacks on shrimp, feather dusters and small fish.","AquariumDomain notes scavenging of meaty leftovers and need to monitor small slow-moving fish."],

  references: ["https://www.fishkeeper.co.uk/fish/marine/crabs-shrimp/arrowhead-crab-","https://www.aquariumdomain.com/SpeciesProfiles/MarineInverts/ArrowCrab.shtml"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Caribbean arrow crab with a narrow body and very long legs; leg span may exceed 20 cm. Nocturnal predator/scavenger of small crustaceans and other invertebrates.","origin":"Caribbean and western Atlantic.","habitat":"Coral reefs, crevices and shelter beneath anemones; reported to 180 m.","aquariumRequirements":"Large mature marine aquarium with secure crevices; no validated minimum volume.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"SG 1.020–1.025; pH 8.1–8.4 (retail guidance).","temperature":"22–28°C (retail guidance).","feeding":"Carnivorous scavenger/predator of small crustaceans and other invertebrates; may accept meaty foods. No fixed feeding schedule established.","suitableTankmates":"Robust fish too large to be prey and invertebrates not vulnerable to predation.","incompatibleSpecies":"Ornamental shrimp, feather-duster worms, beneficial polychaetes and small slow-moving fish are at risk.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"No","reason":"Not a harmless clean-up crab. It may eat ornamental shrimp, feather-duster worms and beneficial polychaetes; large specimens may threaten small slow-moving fish."},"reproduction":{"breedingConditions":"No repeatable home-aquarium breeding protocol found.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
{
  id: 'neopetrolisthes-maculatus',
  commonName: 'Anemone porcelain crab',
  scientificName: 'Neopetrolisthes maculatus',
  category: 'Crustaceans',
  subcategory: 'Porcelain crabs',
  waterTypes: ['Marine'],
  aliases: ['Spotted porcelain crab', 'Anemone crab', 'Neopetrolisthes ohshimai', 'Porcelain anemone crab', 'Spotted anemone crab'],
  
  
  sourceUrl: 'https://museum.wa.gov.au/explore/blogs/andrew-hosie/creature-feature-neopetrolisthes-maculatus/index.html',
  batch: 60,
  

  caution: "Do not treat it as a general scavenger. Host-anemone association and suspended food are important; it may be territorial toward other porcelain crabs at the same host.",

  researchNotes: ["Western Australian Museum describes host-anemone association, pairs defending a host and filter feeding.","DORIS describes suspension feeding, about 1,600 eggs brooded for four weeks and planktonic larvae; association is commensal, not proven mutualism."],

  references: ["https://museum.wa.gov.au/explore/blogs/andrew-hosie/creature-feature-neopetrolisthes-maculatus/index.html","https://doris.ffessm.fr/Especes/Neopetrolisthes-maculatus-Crabe-porcelaine-1309","https://www.reefs.com/magazine/aquarium-invertebrates-crabs-in-the-marine-aquarium/"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Small spotted porcelain crab living on or around large sea anemones in tropical Indo-Pacific reefs. Suspension feeder that sweeps plankton and fine particles from the water.","origin":"Tropical Indo-Pacific.","habitat":"On or around large sea anemones on coral reefs.","aquariumRequirements":"Mature reef aquarium that already supports an appropriate host anemone and suspended planktonic food.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"No species-specific range found.","temperature":"No species-specific range found.","feeding":"Filter-feeds on planktonic algae, small crustaceans and fine suspended particles using feathery setae; not primarily a scavenger.","suitableTankmates":"Potentially compatible with its host anemone and suitable reef tankmates.","incompatibleSpecies":"Predators and competing porcelain crabs at the same host.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Do not treat it as a general scavenger. Host-anemone association and suspended food are important; it may be territorial toward other porcelain crabs at the same host."},"reproduction":{"breedingConditions":"Females may brood about 1,600 eggs for around four weeks; planktonic larvae.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
{
  id: 'alpheus-bellulus',
  commonName: 'Tiger pistol shrimp',
  scientificName: 'Alpheus bellulus',
  category: 'Crustaceans',
  subcategory: 'Pistol shrimp',
  waterTypes: ['Marine'],
  aliases: ['Tiger snapping shrimp', 'Pretty snapping shrimp'],
  
  
  sourceUrl: 'https://www.tfhmagazine.com/articles/saltwater/pistol-shrimps-and-gobies-perfect-partners-full-article',
  batch: 60,
  

  caution: "Pairing is species-specific; it will not necessarily partner with any goby. Burrowing can undermine unsecured rockwork; it may take small shrimp, snails or tube worms.",

  researchNotes: ["Saltcorner reports 5.5 cm size, rubble burrows with gobies and meaty feeding; small shrimp, snails and tubeworms may be eaten.","Practical Fishkeeping lists selected goby partners; About Fish Online describes shared burrow behaviour.","Retailer water targets are guidance, not controlled tolerance limits."],

  references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2598&filter=0","https://www.practicalfishkeeping.co.uk/features/articles/special-relationships-keeping-pistol-shrimps-and-gobies","https://www.aboutfishonline.com/articles/tiger-pistol-shrimp.html","https://tropicalfishco.co.uk/products/alpheus-bellulus-m"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Indo-West Pacific tiger pistol shrimp, about 5.5 cm, living in rubble burrows and associating with selected shrimp-goby species.","origin":"Indo-West Pacific, including records from South Africa's east coast.","habitat":"Rubble bottoms and reef burrows, often with a compatible shrimp goby.","aquariumRequirements":"Mature marine aquarium with deep sand/rubble and secure rockwork; partner only with documented compatible goby.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"pH 8.1–8.4; SG 1.023–1.026 (retail guidance).","temperature":"22–26°C (retail guidance).","feeding":"Offer sinking marine pellets, mysis, enriched brine shrimp and finely chopped marine seafood near the burrow entrance; no exact portion validated.","suitableTankmates":"Selected gobies such as Cryptocentrus cinctus, Amblyeleotris guttata and Stonogobiops yasha.","incompatibleSpecies":"Small shrimp, snails and tube worms may be eaten; unstable rockwork may be undermined.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Pairing is species-specific; it will not necessarily partner with any goby. Burrowing can undermine unsecured rockwork; it may take small shrimp, snails or tube worms."},"reproduction":{"breedingConditions":"Females brood eggs; larvae are planktonic. No reliable home larval-rearing protocol found.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
{
  id: 'alpheus-randalli',
  commonName: "Randall's pistol shrimp",
  scientificName: 'Alpheus randalli',
  category: 'Crustaceans',
  subcategory: 'Pistol shrimp',
  waterTypes: ['Marine'],
  aliases: ['Randall pistol shrimp', 'Red-banded pistol shrimp'],
  
  
  sourceUrl: 'https://www.practicalfishkeeping.co.uk/features/special-relationships-keeping-pistol-shrimps-and-gobies/',
  batch: 60,
  

  caution: "Do not assume it will pair with every goby. Burrowing can shift sand and destabilise unsecured rockwork; small crustaceans entering its territory may be challenged.",

  researchNotes: ["Practical Fishkeeping identifies selected goby partners and warns not all Alpheus are symbionts.","Aquagroup describes sand/rubble burrows, feeding and a 40 L trade recommendation; substrate stability is more important than volume alone."],

  references: ["https://www.practicalfishkeeping.co.uk/features/articles/special-relationships-keeping-pistol-shrimps-and-gobies","https://aquagroup.co.uk/products/randall-s-pistol-shrimp-alpheus-randalli"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Small Indo-Pacific pistol shrimp commonly kept with selected shrimp gobies such as Stonogobiops and Amblyeleotris. It excavates a sand-and-rubble burrow and scavenges food particles.","origin":"Indo-Pacific.","habitat":"Sandy reef flats and rubble areas, living in burrows with selected shrimp gobies.","aquariumRequirements":"Mature marine aquarium with stable burrowing substrate and secure rockwork; retailer suggests 40 L but this is not a validated minimum.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"No controlled species-specific range found.","temperature":"No controlled species-specific range found.","feeding":"Offer sinking marine pellets, finely chopped prawn, mysis and enriched brine shrimp. Direct food to the burrow entrance if faster fish outcompete it.","suitableTankmates":"Selected Stonogobiops, Cryptocentrus and Amblyeleotris gobies; confirm exact pairing.","incompatibleSpecies":"Predators and small crustaceans entering its territory; loose rock above burrows.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Do not assume it will pair with every goby. Burrowing can shift sand and destabilise unsecured rockwork; small crustaceans entering its territory may be challenged."},"reproduction":{"breedingConditions":"Females brood eggs; larvae are planktonic. No dependable home larval-rearing method found.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
{
  id: 'odontodactylus-scyllarus',
  commonName: 'Peacock mantis shrimp',
  scientificName: 'Odontodactylus scyllarus',
  category: 'Crustaceans',
  subcategory: 'Mantis shrimp',
  waterTypes: ['Marine'],
  aliases: ['Harlequin mantis shrimp', 'Peacock mantis'],
  
  
  sourceUrl: 'https://www.montereybayaquarium.org/animals/the-ocean/animals-a-to-z/peacock-mantis-shrimp',
  batch: 60,
  

  caution: "Specialist solitary predator; not suitable for mixed reef/community aquaria. It can injure a keeper during maintenance and may damage aquarium glass. Use a purpose-built secure system.",

  researchNotes: ["Practical Fishkeeping reports up to about 18 cm, thick sand and specialist 120 cm tank guidance.","Animal Diversity Web reports solitary territorial behaviour and aquarium glass cracking.","Practical Fishkeeping records prey including snails, crustaceans and bivalves."],

  references: ["https://www.practicalfishkeeping.co.uk/features/articles/mantis-shrimps-the-prawn-supremacy","https://www.practicalfishkeeping.co.uk/features/articles/mantis-shrimps-ultimate-assassins","https://animaldiversity.org/accounts/Odontodactylus_scyllarus/","https://www.liveaquaria.com/products/clown-mantis-shrimp"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Large Indo-Pacific peacock mantis shrimp, reaching around 18–20 cm. It excavates a substantial burrow and uses powerful smashing appendages to break open snails, crabs and bivalves.","origin":"Indo-Pacific.","habitat":"Sandy and gravelly bottoms near reefs; excavates a robust U-shaped burrow.","aquariumRequirements":"Dedicated species-only aquarium with thick burrowable substrate, secure lid and durable enclosure; Practical Fishkeeping suggests around 120 cm length for long-term keeping.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"Stable marine water; exact species-specific tolerance range not established.","temperature":"No single experimentally established range found.","feeding":"Carnivorous predator of snails, crabs, crustaceans and bivalves; may accept frozen fish, shrimp and shellfish. No generic daily ration established.","suitableTankmates":"No community tankmates recommended; maintain singly.","incompatibleSpecies":"Fish, shrimp, crabs, snails and bivalves are at risk; can damage glass and injure hands.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"No","reason":"Specialist solitary predator; not suitable for mixed reef/community aquaria. It can injure a keeper during maintenance and may damage aquarium glass. Use a purpose-built secure system."},"reproduction":{"breedingConditions":"Females brood eggs in a burrow; larvae are planktonic. Captive breeding protocol not established.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — specialist-only; not recommended for community aquaria",
},


  {
    id: 'calcinus-elegans',
    commonName: 'Electric blue hermit crab',
    scientificName: 'Calcinus elegans',
    category: 'Crustaceans',
    subcategory: 'Hermit crabs',
    waterTypes: ['Marine'],
    aliases: ['Blue knuckle hermit crab', 'Blue-kneed hermit crab', 'Electric blue hermit'],
    
    
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=208679&p=taxdetails',
    batch: 61,
    

  caution: "Requires spare shells in multiple sizes and continuing food supply. It may attack snails for shells and nip corals or small animals when underfed; not universally reef-safe.",

  researchNotes: ["LiveAquaria reports maximum size around 2 inches, aquarium water guidance, algae/cyanobacteria grazing and need for spare food.","Source notes it may attack and eat a snail to obtain its shell."],

  references: ["https://www.liveaquaria.com/products/electric-blue-hermit-crab","https://www.marinespecies.org/aphia.php?id=208679&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Indo-Pacific electric blue hermit crab, around 5 cm maximum, with vivid blue legs and orange antennae. Grazes green algae, hair algae and cyanobacteria and scavenges.","origin":"Indo-Pacific; trade sources include Marshall Islands.","habitat":"Shallow reef rock and rubble, grazing algae and occupying empty gastropod shells.","aquariumRequirements":"Mature marine aquarium with algae-covered rock, hiding places and suitable empty shells; minimum volume not established.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"SG 1.020–1.025; pH 8.1–8.4 (retail guidance).","temperature":"About 22–26°C (retail guidance).","feeding":"Grazes green algae, hair algae and cyanobacteria and scavenges. Supplement with dried seaweed/marine algae when natural growth is insufficient.","suitableTankmates":"Robust peaceful reef fish and invertebrates, with monitoring for shell competition.","incompatibleSpecies":"Snails and other hermits may be attacked for shells; small sessile invertebrates may be nipped when food is scarce.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Requires spare shells in multiple sizes and continuing food supply. It may attack snails for shells and nip corals or small animals when underfed; not universally reef-safe."},"reproduction":{"breedingConditions":"Females brood eggs and release planktonic larvae; no reliable home larval-rearing protocol found.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
  {
    id: 'enoplometopus-debelius',
    commonName: "Debelius' reef lobster",
    scientificName: 'Enoplometopus debelius',
    category: 'Crustaceans',
    subcategory: 'Reef lobsters',
    waterTypes: ['Marine'],
    aliases: ['Polka-dot reef lobster', 'Pink-spotted reef lobster', 'Violet-spotted reef lobster'],
    
    
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=382834&p=taxdetails',
    batch: 61,
    

  caution: "Territorial carnivore, not a clean-up animal. It may eat small fish and invertebrates; keep singly unless a compatible mated pair is established.",

  researchNotes: ["SeaLifeBase reports maximum size 10 cm and depth 12–25 m.","Saltcorner describes cave shelter, nocturnal hunting, meaty feeding and risk to small fish; lists trade water targets.","SPREP decapod guide confirms morphology and habitat around 15–25 m."],

  references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2675","https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Enoplometopus&SpeciesName=debelius&print=&sps=","https://library.sprep.org/sites/default/files/2021-03/guide-decapod-crustaceans-south-pacific.pdf#page=170"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Indo-West Pacific polka-dot reef lobster, reaching about 10 cm, on rocky reefs around 10–25 m. Hides in caves by day and hunts or scavenges after dark.","origin":"Indo-West Pacific, including Indonesia, Philippines, Hawaii, Japan and New Caledonia.","habitat":"Rocky coral reefs, reported around 10–25 m.","aquariumRequirements":"Mature marine aquarium with secure caves and rocky shelter; keep singly unless a compatible mated pair is confirmed.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"SG 1.023–1.025; pH 8.0–8.4 (specialist guidance).","temperature":"20–26°C (specialist aquarium guidance).","feeding":"Carnivorous scavenger/predator; offer small strips of marine fish or shrimp flesh and sinking meaty foods, preferably near its cave after dark. Remove leftovers.","suitableTankmates":"Robust fish too large to be prey, with careful monitoring.","incompatibleSpecies":"Small fish, ornamental shrimp and other small invertebrates may be eaten; other reef lobsters may be attacked.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Territorial carnivore, not a clean-up animal. It may eat small fish and invertebrates; keep singly unless a compatible mated pair is established."},"reproduction":{"breedingConditions":"Females brood eggs; larvae are planktonic. No repeatable home breeding protocol found.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
  {
    id: 'enoplometopus-occidentalis',
    commonName: 'Red Hawaiian reef lobster',
    scientificName: 'Enoplometopus occidentalis',
    category: 'Crustaceans',
    subcategory: 'Reef lobsters',
    waterTypes: ['Marine'],
    aliases: ['Hairy reef lobster', 'Hawaiian reef lobster', 'Red reef lobster'],
    
    
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=210068&p=taxdetails',
    batch: 61,
    

  caution: "Not a peaceful community lobster. It can eat small fish and invertebrates and may fight other reef lobsters; keep singly unless a compatible mated pair is established.",

  researchNotes: ["Saltcorner records South Africa-to-Hawaii range, adult size around 10 cm and rocky reef habitat 5–90 m.","Saltcorner describes nocturnal cave-dwelling, carnivory, small fish risk and specialist water guidance."],

  references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2677"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Indo-West Pacific red Hawaiian reef lobster, reaching about 10 cm. Lives in rocky reef caves, hides during daylight and hunts small fish or other prey after dark.","origin":"Indo-West Pacific from South Africa east to Hawaii, north to Taiwan/Japan and south to Australia.","habitat":"Rocky coral reef environments, reported around 5–90 m.","aquariumRequirements":"Mature marine aquarium with secure caves and stable rockwork; keep singly unless a compatible pair is established.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"SG 1.023–1.025; pH 8.0–8.4 (specialist guidance).","temperature":"20–26°C (specialist aquarium guidance).","feeding":"Carnivore; offer small pieces of marine fish or shrimp flesh near its cave after dark. Remove leftovers; specialist source suggests small daily feeds.","suitableTankmates":"Robust fish too large to be prey; compatibility conditional.","incompatibleSpecies":"Small fish, shrimp and other small invertebrates may be eaten; other reef lobsters are territorial rivals.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Not a peaceful community lobster. It can eat small fish and invertebrates and may fight other reef lobsters; keep singly unless a compatible mated pair is established."},"reproduction":{"breedingConditions":"Females brood eggs; larvae are planktonic. No repeatable home breeding protocol found.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
  {
    id: 'lysmata-grabhami',
    commonName: 'Atlantic cleaner shrimp',
    scientificName: 'Lysmata grabhami',
    category: 'Crustaceans',
    subcategory: 'Cleaner shrimp',
    waterTypes: ['Marine'],
    aliases: ['Candy cane cleaner shrimp', 'Atlantic white-striped cleaner shrimp', 'Red-backed cleaner shrimp'],
    
    
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=107524&p=taxdetails',
    batch: 61,
    

  caution: "Cleaning behaviour is not disease treatment and does not replace quarantine. It may steal food from corals; do not assume social requirements identical to Lysmata amboinensis.",

  researchNotes: ["Saltcorner reports range, 6 cm size, cleaning stations, acceptance of meaty foods, small-group keeping and sensitivity to temperatures above low 80s °F."],

  references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2589","https://en.aquaryus.com/aquarium-crustaceans/lysmata-grabhami.html"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Atlantic white-striped cleaner shrimp, around 6 cm, on shallow reefs and rocky habitats. Establishes cleaning stations and removes material from visiting fish; accepts meaty foods.","origin":"Western Atlantic including Gulf of Mexico, Bermuda and Caribbean; eastern Atlantic islands including Canaries, Madeira and Cape Verde.","habitat":"Shallow coral reef and rocky habitats, often at cleaning stations.","aquariumRequirements":"Mature stable marine aquarium with perches and peaceful fish hosts; small groups reported by specialist aquarium source; minimum volume unknown.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"No reliable species-specific range established.","temperature":"Avoid sustained temperatures above about 27°C (specialist note).","feeding":"Offer varied meaty foods such as mysis, krill, chopped shrimp, clam, mussel and fish flesh. Cleaning does not replace fish health treatment.","suitableTankmates":"Peaceful reef fish that tolerate cleaning stations; monitor other shrimp.","incompatibleSpecies":"Predatory fish and aggressive shrimp-eating tankmates; monitor coral food competition.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Cleaning behaviour is not disease treatment and does not replace quarantine. It may steal food from corals; do not assume social requirements identical to Lysmata amboinensis."},"reproduction":{"breedingConditions":"Lysmata genus reproductive biology suggests egg brooding and planktonic larvae; species-specific captive protocol not verified.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
},
  {
    id: 'lysmata-kuekenthali',
    commonName: "Kuekenthal's cleaner shrimp",
    scientificName: 'Lysmata kuekenthali',
    category: 'Crustaceans',
    subcategory: 'Cleaner shrimp',
    waterTypes: ['Marine'],
    aliases: ["Kuekenthal's peppermint shrimp", 'Striped cleaner shrimp', 'Red-striped shrimp'],
    
    
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=515372&p=taxdetails',
    batch: 61,
    

  caution: "Do not promise Aiptasia control or copy care claims from L. wurdemanni or L. boggessi. Confirm identity carefully because striped peppermint shrimp are easily confused in the trade.",

  researchNotes: ["WoRMS taxonomic reference supports the name; targeted search found no strong primary species-specific aquarium husbandry source.","Aiptasia consumption is a trade claim, not established as universal species behaviour."],

  references: ["https://www.marinespecies.org/aphia.php?id=515372&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],

  profile: {"identification":"Indo-Pacific red-striped cleaner/peppermint shrimp. Aquarium trade material associates it with scavenging and occasional Aiptasia consumption, but species-specific evidence is limited.","origin":"Indo-Pacific; exact species range requires further confirmation.","habitat":"Marine reef habitat; species-specific microhabitat evidence incomplete.","aquariumRequirements":"Research candidate only; do not recommend as dependable pest-control animal or apply care values from similar Lysmata species.","substrate":"Provide stable marine rock, rubble and shelter appropriate to the species' natural habitat.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"Use a normal marine day-night cycle; species-specific lighting requirements were not established unless noted in the habitat description.","waterParameters":"No reliable species-specific range established.","temperature":"No reliable species-specific range established.","feeding":"Aiptasia consumption is reported in trade material but is not guaranteed. Species-specific prepared-food acceptance and feeding frequency remain unverified.","suitableTankmates":"No dependable species-specific compatibility list established.","incompatibleSpecies":"Avoid predators and aggressive shrimp-eating fish.","commonProblems":"Food shortage, moulting stress, unsuitable shelter and compatibility problems; monitor the species-specific cautions above.","communitySuitability":{"verdict":"Conditional","reason":"Do not promise Aiptasia control or copy care claims from L. wurdemanni or L. boggessi. Confirm identity carefully because striped peppermint shrimp are easily confused in the trade."},"reproduction":{"breedingConditions":"No species-specific captive breeding protocol or larval details verified.","eggsOrYoung":"Eggs are generally brooded by the female; larvae are planktonic. Species-specific incubation details are stated in the research notes where known.","parentalCare":"Female brooding occurs until larval release where documented; no post-release parental care established."},"southAfricaStatus":"","researchStatus":"Species-level natural history and aquarium evidence recorded. Any unverified water ranges, tank minimums, feeding schedules or breeding details are explicitly left unknown."},

  researchUpdateBatch: 108,

  reviewedOn: "2027-01-01",

  status: "Research candidate — care guidance available; compatibility requires caution",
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
    
    profile: {"identification":"Transparent Caribbean cleaner shrimp with lavender markings, long white antennae and an angled abdomen; usually 2–3 cm.","origin":"Tropical western Atlantic and Caribbean, from Florida and the Bahamas south toward Venezuela.","habitat":"Lives on or very close to sea anemones in shallow coral reefs, roughly 3–25 m. Strongly associated with Bartholomea annulata but also uses other anemones.","aquariumRequirements":"A stable mature marine aquarium with sheltered rockwork and access to a suitable host anemone best matches its natural ecology. Some aquarium sources say a host is not absolutely essential in captivity, but it remains an anemone associate in the wild. No universal minimum volume is established.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"No dependable species-specific pH, alkalinity or salinity target was verified. Maintain stable marine water rather than inventing narrow limits.","temperature":"No validated species-specific aquarium temperature range was established in the reviewed sources.","feeding":"Cleans fish by removing ectoparasites and loose material; may also accept small meaty foods. Offer appropriate marine foods when cleaning opportunities are limited, observe actual feeding and remove leftovers. No fixed feeding frequency or portion is established. Cleaning does not replace quarantine or disease treatment.","suitableTankmates":"Peaceful reef fish that do not prey on small shrimp; suitable anemone shelter.","incompatibleSpecies":"Avoid hawkfish, lionfish, triggerfish and other shrimp-eating predators; do not assume every anemone is a suitable host.","commonProblems":"Failure to settle without suitable shelter; predation; starvation if cleaning opportunities and supplemental foods are inadequate; stress from unstable salinity.","communitySuitability":{"verdict":"Conditional","reason":"Potentially suitable for a carefully planned reef aquarium with anemone shelter and non-predatory tankmates, but not a casual addition to an arbitrary community."},"reproduction":{"breedingConditions":"Laboratory research documents sexual reproduction and maturity at about six months; a reliable home larval-rearing protocol is not established.","eggsOrYoung":"Females carry eggs beneath the abdomen; larvae are planktonic.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Identity, host association, cleaning behaviour and life-history evidence reviewed. Exact aquarium water targets, ration and repeatable home larval rearing remain unresolved."},
    researchUpdateBatch: 109,
    researchNotes: ["2012 field study: effective fish cleaner and obligate anemone associate, primarily Bartholomea annulata; exact host role in cleaning interactions remains partly unresolved.","DORIS reports 2–3 cm size, transparent body with lavender markings and white antennae, and association with several anemones at about 3–25 m.","2017/2018 life-history study reports maturity at about six months and laboratory lifespan under two years; not a guaranteed aquarium lifespan.","Some aquarium sources say a host is not absolutely essential in captivity; this does not negate its obligate natural host association."],
    references: ["https://www.sciencedirect.com/science/article/pii/S0022098112000068","https://pubmed.ncbi.nlm.nih.gov/29553816/","https://doris.ffessm.fr/Especes/Ancylomenes-pedersoni-Crevette-nettoyeuse-de-Pederson-418","https://www.practicalfishkeeping.co.uk/features/lets-talk-about-marine-shrimp/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    reviewedOn: "2027-01-01",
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
    
    profile: {"identification":"Pale shrimp with large coloured spots and flattened appendages; adults reach about 5 cm.","origin":"Indo-Pacific reefs from the Red Sea and East Africa through Southeast Asia and the central Pacific.","habitat":"Shallow protected reef areas, often among coral branches and rubble; commonly observed in pairs.","aquariumRequirements":"Only suitable for a specialist marine system when a dependable supply of live sea stars is available. It is a highly specialised predator, not a general scavenger. No universal minimum tank volume is established.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"TFH gives pH 8.1–8.2 and SG 1.024–1.026 as aquarium guidance, not experimentally proven limits.","temperature":"TFH gives 24–29°C as aquarium guidance, not a measured thermal tolerance curve.","feeding":"Feeds on live sea stars and may refuse dead or thawed specimens. TFH reports a 10–15 cm sea star may be consumed over several weeks. Plan sustainable live prey before acquisition; ordinary pellets or frozen foods are not a proven substitute. Remove prey remains and monitor water quality.","suitableTankmates":"Best kept in a specialist species-focused system; choose only tankmates that do not compromise its live-prey supply.","incompatibleSpecies":"Do not keep with ornamental sea stars intended to remain alive or shrimp predators.","commonProblems":"Starvation without live sea-star prey; depletion of limited prey supply; pair territoriality; water-quality decline from uneaten prey.","communitySuitability":{"verdict":"Not recommended","reason":"Near-exclusive dependence on live sea stars makes it unsuitable for routine community or mixed-reef aquariums. Consider only a specialist setup with a sustainable prey plan."},"reproduction":{"breedingConditions":"Separate sexes spawn; a reliable home larval-rearing protocol was not established.","eggsOrYoung":"Eggs are carried beneath the female and hatch into planktonic larvae.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Species-specific adult size, pair behaviour and live-sea-star diet supported. Sustainable prey budget and home breeding remain unresolved."},
    researchUpdateBatch: 109,
    researchNotes: ["TFH reports about 5 cm adult size, shallow protected reef habitat and pair associations; pairs may be territorial.","TFH states it feeds on live sea stars and may refuse dead or thawed specimens; prey demand depends on starfish species and shrimp size.","OATA confirms Harlequin shrimp are starfish predators and should not be mixed with starfish intended as tankmates.","Hymenocera elegans is a synonym of H. picta; keep one canonical record."],
    references: ["https://www.tfhmagazine.com/articles/saltwater/hymenocera-picta","https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-marine-invertebrates/how-to-look-after-starfish-sea-urchins-and-sea-cucumbers/","https://www.marinespecies.org/aphia.php?id=210554&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
    reviewedOn: "2027-01-01",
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
    
    profile: {"identification":"Red-and-white shrimp with a sharply hinged raised rostrum and large eyes; usually around 4 cm.","origin":"Southeast Africa through the Indo-Pacific.","habitat":"Nocturnal inhabitant of shallow rocky reefs, caves, overhangs and crevices.","aquariumRequirements":"Mature marine aquarium with secure rockwork and shaded hiding places. Not reliably reef-safe: specialist sources report coral-polyp feeding, especially on zoanthids. A fish-only or carefully selected invertebrate system is safer.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"TFH gives pH 8.1–8.2 and SG 1.024–1.026 as aquarium guidance.","temperature":"TFH reports 20–26°C; retailer ranges for other Rhynchocinetes species must not be transferred.","feeding":"Nocturnal omnivore and scavenger that may eat coral polyps. Offer small meaty foods or shrimp pellets near its shelter around lights-out; observe feeding and remove leftovers. Feeding does not guarantee it will leave corals alone.","suitableTankmates":"Peaceful fish that do not prey on shrimp, in a system without vulnerable corals.","incompatibleSpecies":"Avoid zoanthids and other vulnerable coral polyps, small shrimp and shrimp-eating fish.","commonProblems":"Coral-polyp predation; daytime hiding; predation by fish; stress after abrupt salinity changes.","communitySuitability":{"verdict":"Conditional","reason":"Can be considered for a fish-only marine aquarium with secure hiding places. Poor choice for a coral reef because coral-polyp feeding is documented."},"reproduction":{"breedingConditions":"Sexual reproduction occurs, but no reliable home breeding protocol was established.","eggsOrYoung":"Females carry eggs; larvae are expected to be planktonic.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Habitat, adult size, nocturnal behaviour and coral-polyp feeding supported by TFH and Saltcorner. Captive group structure and breeding remain uncertain."},
    researchUpdateBatch: 109,
    researchNotes: ["TFH reports 4–5 cm size, nocturnal habits and Southeast African-to-Indo-Pacific range.","Saltcorner classifies it as unsuitable for reef tanks because it eats coral polyps, including zoanthids, as well as scavenging.","TFH gives 20–26°C, pH 8.1–8.2 and SG 1.024–1.026 as aquarium guidance, not experimental limits."],
    references: ["https://www.tfhmagazine.com/articles/saltwater/rhynchocinetes-durbanensis","https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2653&filter=0","https://www.marinespecies.org/aphia.php?id=212926&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
    reviewedOn: "2027-01-01",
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
    
    profile: {"identification":"Variable marbled shrimp with green, brown and red tones; males may have cirri and elongated front legs; reaches about 5 cm.","origin":"Tropical Indo-Pacific.","habitat":"Nocturnal reef-rubble and crevice shrimp, often hiding by day and foraging after dark.","aquariumRequirements":"Mature marine aquarium with dark crevices and secure rockwork. Aquarium sources disagree about reef suitability; LiveAquaria rates it not reef compatible. Do not assume it is harmless to corals.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"LiveAquaria gives pH 8.1–8.4 and SG 1.023–1.025 as retailer guidance.","temperature":"LiveAquaria lists 22–26°C; treat as retailer guidance.","feeding":"Omnivorous scavenger; aquarium reports list brine shrimp, plankton, flake, frozen food and small fish pieces. Offer small meaty portions, especially after dark, and remove leftovers. No fixed ration is established.","suitableTankmates":"Peaceful fish too large to swallow or harass it, in a system without vulnerable corals.","incompatibleSpecies":"Avoid corals and vulnerable sessile invertebrates, shrimp-eating fish and aggressive crustaceans.","commonProblems":"Coral/invertebrate predation; lack of dark shelter; moulting problems in poor water; possible confusion within the Saron species complex.","communitySuitability":{"verdict":"Conditional","reason":"Potentially manageable in a fish-only aquarium with shelter and supplemental food. Do not label reef-safe."},"reproduction":{"breedingConditions":"Species-specific captive breeding conditions and home larval rearing were not established.","eggsOrYoung":"Caridean females carry eggs beneath the abdomen; detailed larval requirements remain unknown.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Size, nocturnal ecology, diet and aquarium cautions reviewed. Species-complex concerns remain; verify identity and do not overstate reef compatibility."},
    researchUpdateBatch: 109,
    researchNotes: ["LiveAquaria reports maximum size around 5 cm, nocturnal colour change, crevice shelter and acceptance of brine shrimp, plankton, flake, frozen food and small fish pieces.","LiveAquaria rates it not reef compatible; do not transfer generic peaceful or reef-safe labels from other shrimp.","WoRMS notes a species-complex issue; verify trade specimens rather than identifying from colour alone."],
    references: ["https://www.liveaquaria.com/products/saron-shrimp","https://www.marinespecies.org/aphia.php?id=210450&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
    reviewedOn: "2027-01-01",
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
    
    profile: {"identification":"Small shy blue-violet boxer shrimp with banded markings; reported adult size around 4 cm.","origin":"Indo-West Pacific.","habitat":"Deeper coral-reef environments, especially caves and overhangs.","aquariumRequirements":"Provide secure caves and shaded rock crevices. Saltcorner recommends keeping singly or as a confirmed mated pair; avoid mixing with other ornamental shrimp.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"No dependable species-specific pH, alkalinity or salinity target was verified. Maintain stable marine water rather than inventing narrow limits.","temperature":"No validated species-specific aquarium temperature range was established in the reviewed sources.","feeding":"Carnivorous; Saltcorner recommends small pieces of defrosted clam, fish or shrimp flesh, or live adult brine shrimp once or twice daily. Offer small portions it can finish and remove leftovers.","suitableTankmates":"Peaceful fish that do not prey on shrimp and do not outcompete it at feeding time; confirmed compatible mate only.","incompatibleSpecies":"Avoid other Stenopus, cleaner shrimp, small ornamental shrimp and hermit crabs; aggression toward other crustaceans is reported.","commonProblems":"Insufficient shelter; aggression; food competition; copper exposure and moulting stress.","communitySuitability":{"verdict":"Conditional","reason":"Only in a carefully selected marine aquarium with secure caves and no competing ornamental shrimp."},"reproduction":{"breedingConditions":"Compatible pairs may reproduce, but species-specific home breeding protocol was not verified.","eggsOrYoung":"Females carry eggs beneath the abdomen; larvae are planktonic.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Size, cave habitat, feeding and aggression supported by Saltcorner. Exact water targets, lifespan and captive breeding remain incomplete."},
    researchUpdateBatch: 109,
    researchNotes: ["Saltcorner reports about 4 cm, deeper reef caves, meaty foods once or twice daily and aggression toward other crustaceans including hermits.","Saltcorner recommends keeping singly or in mated pairs and avoiding other shrimp.","Do not apply Stenopus hispidus husbandry values automatically."],
    references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2660","https://www.marinespecies.org/aphia.php?id=210368&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
    reviewedOn: "2027-01-01",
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
    
    profile: {"identification":"Small western Atlantic hermit crab with orange antennae and eyestalks, reddish-orange claws and pale tips; reaches about 3 cm.","origin":"Western Atlantic and Caribbean.","habitat":"Coral reefs and rocky places from intertidal pools to about 30 m; often active on exposed rock by day.","aquariumRequirements":"Mature marine aquarium with stable rockwork and several empty gastropod shells in different sizes and shapes. It may fight other hermits or attack snails to obtain a preferred shell.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"No dependable species-specific pH, alkalinity or salinity target was verified. Maintain stable marine water rather than inventing narrow limits.","temperature":"No validated species-specific aquarium temperature range was established in the reviewed sources.","feeding":"Grazes microalgae and macroalgae and scavenges decomposing material. Supplement with small algae-based and meaty foods if natural grazing is insufficient; remove uneaten food. No validated fixed schedule or portion was found.","suitableTankmates":"Peaceful fish and robust invertebrates that do not prey on hermits; provide enough spare shells.","incompatibleSpecies":"Avoid delicate snails with desirable shells, shell-competing hermits in cramped systems, triggerfish and puffers.","commonProblems":"Shell competition and attacks on snails; starvation in clean tanks; moulting injury; acclimation stress.","communitySuitability":{"verdict":"Conditional","reason":"Can be kept as a small marine scavenger if spare shells and food are plentiful. Not harmless to snails or other hermits."},"reproduction":{"breedingConditions":"Sexual reproduction occurs, but no dependable home breeding protocol was established.","eggsOrYoung":"Females carry eggs beneath the abdomen; larvae are planktonic.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Size, colour, habitat and shell-selection behaviour supported by Naturalis and specialist references. Exact water targets and feeding frequency remain unverified."},
    researchUpdateBatch: 109,
    researchNotes: ["Naturalis reports orange antennae and eyestalks, size near 3 cm, daytime activity and rocky/coral habitat from intertidal pools to 30 m.","Mexican Crabs notes shell selection and fights between hermits; provide several suitable empty shells in different sizes.","No species-specific aquarium chemistry or feeding schedule was found."],
    references: ["https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?epi=7&id=6415","https://mexican-crabs.org/orange-claw-hermit-crab/","https://www.marinespecies.org/aphia.php?id=367457&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
    reviewedOn: "2027-01-01",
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
    
    profile: {"identification":"Small reef lobster with reddish-brown to purple body, orange appendages and red spotting. Aquarium reports reach about 10 cm; a monograph gives body length 4–6 cm.","origin":"Indo-Pacific, including Indonesia and the Philippines.","habitat":"Shallow coral reefs; hides in rock cavities and crevices. Mainly nocturnal and strongly territorial toward its own species outside mating.","aquariumRequirements":"Mature marine aquarium with substantial live rock, secure cave and firmly supported aquascaping. Carnivorous/omnivorous hunter and scavenger, not a harmless cleaner. Keep singly unless a compatible pair is established. No universal minimum volume is verified.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"LiveAquaria gives pH 8.1–8.4, SG 1.023–1.025 and dKH 8–12 as retailer guidance.","temperature":"LiveAquaria lists 22–26°C as trade guidance.","feeding":"Omnivorous scavenger and predator of small invertebrates. Offer varied meaty foods such as chopped shrimp, clam or fish; remove leftovers. Do not rely on scavenging alone.","suitableTankmates":"Robust peaceful fish too large to be prey, with no small ornamental crustaceans.","incompatibleSpecies":"Avoid small fish, ornamental shrimp, small crabs and other reef lobsters; multiple individuals only as a compatible pair.","commonProblems":"Predation; territorial fights; lack of post-moult shelter; copper exposure; starvation if assumed to live on waste food.","communitySuitability":{"verdict":"Conditional","reason":"Only for a carefully planned marine system with secure caves and tankmates too large to be prey."},"reproduction":{"breedingConditions":"Captive breeding is described as extremely difficult; ordinary display tanks are not a larval-rearing setup.","eggsOrYoung":"Females carry eggs; larvae are planktonic and specialist.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Habitat, territorial behaviour, size and copper sensitivity reviewed. Chemistry values are retailer guidance; minimum footprint and home larval rearing unresolved."},
    researchUpdateBatch: 109,
    researchNotes: ["LiveAquaria gives 22–26°C, pH 8.1–8.4, SG 1.023–1.025 and dKH 8–12 as retailer guidance, with max size around 10 cm.","A decapod monograph reports body length around 4–6 cm and strong territoriality in rock cavities; size reports differ by measurement basis.","Quality Marine describes omnivorous scavenging; LiveAquaria notes nocturnal behaviour, post-moult shelter, difficult breeding and copper sensitivity."],
    references: ["https://www.liveaquaria.com/products/daums-reef-lobster","https://www.qualitymarine.com/quality-marine/invertebrates/lobsters/enoplometopus/purple-claw-daumi-54517/","https://decapoda.nhm.org/pdfs/14509/14509-002.pdf#page=49","https://www.marinespecies.org/aphia.php?id=382833&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
    reviewedOn: "2027-01-01",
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
    
    profile: {"identification":"Pale, shy boxer shrimp with long white arms and banding; adults reported around 7 cm.","origin":"Indo-West Pacific, from eastern Africa toward the Hawaiian Islands.","habitat":"Deeper coral-reef caves and rock crevices; usually hidden by day.","aquariumRequirements":"Provide secure caves and shaded crevices in a stable marine aquarium. Saltcorner recommends keeping singly or as a confirmed mated pair; it may attack other shrimp and hermit crabs.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"No dependable species-specific pH, alkalinity or salinity target was verified. Maintain stable marine water rather than inventing narrow limits.","temperature":"No validated species-specific aquarium temperature range was established in the reviewed sources.","feeding":"Carnivorous; Saltcorner recommends small pieces of defrosted clam, fish or shrimp flesh, or live adult brine shrimp once or twice daily. Feed near its cave and remove leftovers.","suitableTankmates":"Peaceful fish that do not prey on shrimp or compete aggressively for food; compatible mate only if confirmed.","incompatibleSpecies":"Avoid other ornamental shrimp, cleaner shrimp, hermit crabs and other Stenopus unless compatibility is demonstrated.","commonProblems":"Hidden feeding failure; aggression; insufficient shelter; moulting stress.","communitySuitability":{"verdict":"Conditional","reason":"May suit a specialist aquarium with deep caves and no competing ornamental shrimp."},"reproduction":{"breedingConditions":"Pairs are reported, but a repeatable captive breeding protocol was not verified.","eggsOrYoung":"Eggs are carried beneath the female and hatch into planktonic larvae.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Size, cave habitat, feeding and aggression supported by Saltcorner. Chemistry, temperature, lifespan and captive reproduction remain unresolved."},
    researchUpdateBatch: 109,
    researchNotes: ["Saltcorner reports about 7 cm, Indo-West Pacific range and deeper cave habitat.","Saltcorner recommends meaty foods or adult brine shrimp once or twice daily and warns of aggression toward shrimp and hermits.","Keep singly or as a confirmed compatible pair; no validated temperature range was located."],
    references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2659","https://www.marinespecies.org/aphia.php?id=210367&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
    reviewedOn: "2027-01-01",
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
    
    profile: {"identification":"Small shy boxer shrimp with yellow-banded and blue-legged markings; Saltcorner reports around 5 cm.","origin":"Indo-West Pacific.","habitat":"Deeper coral reefs, mainly caves and deep rock crevices.","aquariumRequirements":"Provide secure caves and hiding places in a stable marine aquarium. Shy but can be aggressive toward other crustaceans; keep singly or in a mated pair and avoid other shrimp.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"No dependable species-specific pH, alkalinity or salinity target was verified. Maintain stable marine water rather than inventing narrow limits.","temperature":"No validated species-specific aquarium temperature range was established in the reviewed sources.","feeding":"Carnivorous; Saltcorner recommends small pieces of defrosted clam, fish or shrimp flesh, or live adult brine shrimp once or twice daily. Feed near its shelter and remove leftovers.","suitableTankmates":"Peaceful marine fish that do not prey on shrimp; confirmed compatible mate only.","incompatibleSpecies":"Avoid cleaner shrimp, other ornamental shrimp, hermit crabs and other boxer shrimp.","commonProblems":"Aggression; failure to feed while hidden; insufficient caves; moulting stress.","communitySuitability":{"verdict":"Conditional","reason":"Consider only in a specialist aquarium with cave shelter and no competing shrimp or hermits."},"reproduction":{"breedingConditions":"A mated pair may reproduce, but a complete home breeding and larval-rearing protocol was not verified.","eggsOrYoung":"Eggs are carried by the female and hatch into planktonic larvae.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Size, habitat, feeding and aggression supported by Saltcorner. Water targets, temperature, lifespan and breeding remain incomplete."},
    researchUpdateBatch: 109,
    researchNotes: ["Saltcorner reports about 5 cm, deeper Indo-West Pacific reef caves and a shy habit.","Saltcorner recommends small meaty foods or live adult brine shrimp once or twice daily and warns of aggression toward other shrimp and hermits.","Keep singly or in mated pairs; no validated species-specific temperature or complete chemistry range was located."],
    references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=3760","https://www.marinespecies.org/aphia.php?id=210365&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
    reviewedOn: "2027-01-01",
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
    
    profile: {"identification":"Small western Atlantic peppermint shrimp with red-and-white longitudinal markings; often confused with similar Lysmata species.","origin":"Western Atlantic, especially the eastern Gulf of Mexico and nearby Caribbean.","habitat":"Shallow coastal and reef habitats where it scavenges and may feed on small anemones and organic material.","aquariumRequirements":"Mature marine aquarium with rock crevices and stable water. Confirm species rather than relying on generic 'peppermint shrimp' trade label; a peer-reviewed market study found widespread confusion among similar species.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"No dependable species-specific pH, alkalinity or salinity target was verified. Maintain stable marine water rather than inventing narrow limits.","temperature":"No validated species-specific aquarium temperature range was established in the reviewed sources.","feeding":"Omnivorous scavenger. Aquarium sources report Aiptasia and leftover-food consumption; it accepts prepared meaty foods when natural prey is limited. Aiptasia consumption varies and is not guaranteed. Feed small portions as needed and remove leftovers.","suitableTankmates":"Peaceful reef fish and invertebrates that do not prey on small shrimp; no universal group size is established.","incompatibleSpecies":"Avoid hawkfish, lionfish, triggerfish and other shrimp predators; monitor delicate corals if food is scarce.","commonProblems":"Trade misidentification; starvation after nuisance anemones and leftovers are depleted; predation; overfeeding.","communitySuitability":{"verdict":"Conditional","reason":"Generally used as a small scavenging shrimp, but exact identity matters and Aiptasia control is not guaranteed."},"reproduction":{"breedingConditions":"Lysmata life history includes protandric simultaneous hermaphroditism; a species-specific home larval-rearing protocol for L. boggessi was not established.","eggsOrYoung":"Females carry eggs beneath the abdomen; larvae are planktonic and need specialist live feeds.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Peer-reviewed taxonomy research establishes heavy trade and frequent misidentification. Omnivory and possible Aiptasia consumption supported; exact water targets and captive breeding incomplete."},
    researchUpdateBatch: 109,
    researchNotes: ["Peer-reviewed integrative taxonomy found L. boggessi was the most heavily traded peppermint shrimp in the sampled US market and documented frequent misidentification with similar Lysmata.","AlgaeBarn identifies its captive-bred shrimp as L. boggessi and reports omnivory, scavenging and Aiptasia consumption; vendor evidence is not a guarantee.","Practical Fishkeeping documents trade misidentification and why even true peppermint shrimp do not always eat large Aiptasia."],
    references: ["https://pmc.ncbi.nlm.nih.gov/articles/PMC5607919/","https://help.algaebarn.com/portal/en/kb/articles/faq-article-peppermint-shrimp-lysmata-boggessi","https://www.practicalfishkeeping.co.uk/features/why-dont-my-peppermint-shrimp-eat-aiptasia/","https://www.marinespecies.org/aphia.php?id=421779&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
    reviewedOn: "2027-01-01",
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
    
    profile: {"identification":"Red-lined cleaner shrimp with red stripes edged in white, red antennae and short rostrum; average about 3.5 cm, females may reach 6.7 cm.","origin":"Mediterranean Sea and temperate eastern North Atlantic.","habitat":"Rocky coastal substrates, caves and crevices from shallow water to about 60 m; hides by day and emerges at night.","aquariumRequirements":"Stable marine aquarium suited to a warm-temperate species, not automatically a standard tropical reef tank. Provide rocky caves. Captive breeding has been studied, but larvae need specialist rearing.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"No robust home-aquarium pH, alkalinity or salinity target was established; maintain stable marine chemistry.","temperature":"Warm-temperate Mediterranean origin. Do not assume upper tropical reef temperatures are suitable; precise captive target remains unverified.","feeding":"Cleaner and opportunistic scavenger: eats fish ectoparasites, loose tissue, small benthic organisms, fish and mollusc flesh, crustacean material and marine worms. Aiptasia pallida consumption is reported but not guaranteed. Offer varied small meaty foods and remove leftovers.","suitableTankmates":"Peaceful temperate marine fish that do not prey on shrimp; compatible fish may use its cleaning station.","incompatibleSpecies":"Avoid shrimp-eating fish and aggressive crustaceans. Do not keep long-term in hot tropical systems without evidence of suitable temperature.","commonProblems":"Thermal mismatch in tropical reefs; hidden feeding failure; predation; confusion with other red-striped Lysmata.","communitySuitability":{"verdict":"Conditional","reason":"Potentially suitable for a carefully managed warm-temperate marine aquarium; tropical cleaner-shrimp values should not be copied."},"reproduction":{"breedingConditions":"Peer-reviewed studies document seasonal embryo production and brood loss; larval development has been studied but culture is specialist.","eggsOrYoung":"Females carry several hundred to over a thousand eggs depending on size and season; larvae are planktonic.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Distribution, temperature ecology, diet, size and reproductive biology supported by DORIS and MNHN. Exact aquarium thermal target and tropical suitability unresolved."},
    researchUpdateBatch: 109,
    researchNotes: ["DORIS reports warm-temperate Mediterranean/eastern Atlantic range, rocky crevice habitat about 4–60 m, average size around 35 mm and cleaner/scavenger diet.","MNHN species sheet reports protandric sex change and lifespan up to 3–4 years; females may reach about 67 mm and carry hundreds of eggs.","Peer-reviewed research quantifies seasonal egg production and brood loss; captive larval rearing requires specialist conditions.","DORIS reports possible Aiptasia pallida consumption; not guaranteed pest control."],
    references: ["https://doris.ffessm.fr/Especes/Lysmata-seticaudata-Crevette-nettoyeuse-rouge-816","https://inpn.mnhn.fr/docs/fichesEspeces/Lysmata%20seticaudata.pdf#page=1","https://www.cambridge.org/core/journals/journal-of-the-marine-biological-association-of-the-united-kingdom/article/abs/seasonal-variation-on-embryo-production-and-brood-loss-in-the-monaco-shrimp-lysmata-seticaudata-decapoda-hippolytidae/72F5324750193A63B32453A168BB4184"], 'https://tropicalfishandaquariums.com/shrimp/'],
    reviewedOn: "2027-01-01",
    status: 'Research candidate — not verified for stocking advice'
  },

  
  
  
  
  
  {
    id: 'gnathophyllum-americanum', commonName: "Bumblebee shrimp", scientificName: 'Gnathophyllum americanum',
    category: 'Crustaceans', subcategory: 'Other marine shrimp', waterTypes: ['Marine'],
    aliases: ["Striped bumblebee shrimp"], summary: "Small marine shrimp included in specialist marine-aquarium invertebrate selections.", caution: "Species-specific long-term diet and captive-care evidence is limited. Do not assign generic cleaner-shrimp feeding or reef-safety claims.",
    sourceUrl: "https://www.tropicalmarinecentre.com/de/downloads/files/instructions/The%20Next%20Wave%2060/NW_60_85_INSTRUCTION_WEB_V07.pdf", batch: 63,  
    profile: {"identification":"Very small yellow-and-dark striped shrimp resembling a bumblebee; Saltcorner reports around 2.5 cm.","origin":"Tropical Indo-Pacific.","habitat":"Shallow coastal reefs and lagoons, commonly associated with sea stars, sea urchins and sea cucumbers.","aquariumRequirements":"Mature marine aquarium with small crevices and sheltered surfaces. Its natural history includes feeding on echinoderm tube feet, so do not keep it with ornamental echinoderms intended to remain undamaged.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"No dependable species-specific pH, alkalinity or salinity target was verified. Maintain stable marine water rather than inventing narrow limits.","temperature":"No validated species-specific aquarium temperature range was established in the reviewed sources.","feeding":"Saltcorner reports acceptance of small meaty foods such as clam, fish or shrimp flesh and live adult brine shrimp once or twice daily. It may also feed on sea-star and urchin tube feet. Feed small portions and remove leftovers.","suitableTankmates":"Peaceful fish that do not prey on tiny shrimp, in a system without vulnerable echinoderms.","incompatibleSpecies":"Avoid ornamental sea stars, sea urchins and sea cucumbers; avoid shrimp-eating fish.","commonProblems":"Echinoderm damage; hidden feeding failure due to small size; predation; starvation if assumed to live only on scavenging.","communitySuitability":{"verdict":"Conditional","reason":"May be maintained in a carefully selected aquarium, but unsuitable where starfish, urchins or sea cucumbers must be protected."},"reproduction":{"breedingConditions":"Species-specific captive breeding and larval rearing were not established.","eggsOrYoung":"Females carry eggs beneath the abdomen; larvae are planktonic.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Size, habitat, echinoderm association and prepared-food acceptance supported by Saltcorner. Full captive life history and water targets remain incomplete."},
    researchUpdateBatch: 109,
    researchNotes: ["Saltcorner reports about 2.5 cm size, shallow reef/lagoon habitat and association with echinoderms where it feeds on their legs or tube feet.","Unlike Hymenocera, Saltcorner reports G. americanum also accepts ordinary meaty aquarium foods and adult brine shrimp once or twice daily.","Avoid keeping with sea stars, urchins or sea cucumbers that must remain undamaged."],
    
    reviewedOn: "2027-01-01",
    references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2610&filter=0"], 'https://tropicalfishandaquariums.com/shrimp/'],
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'urocaridella-antonbruunii', commonName: 'Bruun\'s cleaner shrimp', scientificName: 'Urocaridella antonbruunii',
    category: 'Crustaceans', subcategory: 'Cleaner shrimp', waterTypes: ['Marine'],
    aliases: ["Glass shrimp"], summary: "Small commensal marine shrimp associated with reef invertebrates and encountered in specialist ornamental selections.", caution: "Exact host association and species-level aquarium husbandry require further verification; do not copy care data from unrelated Urocaridella species.",
    sourceUrl: "https://www.tropicalmarinecentre.com/de/downloads/files/instructions/The%20Next%20Wave%2060/NW_60_85_INSTRUCTION_WEB_V07.pdf", batch: 63,  
    profile: {"identification":"Slender translucent cleaner shrimp with red-and-white markings, banded legs and a long rostrum. Accepted spelling is Urocaridella antonbruunii; U. antonbrunii and Periclimenes antonbruunii are synonyms/variants.","origin":"Indo-West Pacific, including western and central Pacific, Indian Ocean and Red Sea.","habitat":"Shallow reefs and caves where small groups may establish cleaning stations; observed cleaning morays and other reef fish.","aquariumRequirements":"Captive suitability is uncertain. DORIS reports occasional aquarium trade, while Saltcorner says it is not collected for home aquariums and warns survival with fish may be poor. Retain as research candidate rather than routine stocking advice.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"No dependable species-specific pH, alkalinity or salinity target was verified. Maintain stable marine water rather than inventing narrow limits.","temperature":"No validated species-specific aquarium temperature range was established in the reviewed sources.","feeding":"DORIS reports feeding on fish ectoparasites, likely copepods, food scraps and mucus during cleaning. Prepared-food acceptance and captive feeding frequency are not established; do not assume cleaning alone provides adequate nutrition.","suitableTankmates":"Only fish that tolerate small cleaners and do not prey on them; host behaviour and feeding access require observation.","incompatibleSpecies":"Avoid shrimp-eating fish and aggressive crustaceans. Saltcorner warns survival in fish aquariums may be poor.","commonProblems":"Poor captive survival reported by specialist source; insufficient cleaning opportunities; uncertain prepared-food acceptance; possible misidentification among similar cleaner shrimp.","communitySuitability":{"verdict":"Not recommended","reason":"Evidence is insufficient for routine home-aquarium recommendation. Cleaning behaviour is described, but long-term captive survival and feeding remain uncertain."},"reproduction":{"breedingConditions":"DORIS reports eggs on pleopods and suggests reproduction may occur year-round in warm surface waters; no home larval-rearing protocol found.","eggsOrYoung":"Females carry eggs on pleopods; larvae are expected to be planktonic.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Identity and cleaning behaviour supported by ITIS and DORIS. Captive suitability sources conflict; retain cautious candidate status."},
    researchUpdateBatch: 109,
    researchNotes: ["ITIS accepts Urocaridella antonbruunii and lists U. antonbrunii and Periclimenes antonbruunii as synonyms/variants; retain one record.","DORIS reports small groups at cave cleaning stations, cleaning morays and other fish, and feeding on ectoparasites, food scraps and mucus.","Saltcorner says it is not collected for home aquariums and warns survival with fish may be poor; DORIS reports occasional aquarium marketing, so captive suitability evidence conflicts."],
    
    reviewedOn: "2027-01-01",
    references: ["https://doris.ffessm.fr/Especes/Urocaridella-antonbruunii-Crevette-nettoyeuse-de-Bruun-2857","https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2651&filter=0","https://itis.gov/servlet/SingleRpt/SingleRpt?print_version=PRT&search_topic=TSN&search_value=659894"], 'https://tropicalfishandaquariums.com/shrimp/'],
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'alpheus-armatus', commonName: "Anemone pistol shrimp", scientificName: 'Alpheus armatus',
    category: 'Crustaceans', subcategory: 'Pistol shrimp', waterTypes: ['Marine'],
    aliases: ["Curlycue pistol shrimp"], summary: "Western Atlantic snapping shrimp associated with the curlycue sea anemone Bartholomea annulata.", caution: "Its anemone association is species-specific. Do not assume it will pair with an arbitrary goby or thrive without its documented host relationship.",
    sourceUrl: "https://www.liveaquaria.com/blogs/stocking-your-aquarium/marine-shrimps-an-introduction", batch: 63,  
    profile: {"identification":"Red, orange or brown snapping shrimp with white spots, banded white antennae and one greatly enlarged claw; about 2–5 cm.","origin":"Caribbean and western tropical Atlantic, including Florida, the Bahamas and Venezuela.","habitat":"Shallow coral reefs, commonly at the base of curlycue sea anemone Bartholomea annulata; may help defend the host from fireworms.","aquariumRequirements":"Specialist marine setup should provide the compatible B. annulata host, secure rubble and burrow space. It is an anemone-associated species; do not assume it will pair with an arbitrary goby. Burrowing may shift rubble and undermine unsecured rockwork.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"No dependable species-specific pH, alkalinity or salinity target was verified. Maintain stable marine water rather than inventing narrow limits.","temperature":"No validated species-specific aquarium temperature range was established in the reviewed sources.","feeding":"Nocturnal omnivore/predator. Saltcorner recommends small pieces of fish or shrimp flesh, sinking shrimp pellets or meaty freeze-dried food near the burrow in the evening. Feed measured portions and remove leftovers.","suitableTankmates":"The natural host anemone Bartholomea annulata is central to its ecology; other peaceful reef inhabitants may coexist if they do not prey on it or disturb its burrow.","incompatibleSpecies":"Avoid shrimp-eating fish, predatory crustaceans and small invertebrates that may be prey. Do not substitute an unrelated goby as a guaranteed partner.","commonProblems":"Failure to establish without host; burrowing under unsecured rockwork; hidden feeding failure; predation; host-anemone stress.","communitySuitability":{"verdict":"Conditional","reason":"Specialist anemone-associated shrimp, not a general goby-pairing pistol shrimp. Consider only where the correct host and stable burrow habitat are available."},"reproduction":{"breedingConditions":"Species-specific captive breeding and larval rearing conditions were not verified.","eggsOrYoung":"Females carry eggs beneath the abdomen; larvae are planktonic.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Size, distribution, anemone association and evening feeding supported by DORIS, Saltcorner and symbiosis research. Exact water targets and home breeding unresolved."},
    researchUpdateBatch: 109,
    researchNotes: ["DORIS reports 2–5 cm Caribbean snapping shrimp associated with Bartholomea annulata at about 3–20 m.","Research on anemone associations reports A. armatus helps defend B. annulata from fireworm predators; it is not a generic goby-pairing species.","Saltcorner recommends evening meaty feeds near the burrow and reports rare trade availability."],
    
    reviewedOn: "2027-01-01",
    references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2597&filter=0","https://doris.ffessm.fr/Especes/Alpheus-armatus-Crevette-clap-pistolero-419","https://www.liveaquaria.com/blogs/stocking-your-aquarium/marine-shrimps-an-introduction","https://www.bios.asu.edu/currents/understanding-unique-relationship-between-crustaceans-and-sea-anemones"], 'https://tropicalfishandaquariums.com/shrimp/'],
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'alpheus-soror', commonName: 'Bullseye pistol shrimp', scientificName: 'Alpheus soror',
    category: 'Crustaceans', subcategory: 'Pistol shrimp', waterTypes: ['Marine'],
    aliases: ["Bullseye snapping shrimp"], summary: "Marine snapping shrimp recognised in specialist aquarium references as an ornamental Alpheus species.", caution: "Species-specific host and feeding requirements need further study. Do not label it a goby partner without evidence for the exact pairing.",
    sourceUrl: "https://www.saltcorner.com/AquariumLibrary/browsegroupspecies.php?GroupID=151&filter=0", batch: 63,  
    profile: {"identification":"Small snapping shrimp with orange-pink body, dark false eyespots near the tail and purple claws; Saltcorner reports about 2.5 cm.","origin":"Indo-West Pacific.","habitat":"Rubble bottoms, caves and burrows on coral reefs. Generally free-living but may occasionally associate with gobies; not a dependable obligate goby partner.","aquariumRequirements":"Provide burrowable sand and rubble, secure live rock, caves and shaded areas. Burrowing can undermine unsecured rockwork; it may be rarely seen and snaps loudly at night.","substrate":"Provide stable live rock, rubble and secure crevices; no species-specific substrate depth is established.","filtration":"Maintain mature biological filtration, good oxygenation and stable marine salinity. Avoid copper-based medication.","lighting":"Use a normal marine day-night cycle with shaded refuges; no species-specific light intensity is established.","waterParameters":"LiveAquaria gives pH 8.1–8.4 and SG 1.023–1.025 as retailer guidance.","temperature":"LiveAquaria lists 22–26°C as retailer guidance.","feeding":"Omnivorous scavenger and predator. Accepts meaty frozen or freeze-dried foods, sinking shrimp pellets and small fish or shrimp pieces; may take small shrimp, snails and tube worms. Offer small portions near its burrow in the evening and remove leftovers.","suitableTankmates":"Peaceful marine fish that do not prey on shrimp. Goby association is facultative and must not be promised.","incompatibleSpecies":"Avoid hawkfish, lionfish and other shrimp predators; protect small ornamental shrimp, snails and tube worms.","commonProblems":"Burrowing under unsecured rockwork; predation on small invertebrates; hidden feeding failure; nocturnal snapping noise; copper exposure.","communitySuitability":{"verdict":"Conditional","reason":"Can suit a reef or fish-only system with a secure burrow area, but small invertebrates may be prey. Goby pairing is not guaranteed."},"reproduction":{"breedingConditions":"Species-specific home breeding and larval rearing were not verified.","eggsOrYoung":"Females carry eggs on pleopods; larvae are planktonic.","parentalCare":"Females brood eggs beneath the abdomen until hatching; planktonic larvae require separate specialist rearing."},"southAfricaStatus":"","researchStatus":"Size, distribution, burrow habitat, diet and variable goby association supported by Saltcorner, LiveAquaria and Practical Fishkeeping. Minimum footprint and breeding remain unresolved."},
    researchUpdateBatch: 109,
    researchNotes: ["Saltcorner reports small Indo-West Pacific shrimp around 2.5 cm in rubble-bottom caves/burrows, meaty evening foods and possible predation on small shrimp, snails and tube worms.","LiveAquaria says it is usually free-living rather than a standard goby partner; Practical Fishkeeping reports occasional goby associations, so pairing is facultative, not guaranteed.","Use exact-species pairing evidence rather than generalising from A. randalli or A. bellulus."],
    
    reviewedOn: "2027-01-01",
    references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2606","https://www.liveaquaria.com/products/bullseye-snapping-shrimp","https://www.practicalfishkeeping.co.uk/features/articles/special-relationships-keeping-pistol-shrimps-and-gobies"], 'https://tropicalfishandaquariums.com/shrimp/'],
    status: 'Research candidate — not verified for stocking advice'
  },
  
  
  {
    id: 'alpheus-immaculatus', commonName: 'Spotless snapping shrimp', scientificName: 'Alpheus immaculatus',
    category: 'Crustaceans', subcategory: 'Pistol shrimp', waterTypes: ['Marine'],
    aliases: ["Immaculate snapping shrimp"], summary: "Marine snapping shrimp identified in specialist aquarium references as an anemone-associated Alpheus species.", caution: "Do not infer host requirements from Alpheus armatus; confirm the correct anemone association and captive diet before stocking guidance.",
    sourceUrl: "https://www.saltcorner.com/AquariumLibrary/browsegroupspecies.php?GroupID=151&filter=0", batch: 63, references: ["https://www.saltcorner.com/AquariumLibrary/browsegroupspecies.php?GroupID=151&filter=0"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ['Pre-add screen compared this taxon against the AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10 and current CITES/TOPS taxon schedules. No exact listed-taxon match was identified. This is not legal clearance for collection, import, possession, trade or transport.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  
  {
    id: 'petrolisthes-galathinus', commonName: "Spotted porcelain crab", scientificName: 'Petrolisthes galathinus',
    category: 'Crustaceans', subcategory: 'Porcelain crabs', waterTypes: ['Marine'],
    aliases: ["Porcelain crab"], summary: "Small marine porcelain crab that filter-feeds by sweeping suspended food particles from the water.", caution: "Provide suitable suspended foods and stable rockwork. Do not assume every porcelain crab has the same host requirements as anemone-associated Neopetrolisthes.",
    sourceUrl: "https://reefs.com/magazine/aquarium-invertebrates-crabs-in-the-marine-aquarium/", batch: 63, references: ["https://reefs.com/magazine/aquarium-invertebrates-crabs-in-the-marine-aquarium/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ['Pre-add screen compared this taxon against the AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10 and current CITES/TOPS taxon schedules. No exact listed-taxon match was identified. This is not legal clearance for collection, import, possession, trade or transport.'],
    reviewedOn: '2026-12-30', status: 'Research candidate — not verified for stocking advice'
  },
  
  {
    id: 'za-marine-turbo-fluctuosus', commonName: "Mexican turbo snail", scientificName: 'Turbo fluctuosus',
    category: 'Snails and molluscs', subcategory: "Grazing snails", waterTypes: ['Marine'],
    aliases: ["Mexican turbo","Turbo grazer","Chevron snail"], summary: "A large Eastern Pacific turbo snail and vigorous algae grazer, often sold as the Mexican Turbo. It may reach about 8.5 cm and is mostly nocturnal.",
    caution: "Needs a mature marine aquarium with abundant algae-covered rock. Larger individuals can dislodge loose coral frags and rockwork; if it weakens or repeatedly falls from surfaces, check for starvation. Supplement with nori or algae tablets when natural food is inadequate.",
    sourceUrl: "https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23", batch: 64, references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2770","https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23","https://www.qualitymarine.com/quality-marine/invertebrates/shell-snails/turbo/turbo-57015/","https://tropical-fish-keeping.com/the-mexican-turbo-snail-turbo-fluctuosa-turbo-fluctuosus.html"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Saltcorner reports an Eastern Pacific range, shallow intertidal habitat, maximum size about 8.5 cm and predominantly nocturnal grazing on green/brown algae. It warns that food shortage can cause weakness and falling from rock/glass, and that a dead animal can quickly foul water.","Saltcorner's Living Marine Aquarium Manual gives a 20–26°C preferred range and notes large animals may knock over unsecured items; Quality Marine provides SG 1.023–1.025, pH 8.1–8.4 and dKH 8–12 as trade guidance.","Tropical Fish Keeping describes separate sexes and no external sexual dimorphism; this is secondary husbandry information and does not establish a repeatable captive breeding protocol.","No universal minimum tank volume, fixed feeding frequency or portion size is established."],
    researchUpdateBatch: 104,
    profile: {"identification":"A robust, thick-shelled Mexican turbo snail with a greenish-brown shell and brown-and-white chevron markings. Aquarium specimens are often sold at 2.5–5 cm, but adults can reach about 8.5 cm.","origin":"Eastern Pacific, from Baja California and the Gulf of California south toward Peru and the Galápagos.","habitat":"Shallow rocky intertidal habitat where algae and diatoms grow on rock and rubble.","aquariumRequirements":"A mature marine aquarium with ample algae-covered rock and stable conditions. Adult size and strength mean loose rockwork and coral frags must be secured.","substrate":"Stable rockwork and hard grazing surfaces; sand or fine gravel may be present but no deep sand bed is required.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration; no special filtration rate is established.","lighting":"No species-specific lighting intensity is established; maintain a normal marine day-night cycle and enough light for natural algal growth.","waterParameters":"Specific gravity 1.023–1.025, pH 8.1–8.4 and dKH 8–12 are trade-source guidance; maintain stability rather than treating these as experimental limits.","temperature":"Saltcorner gives 20–26°C; aquarium trade sources vary. Treat this as a practical published range, not a proven tolerance boundary.","feeding":"Mostly nocturnal grazer of green and brown algae and diatoms. If natural food becomes inadequate, provide dried seaweed/nori or vegetable-based algae tablets. Weakness and repeated falling from rock or glass can indicate starvation; remove decaying food promptly.","suitableTankmates":"Peaceful fish and invertebrates that do not prey on snails; allow enough grazing area and avoid overstocking grazers.","incompatibleSpecies":"Avoid pufferfish, triggerfish and shell-crushing crabs. Secure loose rockwork and coral frags against large animals.","commonProblems":"Starvation in clean tanks; dislodged coral frags or loose decorations; transport and acclimation stress.","communitySuitability":{"verdict":"Conditional","reason":"A useful algae grazer in a mature, spacious marine system, but adult size and food demand make it unsuitable for small or algae-poor tanks."},"reproduction":{"breedingConditions":"Separate sexes are reported, but a repeatable home-aquarium spawning and larval-rearing protocol was not established.","eggsOrYoung":"Species-specific captive larval development and rearing diet remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile based on species-specific aquarium and natural-history sources. No universal minimum tank volume, fixed feeding ration or home-breeding protocol is established."},
    reviewedOn: "2027-01-01", status: 'Researched profile — care guidance available'
  },
  {
    id: 'za-marine-astraea-tecta', commonName: "West Indian star-shell", scientificName: "Lithopoma tectum",
    category: 'Snails and molluscs', subcategory: "Grazing snails", waterTypes: ['Marine'],
    aliases: ["Astraea tecta","Astraea tecta tecta","West Indian starsnail","Astraea star snail","Astraea turbo snail","Star snail","Conehead snail"], summary: "West Indian star-shell (*Lithopoma tectum*) is a Caribbean herbivorous gastropod with a broad, flattened base and raised shell knobs. The accepted name is *Lithopoma tectum*; *Astraea tecta* is a synonym.",
    caution: "A mature marine aquarium with algal growth and secure rockwork may support it, but some individuals can struggle to right themselves after overturning. A retailer's 10-gallon minimum is not treated as a universal adult minimum.",
    sourceUrl: "https://www.itis.gov/servlet/SingleRpt/SingleRpt?print_version=PRT&search_topic=TSN&search_value=70119", batch: 64, references: ["https://itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=70119","https://www.liverocknreef.com/catalog/snails-and-conchs/astraea-turbo-snail-astraea-tecta-8873.html","https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?cat=TAB_DESCRIPTION&epi=7&id=6897"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["ITIS recognises Lithopoma tectum (Lightfoot, 1786) as the valid name and lists Astraea tecta as a synonym. Keep one canonical record and make the former name searchable.","Natural-history sources place it on Caribbean reefs and seagrass beds, commonly in crevices at about 2–10 m. The shell is usually around 4 cm and may reach 6 cm; it is herbivorous.","Aquarium retailers describe smaller specimens, often around 2.5 cm to just over 1 inch, grazing algae, diatoms and cyanobacteria on live rock, usually at night. These aquarium figures should not replace the larger natural-history adult size.","Some Astraea-type snails cannot right themselves reliably when overturned; check and carefully right an animal that remains inverted. A 10 US gallon retailer minimum is not independently validated."],
    researchUpdateBatch: 104,
    reviewedOn: "2027-01-01", status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-tectus-fenestratus', commonName: "Turban snail", scientificName: 'Tectus fenestratus',
    category: 'Snails and molluscs', subcategory: "Grazing snails", waterTypes: ['Marine'],
    aliases: ["Windowed turban snail"], summary: "A marine top-shell candidate with a serious short-term captive-survival warning. In a 53-day comparison, only 2 of 20 tested animals survived; this result should not be hidden behind generic 'hardy trochus' advice.",
    caution: "Do not recommend as a routine cleanup snail on the current evidence. The study's poor survival occurred alongside unstable water conditions, so it does not prove inevitable failure in every aquarium, but it is a strong caution. Species-specific long-term husbandry remains unverified.",
    sourceUrl: "https://www.reef2reef.com/ams/choosing-cleanup-crew-critters.107/", batch: 64, references: ["https://pmc.ncbi.nlm.nih.gov/articles/PMC6023205/","https://www.reef2reef.com/ams/choosing-cleanup-crew-critters.107/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Watson et al. (2018) directly compared three marine gastropods in aquarium conditions over 53 days. Turbo bruneus showed strong survival and growth, whereas Tectus fenestratus survival was very poor (2 of 20).","The study also reported water-quality instability, including nitrite spikes and pH falling below 8 in some experimental tanks. Therefore the result is a warning about observed captive performance, not a clean proof that species-level husbandry can never succeed.","Do not transfer the successful Turbo bruneus results or generic Trochus/Tectus retailer advice to this species. No reliable long-term home-aquarium profile, fixed diet schedule or breeding protocol was established."],
    researchUpdateBatch: 104,
    reviewedOn: "2027-01-01", status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-trochus-histrio', commonName: "Banded trochus snail", scientificName: 'Trochus histrio',
    category: 'Snails and molluscs', subcategory: "Grazing snails", waterTypes: ['Marine'],
    aliases: ["Histrio trochus"], summary: "A valid marine top-shell species recorded in intertidal collections in Japan. Available evidence in this review establishes identity and natural occurrence, but not species-specific aquarium husbandry.",
    caution: "No stocking profile is recommended yet. Generic Trochus care is not enough to confirm this species' captive diet, adult size under aquarium conditions, temperature range, minimum tank size or long-term survival.",
    sourceUrl: "https://www.practicalfishkeeping.co.uk/features/keeping-turbo-and-friends/", batch: 64, references: ["https://www.godac.jamstec.go.jp/bismal/e/view/9025467","https://www.practicalfishkeeping.co.uk/features/keeping-turbo-and-friends/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["BISMaL lists Trochus histrio Reeve, 1848 as a recognised species and includes intertidal occurrence records from Cape Bansho, Japan, at approximately 0.5–1.8 m depth.","Practical Fishkeeping discusses aquarium trochus snails as a group, but does not establish that its husbandry observations apply to T. histrio specifically.","Do not infer captive suitability or breeding from the genus alone; species-level aquarium evidence remains insufficient."],
    researchUpdateBatch: 104,
    reviewedOn: "2027-01-01", status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-turbo-castanea', commonName: "Chestnut turbo snail", scientificName: 'Turbo castanea',
    category: 'Snails and molluscs', subcategory: "Grazing snails", waterTypes: ['Marine'],
    aliases: ["Chestnut turban snail","Orange turbo snail"], summary: "A smaller Caribbean chestnut turban snail, generally reported around 5 cm maximum. Aquarium references describe grazing on film and hair algae and a lower risk of disturbing rockwork than larger Turbo snails.",
    caution: "Needs a mature marine aquarium with enough natural algae. Supplement with dried seaweed or algae-based food if grazing is insufficient; do not add it to a newly set-up or algae-poor tank. No universal minimum tank volume is established.",
    sourceUrl: "https://www.qualitymarine.com/news/the-scoop-on-snails/", batch: 64, references: ["https://www.reefcleaners.org/chestnut-turban-snail","https://www.qualitymarine.com/quality-marine/invertebrates/shell-snails/turbo/chestnut-turbo-57078/","https://www.bluezooaquatics.com/productDetail.asp?cid=82&did=2&pid=1246","https://www.qualitymarine.com/news/the-scoop-on-snails/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Quality Marine reports Turbo castanea to about 2 inches (5 cm), with film-algae and hair-algae grazing; it is smaller and less likely to disturb aquascaping than larger Turbo species.","Reef Cleaners independently confirms rock/glass grazing and a smaller adult size, describing it as less likely to knock loose objects over.","Quality Marine lists SG 1.023–1.025, pH 8.1–8.4, dKH 8–12 and 22–26°C as trade husbandry values. These are not controlled physiological limits.","Blue Zoo and other trade listings use a 24-gallon minimum; this is not a validated universal minimum."],
    researchUpdateBatch: 104,
    profile: {"identification":"A compact chestnut turban snail with a rounded brown, green or white-banded shell; reported adult size is about 5 cm (2 inches).","origin":"Caribbean and western Atlantic; confirm provenance for individual specimens because aquarium trade listings may use mixed stock.","habitat":"Rock and glass surfaces where it grazes film and hair algae.","aquariumRequirements":"A mature marine aquarium with established live rock and sufficient algal growth. It is smaller and generally less likely to overturn aquascaping than larger turbo snails, but secure fragile décor.","substrate":"Rock and glass for grazing; stable rockwork and crevices for shelter.","filtration":"Maintain stable marine water and mature biological filtration; no unique filtration requirement is established.","lighting":"No species-specific lighting intensity is established; provide a normal marine day-night cycle.","waterParameters":"Quality Marine gives SG 1.023–1.025, pH 8.1–8.4 and dKH 8–12; use as trade guidance, not a controlled tolerance range.","temperature":"Quality Marine gives 22–26°C (72–78°F); no controlled tolerance range was found.","feeding":"Consumes film algae and hair algae. If natural algae is insufficient, offer dried seaweed/nori or vegetable-based algae food. Check body condition and grazing activity; do not leave uneaten supplements to decay.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid pufferfish, triggerfish and shell-crushing crabs; secure unstable rockwork.","commonProblems":"Starvation in overly clean tanks; copper exposure; injury if trapped under unstable rockwork.","communitySuitability":{"verdict":"Conditional","reason":"A smaller grazing snail for established marine aquaria with sufficient film and hair algae; not suitable for algae-poor systems."},"reproduction":{"breedingConditions":"No repeatable species-specific home-aquarium breeding protocol was found.","eggsOrYoung":"Species-specific larval details remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific aquarium trade observations. Numeric water values are retailer guidance; universal minimum volume and breeding details remain unknown."},
    reviewedOn: "2027-01-01", status: 'Researched profile — care guidance available'
  },
  {
    id: 'za-marine-cerithium-litteratum', commonName: "Lettered cerith snail", scientificName: 'Cerithium litteratum',
    category: 'Snails and molluscs', subcategory: "Sand and detritus snails", waterTypes: ['Marine'],
    aliases: ["Lettered cerith","Cerith snail"], summary: "A marine cerith snail listed in aquarium literature, but the sources checked do not provide reliable species-specific adult size, diet, water targets or captive survival evidence.",
    caution: "Do not copy care values from other Cerithium species or use a generic Cerith label as proof of identity. A complete aquarium profile is not yet supported.",
    sourceUrl: "https://www.practicalfishkeeping.co.uk/features/keeping-turbo-and-friends/", batch: 64, references: ["https://www.practicalfishkeeping.co.uk/features/keeping-turbo-and-friends/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["The earlier Practical Fishkeeping source discusses Turbo and other common aquarium snails but does not provide a distinct, verified care profile for Cerithium litteratum.","No species-specific captive diet, adult size, water range, feeding schedule, breeding protocol or long-term aquarium survival evidence was found in this review.","Keep this identity separate from other Cerithium records; do not merge it with C. caeruleum or C. lutosum."],
    researchUpdateBatch: 104,
    reviewedOn: "2027-01-01", status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'za-marine-elysia-crispata', commonName: 'Lettuce sea slug', scientificName: 'Elysia crispata',
    category: 'Snails and molluscs', subcategory: 'Sea slugs and sea hares', waterTypes: ['Marine'],
    aliases: ['Lettuce slug', 'Common lettuce slug', 'Tridachia crispata', 'Elysia clarki', 'Elysia (Tridachia) schrammi', 'Elysia (Elysiobranchus) verrilli', 'Elysia (Tridachia) crispata var. schiadura'],
    summary: "A tropical photosynthetic sea slug that retains chloroplasts from the macroalgae it eats. Laboratory-reared animals fed on Bryopsis; older animals can also use Acetabularia.",
    caution: "Specialist-only. Do not add unless suitable living food algae can be supplied continuously. Published laboratory culture used 25°C, salinity 35 and a 12:12 light cycle; these are controlled study conditions, not a guaranteed home-aquarium tolerance range. Laboratory-reared animals lived about one year.",
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=420572', batch: 69,
    references: ["https://pmc.ncbi.nlm.nih.gov/articles/PMC12837971/","https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2025.1580478/full"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["The 2026 peer-reviewed study reports multi-generation laboratory culture. Newly hatched juveniles fed on Bryopsis; older animals could also use Acetabularia acetabulum.","A 2025 study maintained animals at 25°C and salinity 35 ppt under a 12:12 light cycle, feeding Bryopsis. These are controlled culture conditions, not full tolerance limits.","The rearing study reports maturity at about six months and a laboratory lifespan of roughly one year.","This is a specialist macroalgae feeder, not a general-purpose hair-algae cleaner. No universal home aquarium volume or feeding frequency is established."],
    profile: {"identification":"A ruffled tropical sacoglossan sea slug that retains chloroplasts from the macroalgae it eats.","origin":"Tropical western Atlantic and Caribbean region.","habitat":"Shallow tropical marine habitats where suitable food macroalgae grow.","aquariumRequirements":"Specialist macroalgae system only. Maintain a dependable supply or culture of living Bryopsis; older animals can also use Acetabularia. No universal minimum volume is established.","substrate":"Stable surfaces with access to the living macroalgae used as food.","filtration":"Reliable marine filtration; protect the small slug from pump and filter intakes.","lighting":"Published laboratory culture used a 12-hour light and 12-hour dark cycle; this is a research condition, not a universal lighting prescription.","waterParameters":"Laboratory culture used artificial seawater at salinity 35 ppt. This is not a complete tolerance range.","temperature":"25°C was used in published laboratory culture; treat this as a research condition, not a proven narrow optimum.","feeding":"Feed suitable living macroalgae. Newly hatched juveniles fed on Bryopsis; older animals could also use Acetabularia. Do not assume prepared foods or arbitrary nuisance algae are accepted. Keep suitable food available and remove decaying algae.","suitableTankmates":"Only carefully selected, non-predatory marine tankmates in a dedicated system.","incompatibleSpecies":"Avoid fish or invertebrates that prey on small sea slugs and avoid housing it where its required food algae are continually removed.","commonProblems":"Starvation when the correct macroalgae is absent; pump-intake injury; and short captive lifespan. Laboratory-reared animals generally lived about one year.","communitySuitability":{"verdict":"Conditional","reason":"A specialist species for a dedicated system with reliable living Bryopsis and controlled conditions. It is not a general-purpose algae cleaner or routine community addition."},"reproduction":{"breedingConditions":"A 2026 laboratory study successfully reared multiple generations. Animals matured at about six months and spawned egg masses under controlled culture conditions.","eggsOrYoung":"Egg masses develop through larval stages before metamorphosis to crawling juveniles. Newly hatched juveniles immediately required suitable Bryopsis.","parentalCare":"No parental care is reported; larvae and juveniles require suitable food and controlled rearing conditions."},"southAfricaStatus":"","researchStatus":"Species-specific laboratory rearing and feeding evidence is available. Home aquarium success depends on maintaining the correct living macroalgae; no universal tank size or feeding frequency is established."},
    researchUpdateBatch: 102,
    reviewedOn: '2027-01-01', status: 'Researched profile — care guidance available'
  },
  {
    id: 'za-marine-aplysia-juliana', commonName: 'Walking sea hare', scientificName: 'Aplysia juliana',
    category: 'Snails and molluscs', subcategory: 'Sea slugs and sea hares', waterTypes: ['Marine'],
    aliases: ['Sucker-foot sea hare', 'Walking seahare', 'Aplysia (Metaplysia) badistes', 'Aplysia brunnea', 'Aplysia hamiltoni', 'Aplysia juliana var. quoyana', 'Aplysia petiti', 'Aplysia rangiana', 'Aplysia sandvichensis', 'Aplysia sibogae', 'Aplysia woodi', 'Syphonota bipes', 'Tethys capensis'],
    summary: "A large marine sea hare reaching about 20 cm. Species-specific research identifies Ulva (sea lettuce) as its preferred food; it should not be assumed to eat every nuisance algae.",
    caution: "Specialist herbivore. Only consider it where a reliable supply of fresh suitable Ulva is available. It can grow large and may release defensive secretions when disturbed. Aquarium-specific long-term care and minimum tank size are not established.",
    sourceUrl: 'https://niwa.co.nz/coasts/critter-week/critter-of-the-week-all-about-sea-hares', batch: 68,
    references: ["https://niwa.co.nz/coasts/critter-week/critter-of-the-week-all-about-sea-hares","https://collections.museumsvictoria.com.au/species/14306","https://www.journals.uchicago.edu/doi/10.2307/1539550"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Museum Victoria records Aplysia juliana to about 20 cm, from tidal pools and seagrass beds to around 20 m depth; its diet is herbivorous.","NIWA identifies Ulva as a favourite food. A 1965 feeding study found strong orientation and feeding responses to Ulva lactuca.","Its cosmopolitan tropical and temperate distribution does not establish a home-aquarium temperature range.","No reliable species-specific aquarium volume, temperature target, feeding schedule or compatibility matrix was found."],
    researchUpdateBatch: 102,
    reviewedOn: '2027-01-01', status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'za-marine-dolabella-auricularia', commonName: 'Wedge sea hare', scientificName: 'Dolabella auricularia',
    category: 'Snails and molluscs', subcategory: 'Sea slugs and sea hares', waterTypes: ['Marine'],
    aliases: ['Donsol sea hare', 'Blunt-end sea hare', 'Anvil sea hare', 'Patella auricularia', 'Aplysia ecaudata', 'Aplysia gigas', 'Aplysia hasseltii', 'Aplysia teremidi', 'Aplysia truncata', 'Dolabella andersoni', 'Dolabella callosa', 'Dolabella cheni', 'Dolabella ecaudata', 'Dolabella gigas', 'Dolabella hasseltii', 'Dolabella rumphii', 'Dolabella variegata'],
    summary: "A large Indo-Pacific sea hare and broad macroalgae grazer, reaching about 40 cm. It needs a constant supply of suitable seaweed and a spacious mature marine aquarium.",
    caution: "Expert-level and conditional. Saltcorner lists 22–28°C, specific gravity 1.023–1.025, pH 8.0–8.4 and a 100-US-gallon minimum; treat these as one aquarium reference, not a controlled universal standard. It can release an ink cloud when disturbed and may starve after algae is depleted.",
    sourceUrl: 'https://www.qualitymarine.com/quality-marine/invertebrates/nudibranchs/dolabella/dolabella-sea-hare-55025/', batch: 67,
    references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2828","https://link.springer.com/article/10.1007/s00227-024-04483-6","https://www.qualitymarine.com/quality-marine/invertebrates/nudibranchs/dolabella/dolabella-sea-hare-55025/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Saltcorner reports a maximum size around 40 cm, shallow Indo-West Pacific habitat associated with seaweed and seagrass, and a constant need for algae or nori in captivity.","Saltcorner lists 22–28°C, specific gravity 1.023–1.025, pH 8.0–8.4 and a 100-US-gallon minimum. These are source-specific husbandry values, not experimentally established limits.","A 2024 Marine Biology study describes Dolabella auricularia as a generalist herbivore consuming red, brown and green algae and seagrass.","Saltcorner reports ink release when disturbed and an approximate one-year lifespan. Avoid rough handling and protect pump intakes.","It is not a low-maintenance cleanup snail; no fixed daily portion or feeding frequency is established."],
    profile: {"identification":"A large, blunt-ended marine sea hare with a reduced internal shell and broad posterior body disc; it can reach about 40 cm.","origin":"Indo-West Pacific.","habitat":"Shallow intertidal and subtidal areas with seaweed and seagrass, commonly around 2–10 m.","aquariumRequirements":"Expert-level, spacious mature marine aquarium with a constant supply of suitable macroalgae. Saltcorner lists 100 US gallons as a minimum reference; plan around adult size and do not treat this as a guarantee of suitability.","substrate":"Stable rockwork and open areas with access to algae and seagrass-like food surfaces.","filtration":"Robust biological filtration and good water quality. Have activated carbon and a water-change response available in case of ink release.","lighting":"No species-specific light intensity is required by the sources reviewed.","waterParameters":"Saltcorner lists specific gravity 1.023–1.025 and pH 8.0–8.4. These are aquarium-reference values, not experimentally established tolerance limits.","temperature":"Saltcorner lists 22–28°C.","feeding":"Requires a constant supply of suitable macroalgae and nori. Research reports broad herbivory across green, red and brown algae and seagrass. Provide enough food to match its large appetite, remove decaying leftovers and do not rely solely on nuisance algae.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on or injure sea hares.","incompatibleSpecies":"Avoid predators, aggressive tankmates and exposed pump intakes. Disturbance can trigger an ink cloud.","commonProblems":"Starvation after algae is depleted; water-quality deterioration after uneaten algae or ink release; pump injury; and a short lifespan (Saltcorner reports about one year).","communitySuitability":{"verdict":"Conditional","reason":"A large expert-level herbivore for a spacious, mature marine aquarium with a constant macroalgae supply and a plan for defensive ink release. Not a routine cleanup-crew animal."},"reproduction":{"breedingConditions":"Sea hares are simultaneous hermaphrodites and lay gelatinous egg strings. Species-specific home-aquarium larval rearing conditions were not established.","eggsOrYoung":"Eggs occur in long gelatinous strings; larval development is marine and requires suitable rearing conditions.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Species-specific aquarium and natural-history sources support size, diet, water-reference values, ink release and lifespan. No reliable home-breeding protocol or fixed feeding portion is established."},
    researchUpdateBatch: 102,
    reviewedOn: '2026-12-30', status: 'Researched profile — care guidance available'
  },
  {
    id: 'za-marine-berghia-stephanieae', commonName: 'Berghia nudibranch', scientificName: 'Berghia stephanieae',
    category: 'Snails and molluscs', subcategory: 'Sea slugs and sea hares', waterTypes: ['Marine'],
    aliases: ['Aiptasia-eating nudibranch', 'Aeolidiella stephanieae'],
    summary: "A small specialist nudibranch that feeds on Aiptasia glass anemones. It is useful only where an established Aiptasia food source is available; it does not switch to ordinary prepared foods when prey is gone.",
    caution: "Specialist-only. Do not introduce it to an aquarium with only a few Aiptasia or where pumps, filter intakes or predators can remove it. Once prey is exhausted, it will starve unless moved to another system with suitable Aiptasia.",
    sourceUrl: 'https://www.practicalfishkeeping.co.uk/features/marine-hitchhikers-natural-pest-control-for-reef-tanks', batch: 66,
    references: ["https://www.sciencedirect.com/science/article/pii/S2352513426002760","https://www.practicalfishkeeping.co.uk/features/marine-hitchhikers-natural-pest-control-for-reef-tanks"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["The 2026 Aquaculture Reports paper documents a controlled breeding protocol for Berghia stephanieae and its prey Exaiptasia diaphana, producing up to 10,000 juvenile nudibranchs per month from five breeding pairs.","Its specialist prey is Aiptasia/Exaiptasia anemones. It is not a general algae grazer and does not accept ordinary prepared foods as a substitute.","Captive breeding is technically achievable, but a sustained prey supply is still required in the display aquarium.","Protect the animal from pump/filter intakes and from fish or invertebrates that prey on small nudibranchs."],
    profile: {"identification":"A small aeolid nudibranch with cerata along the back, commonly sold as the Aiptasia-eating Berghia.","origin":"Western Atlantic and Caribbean aquarium-trade populations; source populations may vary.","habitat":"Marine reef environments where Aiptasia or Exaiptasia anemones are present.","aquariumRequirements":"Dedicated marine system or established reef aquarium with a sustained Aiptasia food supply. Protect the animal from pump and filter intakes. Do not introduce it when prey is too scarce to sustain it.","substrate":"Live rock and surfaces carrying Aiptasia; avoid exposed suction points.","filtration":"Protect intakes with fine guards or sponge prefilters and maintain stable marine water quality.","lighting":"No species-specific lighting requirement was established.","waterParameters":"No species-specific temperature, pH or salinity range was validated; maintain stable marine conditions suitable for its Aiptasia prey.","temperature":"No verified species-specific target range established.","feeding":"Feeds on Aiptasia or Exaiptasia anemones. It does not switch to prepared food or algae when prey is exhausted. Ensure prey remains available or transfer it to another infested system.","suitableTankmates":"Reef fish and invertebrates that do not prey on nudibranchs.","incompatibleSpecies":"Avoid known nudibranch predators and exposed pump or filter intakes.","commonProblems":"Starvation when Aiptasia is depleted; being sucked into pumps or filters; and predation by tankmates.","communitySuitability":{"verdict":"Conditional","reason":"Useful only as a specialist biological-control animal in an aquarium with enough Aiptasia. Not a general cleanup animal and not suitable once its prey is exhausted."},"reproduction":{"breedingConditions":"A 2026 Aquaculture Reports study established controlled breeding of B. stephanieae and its Aiptasia prey, producing up to 10,000 juveniles monthly from five breeding pairs.","eggsOrYoung":"Egg ribbons produce juvenile nudibranchs; the published protocol includes controlled rearing of the prey anemone and nudibranch stages.","parentalCare":"No parental care is provided; successful rearing depends on maintaining prey culture and controlled conditions."},"southAfricaStatus":"","researchStatus":"Species-specific prey requirements and a peer-reviewed captive breeding protocol are established. A universal display-tank minimum and exact home-aquarium water target were not established."},
    researchUpdateBatch: 102,
    reviewedOn: '2027-01-01', status: 'Researched profile — care guidance available'
  },
  {
    id: 'za-marine-cerithium-caeruleum', commonName: "East African cerith snail", scientificName: 'Cerithium caeruleum',
    category: 'Snails and molluscs', subcategory: "Sand and detritus snails", waterTypes: ['Marine'],
    aliases: ["Cerith sand snail","Blue cerith"], summary: "East African cerith snail, up to about 30 mm, that forages over sand, rock and glass for film algae, diatoms, hair algae, detritus and some cyanobacteria. It is most active at night.",
    caution: "Requires a mature marine aquarium with an available substrate food supply. It may remain withdrawn or dormant for up to about 72 hours after introduction; monitor for deterioration rather than assuming immediate movement. No fixed minimum tank size or feeding schedule is established.",
    sourceUrl: "https://www.korallenland.de/wirbellosen-lexikon/cerithium-caeruleum/", batch: 65, references: ["https://www.reefcleaners.org/east-african-cerith","https://www.liveaquaria.com/products/black-sand-cerith-snail","https://www.korallenland.de/wirbellosen-lexikon/cerithium-caeruleum/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Reef Cleaners identifies Cerithium caeruleum as the East African Cerith and reports a maximum size of about 30 mm.","The same species page lists sand, rocks and glass as foraging surfaces and film algae, diatoms, hair algae, detritus and some cyanobacteria as food. Activity is mainly nocturnal.","Reef Cleaners warns that the snail may show dormancy after introduction and advises allowing at least 72 hours to begin moving; treat this as a retailer observation, not a guaranteed acclimation period.","LiveAquaria also lists the exact species under the trade name Black Sand Cerith, but its broad cerith care figures are not used to create precise species water limits."],
    researchUpdateBatch: 104,
    profile: {"identification":"A medium-sized East African cerith with a tapered, many-whorled shell; Reef Cleaners reports about 25–30 mm maximum length.","origin":"East African coast and western Indian Ocean according to aquarium trade identification.","habitat":"Sand, rock and glass in marine aquaria; naturally associated with shallow coastal substrate and hard surfaces.","aquariumRequirements":"Mature marine aquarium with both substrate and hard surfaces. It can become dormant for a period after introduction; observe it before assuming it is dead, but investigate if there is no response or tissue decay.","substrate":"Sand, rock and glass; it spends much of its time foraging across substrate and hard surfaces.","filtration":"Use mature biological filtration and stable, well-oxygenated marine water. No special filtration rate has been demonstrated for this species.","lighting":"No species-specific lighting intensity is established; maintain a normal day-night cycle and enough light for natural algal growth where the animal grazes.","waterParameters":"No reliable species-specific numeric pH/salinity target established in the reviewed sources; maintain stable marine conditions.","temperature":"No independently verified species-specific temperature range found.","feeding":"Nocturnal omnivorous grazer/scavenger: film algae, diatoms, hair algae, detritus and some cyanobacteria. Maintain natural substrate food; supplement only if needed and remove uneaten food. No fixed feeding schedule is established.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid known snail predators such as pufferfish, triggerfish and shell-crushing crabs; secure rockwork and fragile coral frags where the animal is large or heavy.","commonProblems":"Temporary dormancy after introduction; starvation in bare or very clean tanks; predation by snail-eating animals.","communitySuitability":{"verdict":"Conditional","reason":"Keep only in a mature marine aquarium that can meet its species-specific food and habitat needs. Do not use it as a substitute for nutrient control or assume all reef setups are suitable."},"reproduction":{"breedingConditions":"Separate sexes and broadcast spawning are reported for many marine gastropods in this group, but a repeatable home-aquarium breeding protocol has not been established for this species.","eggsOrYoung":"Larval development is expected to include a planktonic stage for the species/group where documented; species-specific settlement and larval food requirements remain unverified.","parentalCare":"No parental care is reported; development is external."},"southAfricaStatus":"","researchStatus":"Profile based on species-specific aquarium or natural-history sources. Unsupported minimum tank sizes, fixed feeding portions and breeding schedules have not been invented."},
    reviewedOn: "2027-01-01", status: "Researched profile — care guidance available"
  },
  {
    id: 'za-marine-nassarius-vibex', commonName: "Common Nassarius snail", scientificName: 'Nassarius vibex',
    category: 'Snails and molluscs', subcategory: "Sand and detritus snails", waterTypes: ['Marine'],
    aliases: ["Nassarius snail","Small Nassarius"], summary: "A small sand-burrowing marine Nassarius that emerges rapidly when it detects food. It is a meaty-food scavenger, not an algae eater.",
    caution: "Needs a mature marine aquarium with suitable sand and enough meaty food. Do not stock in a clean, lightly fed system that cannot support scavengers. No reliable species-specific minimum volume, fixed feeding frequency or ration is established.",
    sourceUrl: "https://www.aquaticcommunity.com/SwSnails/", batch: 65, references: ["https://www.reefcleaners.org/100-nassarius-vibex","https://www.aquaticcommunity.com/SwSnails/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Reef Cleaners directly describes Nassarius vibex as a sand-stirring scavenger that emerges when it detects food.","It explicitly states that N. vibex does not eat algae; it consumes detritus and leftover fish food. Reported size is about 0.6 inches (roughly 15 mm) long and 0.5 inches high.","LiveAquaria's genus-level guide confirms Nassarius snails bury in sand and emerge to eat leftover food, detritus and decaying matter. This supports general behaviour but does not supply species-specific parameters.","Do not add a fixed stocking ratio or feeding schedule from generic Nassarius pages; the appropriate number depends on food availability and sand area."],
    researchUpdateBatch: 104,
    profile: {"identification":"A small marine Nassarius with an elongated, pointed shell; Reef Cleaners reports around 15 mm shell length and 12–13 mm height.","origin":"Western Atlantic / Caribbean trade species; verify exact provenance for individual specimens.","habitat":"Burrows in marine sand and emerges rapidly when it detects food in the water.","aquariumRequirements":"Established marine aquarium with a suitable sand bed and a dependable supply of meaty food. Do not add to a lightly fed or very clean tank where scavenging opportunities are insufficient.","substrate":"Fine marine sand deep enough for the animal to bury itself; open sand surface for emergence and foraging.","filtration":"Use mature biological filtration and stable, well-oxygenated marine water. No special filtration rate has been demonstrated for this species.","lighting":"No species-specific lighting intensity is established; maintain a normal day-night cycle and enough light for natural algal growth where the animal grazes.","waterParameters":"No species-specific water chemistry range confirmed from the reviewed evidence; keep stable marine salinity and pH.","temperature":"No species-specific temperature range confirmed.","feeding":"Carnivorous scavenger of leftover fish food and detritus; it does not eat algae. Provide controlled meaty foods when normal leftovers are insufficient and remove uneaten portions. No fixed species-specific feeding frequency or ration is established.","suitableTankmates":"Peaceful fish and invertebrates that will not eat or attack the snail.","incompatibleSpecies":"Avoid known snail predators such as pufferfish, triggerfish and shell-crushing crabs; secure rockwork and fragile coral frags where the animal is large or heavy.","commonProblems":"Starvation when there is too little meaty food; poor condition if mistaken for an algae-eating cleanup snail; sand-bed disturbance or predation by larger animals.","communitySuitability":{"verdict":"Conditional","reason":"Keep only in a mature marine aquarium that can meet its species-specific food and habitat needs. Do not use it as a substitute for nutrient control or assume all reef setups are suitable."},"reproduction":{"breedingConditions":"Separate sexes and broadcast spawning are reported for many marine gastropods in this group, but a repeatable home-aquarium breeding protocol has not been established for this species.","eggsOrYoung":"Larval development is expected to include a planktonic stage for the species/group where documented; species-specific settlement and larval food requirements remain unverified.","parentalCare":"No parental care is reported; development is external."},"southAfricaStatus":"","researchStatus":"Profile based on species-specific aquarium or natural-history sources. Unsupported minimum tank sizes, fixed feeding portions and breeding schedules have not been invented."},
    reviewedOn: "2027-01-01", status: "Researched profile — care guidance available"
  },
  {
    id: 'za-marine-strombus-alatus', commonName: "Florida fighting conch", scientificName: 'Strombus alatus',
    category: 'Snails and molluscs', subcategory: "Sand and detritus snails", waterTypes: ['Marine'],
    aliases: ["Fighting conch","Florida fighting conch"], summary: "Florida Fighting Conch (*Strombus alatus*) is a large western Atlantic sand-bed gastropod reaching about 10 cm. It searches sand for detritus and algae and is not the protected Queen Conch (*Strombus gigas*).",
    caution: "Provide an established marine system with open sand and sufficient natural food. It is much larger than a small cleanup snail; males may be territorial during mating. Avoid puffers and triggerfish that may prey on it. No fixed minimum tank volume is adopted.",
    sourceUrl: "https://sustainableaquatics.com/si-invertebrates/fighting-conch/", batch: 65, references: ["https://sustainableaquatics.com/si-invertebrates/fighting-conch/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Sustainable Aquatics identifies S. alatus as the Fighting Conch and reports a maximum size around 4 inches (10 cm).","It spends much of its time on and within the sand bed, feeding on detritus and algae; a sand bed is recommended even though the source says bare-bottom survival may occur.","The same source recommends one per 30 US gallons, but this is a trade stocking guideline, not a controlled minimum; AA does not publish it as a universal tank-size rule.","The source reports that males can be territorial during mating and identifies puffers and triggers as predators. The species is distinct from Strombus gigas; do not conflate the two."],
    researchUpdateBatch: 104,
    profile: {"identification":"A large Florida fighting conch with a pointed, sculptured shell and conspicuous eyes on extended stalks; aquarium sources report up to about 10 cm.","origin":"Western Atlantic: North Carolina and Florida through the Gulf of Mexico and Caribbean.","habitat":"Sandy bottoms and seagrass beds; spends much of its time moving over and partly within sand.","aquariumRequirements":"A spacious, established marine aquarium with open sand for foraging. A 30 US gallon per-animal suggestion appears in trade guidance but is not a controlled universal minimum; capacity should reflect adult size and available food.","substrate":"Provide open marine sand for burying and surface foraging; a rock-only layout is unsuitable.","filtration":"Maintain stable marine water and mature biological filtration; remove uneaten meaty foods and decaying material.","lighting":"No species-specific lighting requirement is established.","waterParameters":"No species-specific numeric pH/salinity range was independently reconciled in this review; maintain stable marine conditions.","temperature":"No species-specific temperature range was independently reconciled.","feeding":"Consumes detritus and algae collected from the sand bed. Ensure natural food is available; supplement with suitable marine foods if needed and remove uneaten portions. No fixed ration is established.","suitableTankmates":"Peaceful reef and fish-only tankmates that do not prey on large snails.","incompatibleSpecies":"Avoid puffers and triggerfish; males may be territorial during mating.","commonProblems":"Starvation in clean or lightly fed sand beds; territorial behaviour during mating; predation by snail-eating fish.","communitySuitability":{"verdict":"Conditional","reason":"Suitable only for established marine systems with adequate open sand, food and room for a large snail."},"reproduction":{"breedingConditions":"Sexes are separate; mating behaviour and male territoriality are reported. No home-aquarium larval-rearing protocol was established.","eggsOrYoung":"Species-specific egg and larval rearing details remain unverified.","parentalCare":"No parental care is expected."},"southAfricaStatus":"","researchStatus":"Profile based on aquarium trade and species accounts. The published 30-gallon stocking suggestion is not a controlled minimum; exact water targets and captive breeding remain evidence gaps."},
    reviewedOn: "2027-01-01", status: 'Researched profile — care guidance available'
  },
    {
    id: 'za-marine-cerithium-lutosum', commonName: "Variable cerith snail", scientificName: 'Cerithium lutosum',
    category: 'Snails and molluscs', subcategory: "Sand and detritus snails", waterTypes: ['Marine'],
    aliases: ["Dwarf cerith","Variable cerith","Cerithium variabile","Cerithium bermudae","Cerithium biminiense","Cerithium eriense","Cerithium ferrugineum","Cerithium mutabile","Cerithium rissoide","Cerithium sagre","Cerithium thomasiae","Cerithium versicolor","Cerithium alabastrum","Cerithium megasoma"],
    summary: "A small western Atlantic cerith, about 2 cm shell length, found on shallow reefs, bays, mangroves, seagrass, rock, sand and algae-covered surfaces. Generic dwarf-Cerith trade labels should not be treated as proof of this exact species' care.",
    caution: "Species identity and natural habitat are documented, but species-specific home-aquarium feeding rates, temperature limits, minimum tank size and breeding success are not established.",
    sourceUrl: "https://www.marinespecies.org/aphia.php?id=419522&p=taxdetails", batch: 70,
    references: ["https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Cerithium&SpeciesName=lutosum&print=&sps=","https://repository.si.edu/bitstream/handle/10088/5554/SCtZ-0510-Lo_res.pdf?isAllowed=y&sequence=1"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["SeaLifeBase reports a marine benthic species with a maximum size around 2 cm and depth range 0–8 m in the Western Central Atlantic.","Natural-history records place it on shallow reefs, bays, coves and mangrove areas, on algae, coral, rock, sand and seagrass.","Family-level feeding information should not be promoted as measured species-specific aquarium diet.","No reliable exact-species captive lifespan, feeding frequency, minimum tank volume or breeding protocol was found."],
    researchUpdateBatch: 102,
    reviewedOn: '2027-01-01', status: 'Research candidate — not verified for stocking advice'
  },


  {
    id: 'za-marine-nerita-polita',
    commonName: 'Polished Nerite',
    scientificName: 'Nerita polita',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Nerita polita', 'Nerita (Linnerita) polita', 'Nerita arriaca', 'Nerita bidens', 'Nerita bifasciata', 'Nerita flava', 'Nerita flavescens', 'Nerita lineolata', 'Nerita opaca', 'Nerita picta', 'Polished nerite'],
    summary: "A tropical Indo-West Pacific marine nerite, usually around 1–3 cm but reported up to about 4 cm. It grazes fine algae and biofilm on rocky surfaces, often at night.",
    caution: "Keep in a mature marine aquarium with natural grazing, stable water chemistry and a secure lid. Intertidal exposure to freshwater rain or air does not make it a freshwater aquarium species. Supplement algae only when natural grazing is insufficient; avoid prolonged low pH and copper exposure.",
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nerita+polita',
    batch: 73,
    references: ["https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nerita+polita","https://www.sealifebase.ca/summary/Nerita-polita.html","https://www.aquariumglaser.de/en/31-crayfishes-shrimps-crabs-snails-mussels/nerita-polita-2/","https://www.akvarieboden.net/products/nerita-polita","https://coastalpets.co.za/products/nerita-polita"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["WoRMS and SeaLifeBase recognise Nerita polita as a marine Indo-West Pacific species; aquarium sources report shell lengths from about 13 mm to 40 mm.","Field and aquarium accounts place it on upper rocky shores and algae-bearing hard surfaces. It can be exposed to air and transient freshwater in the upper intertidal zone, but this is not evidence for freshwater aquarium suitability.","Coastal Pets and LiveAquaria describe nocturnal film/hair-algae grazing, a secure-lid precaution and sensitivity to poor water quality. Akvarieboden reports pH should not remain below 8 for long periods.","Nerites have planktonic larvae; the sources reviewed do not establish routine successful captive breeding for this species. A 50 L trade suggestion is not adopted as a universal minimum."],
    researchUpdateBatch: 104,
    profile: {"identification":"A polished nerite with a variable dark, brown and pale shell pattern; shell size is reported from about 13 mm up to 40 mm.","origin":"Indo-West Pacific, with regional records extending to South Africa.","habitat":"Upper rocky shore and intertidal surfaces; experiences periods of emersion and changing salinity in nature, but remains a marine species for aquarium classification.","aquariumRequirements":"Mature marine aquarium with algae-bearing rock and glass, stable water chemistry and a secure lid. It may climb above the waterline; intertidal tolerance is not a recommendation to keep it in freshwater.","substrate":"Hard surfaces and some sand near rocks; provide secure places to graze and shelter.","filtration":"Maintain stable marine water and mature biological filtration; avoid copper exposure.","lighting":"No species-specific intensity is established; provide a normal day-night cycle and allow natural biofilm to grow.","waterParameters":"Aquarium sources advise avoiding prolonged pH below about 8. No robust consensus salinity or hardness range was established; keep stable marine salinity.","temperature":"No reliable species-specific aquarium temperature range was reconciled.","feeding":"Grazes fine algae and biofilm, often at night. Supplement with marine algae sheets or algae-based food only when natural growth is insufficient; remove uneaten food. No fixed ration is established.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on nerites.","incompatibleSpecies":"Avoid pufferfish, triggerfish, large wrasses and shell-crushing crabs; prevent escape above the waterline.","commonProblems":"Starvation in tanks with little biofilm; escape; shell deterioration in prolonged low-pH conditions; stress from abrupt acclimation.","communitySuitability":{"verdict":"Conditional","reason":"Can graze in a mature marine system with stable chemistry and a secure lid, but it may starve in clean tanks and is not a freshwater aquarium snail."},"reproduction":{"breedingConditions":"Separate sexes and planktonic larval development are reported for nerites; routine successful captive breeding for this species is not established.","eggsOrYoung":"Larvae are planktonic and have not been shown to be routinely reared to adulthood in home aquaria.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific field and aquarium sources. No universal minimum tank size or captive breeding protocol is established."},
    reviewedOn: "2027-01-01",
    status: 'Researched profile — care guidance available'
  },

  {
    id: 'za-marine-stomatella-auricula',
    commonName: 'Stomatella Snail',
    scientificName: 'Stomatella auricula',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Ear-shell', 'False ear shell', 'Stomatella varia', 'Gena varia', 'Stomatella auriculata'],
    summary: 'Small Indo-Pacific ear-shell gastropod with a low, ear-shaped shell partly covered by its mantle; about 1–2.5 cm and mainly nocturnal.',
    caution: 'A small peaceful algae grazer for mature marine rockwork. Published tank-size and temperature figures are single-source aquarium guidance, not controlled limits.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=527557&p=taxdetails',
    batch: 74,
    references: ["https://www.reeflex.net/tiere/741_Stomatella_auricula.htm","https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Reeflex reports intertidal to rocky-reef habitat, 1–2.5 cm size and nocturnal algae grazing; it is often introduced on live rock and coral.","No fixed daily ration or long-term captive lifespan is established; maintain biofilm and monitor body condition."],
    reviewedOn: '2027-01-01',
    researchUpdateBatch: 105,
    profile: {"identification":"Small Indo-Pacific gastropod with a low, ear-shaped shell partly covered by its mantle; reported adult size 1–2.5 cm.","origin":"Indo-Pacific.","habitat":"Rock crevices and rocky reefs from intertidal to shallow subtidal water.","aquariumRequirements":"Mature marine aquarium with live rock and established microalgae/biofilm. Mainly active after lights-out; 50 L trade suggestion is not a validated universal minimum.","substrate":"Live rock, crevices and hard surfaces.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"No species-specific intensity is established; provide a normal marine day-night cycle.","waterParameters":"No multi-source pH or salinity consensus; avoid abrupt changes.","temperature":"Reeflex lists 24.5–28.5°C, a single-reference range rather than a controlled tolerance study.","feeding":"Nocturnal grazer of algae and epiphytes. Keep natural biofilm available; no verified fixed ration or feeding frequency.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid predatory crabs, shrimp and fish that eat small snails.","commonProblems":"Starvation in overly clean aquaria, acclimation stress and predation by snail-eating tankmates.","communitySuitability":{"verdict":"Conditional","reason":"Species-specific aquarium observations are promising, but important long-term care and breeding details remain unverified."},"reproduction":{"breedingConditions":"No repeatable home-aquarium breeding protocol was established.","eggsOrYoung":"Species-specific larval and juvenile rearing details remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific natural-history and aquarium sources. No universal minimum volume or fixed feeding ration is invented."},
    status: 'Researched profile — care guidance available'},

  {
    id: 'za-marine-nassarius-distortus', commonName: 'Tongan Nassarius Snail', scientificName: 'Nassarius distortus',
    category: 'Snails and molluscs', subcategory: 'Sand and detritus snails', waterTypes: ['Marine'],
    aliases: ['Necklace nassa', 'Tiger sand snail', 'Super Tongan Nassarius', 'Tonga Nassarius', 'Nassarius (Niotha) distortus', 'Nassa distorta', 'Niotha distorta', 'Nassarius monile', 'Nassarius monilis', 'Nassa monile', 'Buccinum monile', 'Buccinum coronatum', 'Nassa lachrymosa'],
    summary: "A larger Indo-West Pacific Nassarius that buries in sand and emerges when it detects food. It is a scavenger of leftover meaty food and decaying material, not an algae grazer.",
    caution: "Needs an established marine aquarium with suitable sand and sufficient meaty food. It can starve in very clean or lightly fed tanks. Generic Nassarius guidance supports its feeding behaviour, but exact species-level minimum tank size and feeding frequency remain uncertain.",
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+distortus', batch: 71,
    references: ["https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+distortus","https://www.sealifebase.ca/summary/Nassarius-distortus","https://www.liveaquaria.com/blogs/species-spotlight/nassarius-sp-snails","https://tropical-fish-keeping.com/super-nassarius-snail-nassarius-distortus.html"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["SeaLifeBase reports a maximum shell height around 3.5 cm for Nassarius distortus; aquarium shipping sizes are often smaller.","LiveAquaria's genus-level guide describes the characteristic sand-burrowing and food-sensing behaviour of Nassarius, including consumption of leftovers and detritus; its exact-species page identifies N. distortus as the larger Super Tongan Nassarius.","Tropical Fish Keeping gives a 20 US gallon suggestion and recommends target-feeding meaty foods two or three times weekly when the aquarium does not provide enough scavenging food. This is secondary aquarium guidance, not a universal schedule.","Do not copy Nassarius vibex size or stocking ratios to this larger species; provide adequate food and monitor body condition."],
    researchUpdateBatch: 104,
    reviewedOn: "2027-01-01", status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'za-marine-turbo-bruneus',
    commonName: 'Brown Pacific Turban',
    scientificName: 'Turbo bruneus',
    category: 'Snails and molluscs',
    subcategory: 'Grazing snails',
    waterTypes: ['Marine'],
    summary: "An Indo-West Pacific turban snail with unusually useful short-term captive evidence: in a controlled 53-day aquarium study, all 20 tested animals survived and average body weight increased by about 34%.",
    caution: "The study demonstrates short-term captive performance, not a multi-year lifespan or breeding protocol. Keep in a mature marine aquarium with sufficient algal growth; identify it accurately because it is often confused with other traded Turbo snails.",
    sourceUrl: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0199516',
    batch: 83,
    aliases: ['Brown dwarf turban', 'Turbo brunneus', 'Turbo squamosus', 'Turbo ticaonicus', 'Lunatica brunea', 'Lunatica squamosa'],
    references: ["https://www.marinespecies.org/aphia.php?p=taxdetails&id=413428","https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Turbo&SpeciesName=bruneus&print=&sps=","https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0199516","https://www.reefcleaners.org/indo-turbo-snail"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["WoRMS accepts Turbo bruneus and SeaLifeBase places it in the Indo-West Pacific, reaching about 6 cm shell height and inhabiting rocky intertidal and shallow subtidal surfaces.","Watson et al. (2018) tested 20 T. bruneus in controlled aquaria at about 25°C for 53 days; all survived and mean body weight increased by about 34%. Grazing performance was significantly higher than the other tested species.","This is direct species-specific short-term evidence, but it does not establish long-term lifespan, a universal minimum tank size, feeding ration, stocking ratio or successful home breeding.","Reef Cleaners describes the Indo Turbo trade animal as a strong hair-algae grazer that can reach about 50 mm and may knock over loose objects; use this as supporting trade observation, not as the primary scientific result."],
    researchUpdateBatch: 104,
    profile: {"identification":"An Indo-West Pacific turban snail with a thick shell; SeaLifeBase reports shell height up to about 6 cm.","origin":"Indo-West Pacific.","habitat":"Rocky intertidal and shallow subtidal reef surfaces where algal films and vegetable detritus accumulate.","aquariumRequirements":"A mature marine aquarium with stable water and continuous natural grazing surfaces. A controlled 53-day aquarium study at about 25°C found all 20 tested animals survived and average body weight increased about 34%; this is useful short-term evidence, not a long-term lifespan or breeding trial.","substrate":"Rock and other hard surfaces with algal film; provide stable hiding places.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration. No special filtration rate is established.","lighting":"No species-specific intensity is established; maintain a normal marine day-night cycle and enough light to support natural algal growth.","waterParameters":"No universal species-specific pH, salinity or hardness target is established in the reviewed sources; maintain stable marine conditions.","temperature":"The aquarium study used about 25°C. This is an experimental condition, not a complete preferred or tolerance range.","feeding":"Grazes small epibenthic algae and vegetable detritus. Maintain natural film algae and supplement with suitable marine algae food if the tank is too clean. No fixed daily portion or feeding frequency is established.","suitableTankmates":"Peaceful marine fish and non-predatory invertebrates.","incompatibleSpecies":"Avoid pufferfish, triggerfish, shell-crushing crabs and other known snail predators. Secure loose rockwork and coral frags.","commonProblems":"Starvation when algae is insufficient; misidentification among traded Turbo snails; no evidence yet for multi-year captive performance.","communitySuitability":{"verdict":"Conditional","reason":"Short-term controlled aquarium performance is promising, but long-term survival, breeding and a universal tank-size recommendation remain unverified."},"reproduction":{"breedingConditions":"No repeatable species-specific home-aquarium breeding protocol was found.","eggsOrYoung":"Species-specific egg and larval rearing details remain unverified.","parentalCare":"No parental care is expected for broadcast-spawning marine gastropods; species-specific captive observations remain limited."},"southAfricaStatus":"","researchStatus":"Profile uses direct short-term aquarium experiment and species-specific natural-history sources. Long-term lifespan, fixed feeding ration, minimum volume and captive breeding remain evidence gaps."},
    reviewedOn: "2027-01-01",
    status: 'Researched profile — care guidance available'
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
    references: ['https://www.seriouslyfish.com/species/boraras-brigittae', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    references: ['https://www.seriouslyfish.com/species/danio-albolineatus', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    references: ['https://www.seriouslyfish.com/species/danio-margaritatus', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    references: ['https://www.seriouslyfish.com/species/tanichthys-albonubes', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    references: ['https://www.seriouslyfish.com/species/trichopsis-pumila', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    references: ['https://www.seriouslyfish.com/species/cleithracara-maronii', 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf', 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ['Accepted name: Cleithracara maronii (Steindachner, 1881); former combinations include Acara maronii and Aequidens maronii.', 'Seriously Fish reports up to about 110 mm standard length, 21–28°C, pH 4.0–7.5 and 2–15 dGH; a 90 × 30 cm base is the smallest considered.', 'Native range includes French Guiana, Guyana, Suriname, the Orinoco delta region of Venezuela and Trinidad. It inhabits slow-moving or standing blackwater.', 'Naturally shy and sensitive to deteriorating water quality; adequate cover and mature filtration are important.', 'Legal screen: no List 7 or operative 2007 freshwater TOPS match found. Gauteng release, sale and provincial import rules remain separate.'],
    reviewedOn: '2026-12-31', batch: 88, status: 'Research candidate — not verified for stocking advice'
  },

  // Freshwater Neocaridina commercial colour/pattern lines — separate catalogue listings,
  // linked to the same species-level husbandry identity.
  {
    id: 'neocaridina-davidi',
    commonName: 'Cherry Shrimp',
    scientificName: 'Neocaridina davidi',
    category: 'Crustaceans',
    subcategory: 'Neocaridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: [
      'Neocaridina Shrimp', 'Neocaridina denticulata', 'Neocaridina heteropoda', 'Red Cherry Shrimp', 'Red Cherry A Grade', 'Cherry Neocaridina',
      'Blue Dream Shrimp', 'Dream Blue Shrimp', 'Blue Neocaridina',
      'Yellow Neocaridina Shrimp', 'Yellow Shrimp', 'Yellow Sakura', 'Yellow Golden Back', 'Yellow Goldenback', '24k Yellow', '24K Yellow',
      'Sakura Red', 'Sakura Shrimp', 'Fire Reds', 'Deep Red Shrimp', 'Mixed Neo Cull Pack',
      'Black Neocaridina Shrimp', 'Black Shrimp', 'Black Sakura', 'Black Chocolate Shrimp', 'Black Diamond Shrimp',
      'Bloody Mary Shrimp', 'Bloody Mary Neocaridina', 'Supreme Red Shrimp',
      'Red Rili Shrimp', 'Rili Red Shrimp', 'Red Rili Neocaridina', 'Orange Rili Shrimp',
      'Blue Jelly Shrimp', 'Blue Velvet Shrimp',
      'Orange Pumpkin Shrimp', 'Sunkist Orange Shrimp', 'Orange Sunkist Shrimp', 'Orange Sakura Shrimp',
      'Yellow Neon Shrimp', 'Golden Back Shrimp'
    ],
    summary: 'A small, selectively bred freshwater shrimp widely sold in many colour and pattern lines. Red Cherry, Sakura Red, Blue Dream, 24K Yellow, Black, Bloody Mary and Red Rili are commercial colour or pattern selections of the same ornamental species, not separate species.',
    caution: 'Keep this as one species-level catalogue profile. Colour and pattern names describe breeder lines or grades, not different species or separate water requirements. Different lines can interbreed, and mixed-line offspring may show less predictable colours or patterns. If the aim is to maintain a particular colour line, keep breeding groups separate. The exact ancestry and stability of commercial strains varies by breeder; do not infer a specific grade from colour alone. Complete species-wide care values still require a multi-source review before this candidate is promoted to a finished stocking profile.',
    sourceUrl: 'https://nas.er.usgs.gov/queries/factsheet.aspx?SpeciesID=2257',
    batch: 99,
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.ecaac.co.za/freshwater-shrimp-keeping', 
      'https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=1174366',
      'https://nas.er.usgs.gov/queries/factsheet.aspx?SpeciesID=2257',
      'https://www.mdpi.com/1467-3045/46/11/729',
      'https://ornamentalfish.org/wp-content/uploads/Freshwater-shrimp-and-snails.pdf',
      'https://www.glassandgill.co.za/collections/neocaridina-shrimp',
      'https://shrimpnation.co.za/product/blue-dream/',
      'https://shrimpnation.co.za/product/sakura-red/',
      'https://shrimpnation.co.za/product/yellow-goldenback/',
      'https://shrimpnation.co.za/product/bloody-mary/',
      'https://shrimpnation.co.za/shrimp/',
      'https://aquamarket.co.za/freshwater-shrimp/',
      'https://www.glassandgill.co.za/products/rili-red-shrimp'
    ,
      'https://tropicalfishandaquariums.com/shrimp/cherry-shrimp/', 'https://tropicalfishandaquariums.com/shrimp/blue-dream-shrimp/', 'https://tropicalfishandaquariums.com/shrimp/yellow-shrimp/', 'https://tropicalfishandaquariums.com/shrimp/rili-shrimp/', 'https://tropicalfishandaquariums.com/shrimp/types-of-aquarium-shrimp/', 'https://tropicalfishandaquariums.com/shrimp/shrimp-tank-setup/', 'https://tropicalfishandaquariums.com/shrimp/what-do-shrimp-eat/', 'https://tropicalfishandaquariums.com/shrimp/shrimp-breeding/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'ECAAC (South African aquarium club) documents Blue Rili, Carbon Rili, Orange Rili, Orange Fire, Yellow Fire, Black Sakura, Red Sakura, Green Rili, Green Jade and Snowhite/Whitepearl as N. davidi lines. Carbon Rili is retained as a searchable trade alias for the dark Black Rili pattern; Snowhite/Whitepearl is kept separate from Snowball/Blue Pearl, whose trade identity is disputed between N. palmata and N. zhangjiajiensis.',

      'ITIS currently lists Neocaridina davidi (Bouvier, 1904) as a valid species and gives Caridina davidi, Neocaridina heteropoda and Neocaridina denticulata davidi among its synonyms.',
      'A 2024 integrative-taxonomy paper argues that N. davidi, N. denticulata, N. denticulata sinensis and N. heteropoda should be treated within a single species and proposes retaining the name N. denticulata. This conflicts with ITIS and the prevailing aquarium-trade usage of N. davidi. Preserve the disagreement; use N. davidi as the familiar aquarium-trade identification and flag the species-complex taxonomy as disputed.',
      'USGS describes Neocaridina davidi as a small freshwater shrimp and documents numerous captive-bred colour morphs, including blue, red, yellow, green and orange. It also describes direct development, with females carrying eggs and releasing developed juveniles rather than a free-swimming planktonic larval stage.',
      'South African retailers and breeders list Red Cherry, Blue Dream, Sakura Red, 24K Yellow, Black, Bloody Mary and Red Rili under Neocaridina or Neocaridina davidi. Shrimp Nation explicitly identifies Sakura Red, 24K Yellow, Blue Dream and Bloody Mary as Neocaridina davidi; these are selectable colour or pattern lines, not separate species.',
      'Shrimp Nation lists a Mixed Neo Cull Pack under Neocaridina. It is a mixed-colour selection of the existing Neocaridina stock, not a new taxon or separate catalogue entry. Its product page gives 19–28°C, pH 6.2–8.0, GH 4–8 and KH 3–10 as its own suggested range; treat these as retailer guidance, not a multi-source AA consensus. Its displayed tank values are acclimation context, not mandatory targets.',
      'Shrimp Nation describes Neocaridina as grazing biofilm and algae as well as accepting prepared foods, and warns against overfeeding. No measured species-specific daily portion or fixed feeding frequency was established from the supplier pages; keep grazing available, offer small controlled portions and remove leftovers.',
      'Red Rili is a pattern selection with red and translucent body sections. Yellow Golden Back is a selected dorsal-stripe form. Bloody Mary and Blue Dream are breeder colour lines; exact genetic origins should not be inferred from trade names alone.',
      'South African trade check (1 January 2027): Art’s Fish Room lists Cherry/Sakura, Bloody Mary, Fire Red, Orange Rili, Yellow Neon/Golden Back, Blue Dream/Blue Velvet, Blue Jelly, Snowball, Orange Pumpkin and Orange Sunkist within its Neocaridina collection. Snowball is not assigned to N. davidi here: separate supplier and specialist evidence associates the Snowball/Blue Pearl line with N. palmata, so broad retailer category labels are not used to override species-level identity. Silverstream explicitly identifies its Red Cherry, Blue, Orange, Bloody Mary, 24K Yellow, Black Chocolate/Black Diamond, Orange Sakura and Red Rili products as Neocaridina davidi. Saturn Shrimp lists Bloody Mary, Blue Dream, Blue Jelly, High Grade Sakura Cherry, Orange Rili, Snowball, Sunkist Orange/Pumpkin and Yellow 24K/Fire Yellow in its Neocaridina category. Added these trade names as searchable aliases only; seller category labels do not prove that every individual animal has verified lineage or grade.',
      'OATA describes general tropical freshwater shrimp care and warns that small shrimp may be eaten by common aquarium fish. Use this as broad group guidance only; complete species-specific compatibility and care values remain to be reconciled.',
      'The same iNaturalist observation had been assigned to all six colour-line records. It confirms the observation taxon Neocaridina davidi but does not verify any of the named captive colour grades. Retain it only as a provisional species-level image candidate, not as a photograph of every morph.',
      'Supplier-list audit: AZOO, Aquamarindo and QPS identify additional Neocaridina trade labels including Black Rili, Black Cherry, Black Coco Cherry, Black Velvet, Blue Carbon, Blue Diamond, Blue Rili, Chocolate Cherry, Green Fire, Yellow Cherry, Orange Fire, Orange Sakura, Red Dimeri, Red Fire, Red Sakura, Yellow Rili, Yellow Sakura, Aura Blue, Sushi, Orange, Dark Blue, Chocolate, Blue Sushi and Pumpkin. These are searchable supplier trade labels, not independently verified genetic strains; each inherits the N. davidi species-level care unless later evidence establishes another species.',
      'TFA distinguishes Cherry grades (ordinary cherry, Sakura, Fire Red and Painted Fire Red) by red coverage/opacity; these are breeder grades of N. davidi, not separate species. Blue Dream, yellow and Rili are additional colour/pattern lines with the same species-level care. Rili refers to translucent body patches between coloured sections. Keep the grade/line name searchable, but do not create separate species records.',
      'Tropical Fish & Aquariums independently lists Cherry, Blue Dream, Yellow Neocaridina and Rili under the same scientific name, Neocaridina davidi. It gives 20–26°C, pH 7.0–7.8, 10+ shrimp and a 5 US gallon editorial starting estimate. This supports keeping colour and pattern morphs as aliases under one species profile, not separate species records. The site’s values are a comparison source, not a substitute for a multi-source water consensus.',
    ],
    imageUrl: 'https://inaturalist-open-data.s3.amazonaws.com/photos/774522740/medium.jpg',
    imageSourceUrl: 'https://www.inaturalist.org/observations/420190492',
    imageCredit: '(c) underthesea, some rights reserved (CC BY)',
    imageLicense: 'CC BY (version recorded by iNaturalist)',
    imageStatus: 'needs_review',
    imageReviewedAt: '2026-12-31',
    imageNotes: 'One exact-taxon Neocaridina davidi observation reused by the previous six colour-line records. This is a species-level candidate only; it does not show or verify Red Cherry, Blue Dream, Yellow, Black, Bloody Mary or Red Rili grade. Visual review remains pending.',
  },






  // Caridina trade varieties: separate searchable entries, but not separate species by default.
  // Bee/Taiwan Bee colour lines are grouped cautiously around the ornamental C. cantonensis lineage;
  // hybrid and breeder-line ancestry is not inferred from a trade name.
  {
    id: 'caridina-bee-shrimp',
    commonName: 'Bee Shrimp',
    scientificName: 'Caridina cf. cantonensis / Caridina logemanni (ornamental trade complex; exact stock ancestry varies)',
    category: 'Crustaceans',
    subcategory: 'Caridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: [
      'Crystal Red Shrimp', 'Crystal Black Shrimp', 'Red Bee Shrimp', 'Black Bee Shrimp',
      'Crystal Red Bee', 'Crystal Black Bee', 'Blue Bolt Shrimp', 'Blue Bolt Taiwan Bee',
      'Extreme Blue Bolt', 'Black King Kong Shrimp', 'Black King Kong', 'BKK Shrimp',
      'Panda Shrimp', 'Black Panda Shrimp', 'Panda Taiwan Bee', 'Golden Bee Shrimp',
      'Golden Bee', 'White Bee Shrimp', 'Wine Red Taiwan Bee Shrimp', 'Wine Red Shrimp',
      'Red Wine Taiwan Bee', 'Red Galaxy Pinto Shrimp', 'Red Galaxy Shrimp',
      'Red Galaxy Fishbone Pinto', 'Red Panda Shrimp', 'Wine Red Panda', 'Black Pinto Shrimp', 'Black Galaxy Pinto',
      'Black Fishbone Pinto', 'Taiwan Bee Shrimp', 'Taiwan Bee',
      'Red Stardust Shrimp', 'Red Stardust BOA', 'Red King Kong Shrimp',
      'Black Galaxy Zebra Pinto', 'Black Stardust Shrimp', 'Deep Blue Bolt Shrimp',
      'Extreme Black King Kong Shrimp', 'Extreme Red King Kong Shrimp',
      'Pure Black Line Shrimp', 'PBL Shrimp', 'Pure Red Line Shrimp', 'PRL Shrimp',
      'Red Bolt Shrimp', 'Red Steel Shrimp'
    ],
    summary: 'A group of selectively bred freshwater bee-shrimp lines. Crystal Red, Crystal Black, Blue Bolt, King Kong, Panda, Wine Red and Pinto/Galaxy names describe colour, pattern or breeder lines rather than separate catalogue species.',
    caution: 'Commercial bee-shrimp stock is taxonomically inconsistent. Research has linked ornamental lines with Caridina cantonensis, while Caridina logemanni is a separately described species and some aquarium sources assign Crystal Red/Black lines to it. Captive lines may have mixed ancestry. Do not assign a definitive species to an individual colony without breeder provenance or diagnostic evidence. These lines need soft, stable water and should not be given Neocaridina care values. Colour grades do not establish separate care requirements; mixed lines can produce variable offspring.',
    sourceUrl: 'https://www.tfhmagazine.com/articles/freshwater/dwarf-freshwater-shrimps',
    references: [
      'https://www.tfhmagazine.com/articles/freshwater/dwarf-freshwater-shrimps',
      'https://doi.org/10.11646/zootaxa.3889.2.1',
      'https://www.marinespecies.org/aphia.php?id=877335&p=taxdetails',
      'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=382063',
      'https://www.ecaac.co.za/freshwater-shrimp-keeping',
      'https://shrimpnation.co.za/product/crystal-red-shrimp/',
      'https://shrimpnation.co.za/product/pure-red-line-crystal/',
      'https://shrimpnation.co.za/product/blue-bolt-shrimp-mixed-grade/',
      'https://shrimpnation.co.za/product/red-panda-shrimp/',
      'https://shrimpnation.co.za/shrimp/caridina/',
      'https://shrimpnation.co.za/shrimp/caridina/',
      'https://shrimphub.com.sg/2026/10/20/taiwan-bee-shrimp-guide/',
      'https://www.theshrimpfarm.com/posts/dwarf-shrimp-scientific-names/',
      'https://niade.com/critters/tangerine-tiger-shrimp-are-caridina-cantonensis/'
    ,
      'https://tropicalfishandaquariums.com/shrimp/crystal-red-shrimp/', 'https://tropicalfishandaquariums.com/shrimp/types-of-aquarium-shrimp/', 'https://tropicalfishandaquariums.com/shrimp/shrimp-tank-setup/', 'https://tropicalfishandaquariums.com/shrimp/what-do-shrimp-eat/', 'https://tropicalfishandaquariums.com/shrimp/shrimp-breeding/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'ECAAC (South African aquarium club) lists Taiwan Bee as the broader family of Caridina lines and identifies Blue Shadow Mosura, Black Panda, Yellow King Kong, Zebra Pinto, Red Wine Taiwan Bee, Red King Kong, Red Galaxy and Red Bee SSSS grades. These are trade lines or grades, not separate species; exact ancestry should remain within the ornamental trade complex unless breeder provenance confirms it.',

      'TFA describes Crystal Red grades (C, A, S and SSS) by the amount, opacity and coverage of white banding. These are breeder grades within a trade line, not different species. Do not add grade names as separate species or infer a shrimp’s grade from an unrelated photograph.',
      'The 2014 Klotz and von Rintelen study used morphology and mitochondrial DNA to describe Caridina logemanni, C. mariae and C. conghuensis as distinct species. Its ornamental-shrimp sampling also found trade-line specimens clustering with C. cantonensis; this does not prove that every current commercial colony has the same ancestry.',
      'The 2014 paper’s ornamental samples grouped with C. cantonensis, while The Shrimp Farm’s newer specialist guide argues that captive Bee Shrimp correspond to C. logemanni and may carry mixed ancestry. These interpretations are not fully aligned; neither supports assigning one definitive species name to every current commercial line. Retain the trade-complex identification until breeder provenance or specimen-level evidence is available.',
      'Taxonomic and hobby sources disagree about whether Crystal Red and Crystal Black stock should be called Caridina logemanni or C. cantonensis. Keep the colony-level identification provisional rather than treating the trade name as a diagnostic species identification.',
      'Crystal Red, Crystal Black and Taiwan Bee names cover selectively bred colour and pattern forms. Blue Bolt, King Kong, Panda, Wine Red, Golden Bee and Pinto/Galaxy are trade lines or pattern grades, not independently established species records.',
      'Taiwan Bee lines can produce offspring with Crystal-like patterns and may carry mixed breeder ancestry. Preserve the seller or breeder line as an alias/search term, but do not split colour grades into separate species profiles.',
      'Bee shrimp are more sensitive to water instability than Neocaridina. Specialist sources broadly recommend soft, stable water and cooler conditions; a final numeric care range still needs a multi-source species/line review.',
      'Keep Tangerine Tiger as a separate candidate for now: specialist sources treat it as a C. cantonensis-associated tiger-patterned form, while its trade identity has its own unresolved taxonomic discussion.',
      'South African local-trade evidence: Shrimp Nation lists Crystal Red, Pure Red Line Crystal, Blue Bolt and Red Panda under Caridina and gives Caridina cantonensis as the supplier identity for these lines. Its retailer ranges are pH 5.8–6.8, 18–24°C, GH 4–7 and KH 0–3; these are one supplier’s husbandry values, not a multi-source consensus. The seller also notes that TDS is an RO-mineral mixing indicator, not a direct measure of aquarium water quality.',
      'Red Panda / Wine Red Panda is a red-and-white Caridina bee-line trade form, not a separate species. Keep it under this existing bee-shrimp trade-complex record and do not create a duplicate.',
      'South African trade check (1 January 2027): Red King Kong, Red Stardust and Red Stardust BOA appear in the Caridina trade listings. These are commercial line names only; the listings do not establish exact species identity or a shared genetic lineage. Keep them as searchable provisional aliases in this existing bee-shrimp trade-complex record, not as new species entries.',
      'South African trade check, 1 January 2027: Shrimp Nation also lists Red King Kong, Red Stardust and Red Stardust BOA in its Caridina category. These are searchable commercial line names only. The category listing does not establish a species-level identification or prove that all three share one exact genetic lineage; retain them as provisional aliases in this trade-complex record rather than creating extra species entries.',
      'South African Caridina trade check (1 January 2027): Saturn Shrimp lists Black Galaxy Zebra Pinto, Black Stardust, Deep Blue Bolt, Extreme Black King Kong, Extreme Red King Kong, Pure Black Line, Pure Red Line and Red Bolt/Red Steel within its Caridina category. Added these names only as provisional search aliases in the existing Bee Shrimp trade-complex record where their names indicate bee/Taiwan-Bee-style pattern or breeder lines. The category placement does not establish exact species identity, shared ancestry or a common care profile; do not infer C. cantonensis or C. logemanni for individual stock without breeder or specimen evidence. Orange Eye Devil variants and Racoon Tiger are not assigned here because their lineage is not established by the category listing.',
      'Tropical Fish & Aquariums lists Crystal Red Shrimp as Caridina cantonensis and gives 20–23°C, pH 5.8–6.8 and a group of ten or more. This is useful trade-care comparison, but its confident species assignment conflicts with the specialist taxonomic uncertainty already recorded for commercial Bee Shrimp lines. Retain the colony-level trade-complex identification and do not use the website row to resolve stock ancestry.',
    ],
    reviewedOn: '2027-01-01',
    batch: 100,
    status: 'Research candidate — not verified for stocking advice'
  },








  {
    id: 'caridina-tiger',
    commonName: 'Tiger Shrimp',
    scientificName: 'Caridina mariae Klotz & von Rintelen, 2014 (trade identity to verify)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Tiger Bee Shrimp', 'Red Tiger Shrimp', 'Orange Eye Red Tiger Shrimp', 'Orange Eye Blue Tiger Shrimp', 'Orange Eye Blonde Tiger Shrimp', 'Aura Blue Tiger Shrimp', 'Blue Tiger Shrimp', 'Tiger Caridina', 'Super Tiger Shrimp', 'Black Tiger Shrimp', 'Royal Tiger OE'],
    summary: 'A tiger-patterned freshwater Caridina shrimp listed separately from bee/Taiwan Bee colour lines. The revised taxonomy recognises Caridina mariae as the ornamental tiger shrimp. South African sellers list Orange Eye Red Tiger, Orange Eye Blonde Tiger and Aura Blue Tiger lines under this species.',
    caution: 'Older aquarium sources may call tiger shrimp C. cantonensis or C. cf. cantonensis. Current taxonomic literature distinguishes C. mariae; verify the actual stock rather than relying on a generic shop label.',
    sourceUrl: 'https://mcmerwe.co.za/shop/orange-eye-red-tiger-shrimp/',
    references: ['https://doi.org/10.11646/zootaxa.3889.2.1', 'https://pubmed.ncbi.nlm.nih.gov/25544138/', 'https://www.seriouslyfish.com/articles/new-shrimp-from-hong-kong-and-southern-china/', 'https://niade.com/critters/tangerine-tiger-shrimp-are-caridina-cantonensis/', 'https://mcmerwe.co.za/shop/orange-eye-red-tiger-shrimp/', 'https://fishhub.co.za/species/aura-blue-tiger-shrimp', 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-red-tiger/', 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-blonde-tiger/', 'https://www.fishi-pedia.com/crustacea/caridina-mariae-tiger', 'https://www.fishi-pedia.com/crustacea/caridina-mariae-blue-tiger', 'https://www.fishi-pedia.com/crustacea/caridina-mariae-super-tiger'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ['The 2014 taxonomic revision describes Caridina mariae from southern China and Hong Kong within the C. serrata species group and distinguishes it from C. serrata.',
      'South African local-trade evidence: McMerwe identifies Orange Eye Red Tiger Shrimp as Caridina mariae; FishHub identifies Aura Blue Tiger as C. mariae var. Aura Blue; Saturn Shrimp lists Orange Eye Red Tiger and Orange Eye Blonde Tiger forms.',
      'Fishipedia uses separate Tiger, Blue Tiger, Super Tiger, Black Tiger and Royal Tiger OE pages for Caridina mariae. These are trade or selection forms, not separate species entries.', 'Tiger shrimp are not simply another colour grade of Crystal Red/Crystal Black; retain as a separate species-level candidate.', 'Trade labels can be outdated or applied loosely; species identity must be confirmed for individual stock.'],
    reviewedOn: '2027-01-01', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-tangerine-tiger',
    commonName: 'Tangerine Tiger Shrimp',
    scientificName: 'Caridina cantonensis (trade identity to verify)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Orange Tiger Shrimp'],
    summary: 'An orange/translucent tiger-patterned Caridina trade form, listed separately from the darker Tiger Shrimp and from bee/Taiwan Bee varieties.',
    caution: 'Some older trade references assign Tangerine Tiger to C. serrata, while expert commentary and more recent hobby taxonomy identify C. cantonensis. Do not silently substitute C. mariae or treat all Tiger names as one species. Confirm the identity of individual stock with the breeder or seller where possible.',
    sourceUrl: 'https://niade.com/critters/tangerine-tiger-shrimp-are-caridina-cantonensis/',
    references: ['https://niade.com/critters/tangerine-tiger-shrimp-are-caridina-cantonensis/', 'https://aquaticarts.com/collections/caridina', 'https://doi.org/10.11646/zootaxa.3889.2.1'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ['Tangerine Tiger is a distinct commercial form, not automatically the same taxon as the dark-striped Tiger Shrimp.', 'Expert discussion citing the taxonomic authors assigns Tangerine Tiger to C. cantonensis; some aquarium retailers still use C. serrata, so the naming conflict must remain visible pending specimen/breeder confirmation.', 'Do not copy the C. mariae identity for this entry.', 'The Shrimp Farm specialist guide also groups Aura Blue with Tangerine Tiger under C. cantonensis, while Garnelio and some retailers use C. serrata for Aura Blue/Tangerine Tiger-related forms. The evidence remains mixed and is not a substitute for a specimen-level identification of the stock.'],
    reviewedOn: '2026-12-31', batch: 100, status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'caridina-racoon-tiger',
    commonName: 'Racoon Tiger Shrimp',
    scientificName: 'Caridina sp. (trade identity unresolved)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Raccoon Tiger Shrimp', 'Racoon Tiger Caridina'],
    summary: 'A freshwater Caridina trade shrimp sold under the name Racoon Tiger. The available South African seller page identifies it as a Caridina breed but does not provide a confirmed species name.',
    caution: 'Do not assign this shrimp to Caridina mariae, C. serrata, C. cantonensis or the Tangerine Tiger group from the trade name alone. Species-level identification and a verified care range remain unresolved.',
    sourceUrl: 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/racoon-tiger/',
    references: ['https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/racoon-tiger/', 'https://saturnshrimp.co.za/product-category/livestock/freshwater-shrimp/caridina-shrimp/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Saturn Shrimp describes Racoon Tiger as a breed of Caridina shrimp and gives seller-specific water advice, but does not identify an accepted species or provide diagnostic evidence.',
      'The Shrimp Farm specialist identification guide suggests that the trade name Raccoon Tiger may refer to Caridina haivanensis (also called Princess Bee), rather than C. mariae. This conflicts with the seller’s generic Caridina-only description and is not confirmed for the South African stock; retain the record as unresolved and do not assign C. haivanensis as fact.',
      'The seller describes its stock as wild shrimp. This is a seller statement, not independently verified origin data; do not convert it into a claim about the species natural range.',
      'Keep Racoon Tiger separate from Tangerine Tiger and the Caridina mariae Tiger Shrimp record until a reliable taxonomic or breeder-line source connects them.',
      'No final species-level temperature, pH, GH, KH, tank-size, compatibility or breeding advice is approved for this trade name.'
    ],
    reviewedOn: '2027-01-01', batch: 107, status: 'Research candidate — identity unresolved; not verified for stocking advice'
  },
  {
    id: 'caridina-orange-eye-orange-devil',
    commonName: 'Orange Eye Orange Devil Shrimp',
    scientificName: 'Caridina sp. (selectively bred trade line; species identity unresolved)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Orange Eye Orange King Kong', 'OEOD Shrimp'],
    summary: 'An orange-bodied, orange-eyed Caridina trade line sold as Orange Eye Orange Devil or Orange Eye Orange King Kong. Its species and exact breeding ancestry are not independently established.',
    caution: 'Keep separate from Orange Eye Red Devil and Orange Eye Yellow Devil. Similar trade names and eye colour do not prove shared ancestry or identical care requirements.',
    sourceUrl: 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-orange-devil/',
    references: ['https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-orange-devil/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Saturn Shrimp describes Orange Eye Orange Devil as a line-bred Caridina variety and gives Orange Eye Orange King Kong as an alternative trade name.',
      'The product description does not provide a species-level identification or a documented pedigree. Retain Caridina only as the seller’s genus-level trade classification.',
      'Do not merge with Orange Eye Red Devil or Orange Eye Yellow Devil; separate product pages describe different colour lines and do not establish common ancestry.',
      'No multi-source care consensus has been established for this exact line. Do not copy values from Bee, Tiger or Neocaridina profiles.'
    ],
    reviewedOn: '2027-01-01', batch: 109, status: 'Research candidate — identity unresolved; not verified for stocking advice'
  },
  {
    id: 'caridina-yellow-king-kong',
    commonName: 'Yellow King Kong Shrimp',
    scientificName: 'Caridina cf. cantonensis (selectively bred hybrid trade line; ancestry not independently verified)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Yellow King Kong', 'YKK Shrimp', 'Orange Eye Yellow Devil Shrimp', 'Orange Eye Yellow King Kong Shrimp'],
    summary: 'A selectively bred yellow Caridina trade line sold as Yellow King Kong. The South African seller attributes it to Taiwan Bee × Tangerine Tiger breeding, but this lineage statement has not been independently verified.',
    caution: 'Keep this as a distinct commercial line, not as a Neocaridina yellow colour form and not as a confirmed pure species. Do not transfer the care range of ordinary Neocaridina or assume every Yellow King Kong line has identical ancestry.',
    sourceUrl: 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/yellow-king-kong/',
    references: ['https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/yellow-king-kong/', 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/tangerine-tiger/', 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/black-king-kong/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Saturn Shrimp identifies Yellow King Kong as Caridina cf. cantonensis and describes it as a selectively bred hybrid derived from Taiwan Bee shrimp and Tangerine Tiger shrimp. This is the seller’s stated lineage, not an independently documented pedigree.',
      'The seller’s own Tangerine Tiger page uses Caridina serrata, while other hobby references assign Tangerine Tiger to C. cantonensis. Retain the cf. cantonensis trade attribution and explicitly flag the parent-line taxonomy conflict.',
      'Yellow King Kong is not the same as yellow Neocaridina. Do not merge it into Neocaridina davidi or the general Bee Shrimp entry without a breeder-level explanation of its line.',
      'The seller publishes specialist Caridina water guidance, but no multi-source species-specific care consensus has been established for this hybrid trade line. Do not publish a definitive care profile or use it for compatibility/stocking verdicts.'
    ],
    reviewedOn: '2027-01-01', batch: 108, status: 'Research candidate — identity unresolved; not verified for stocking advice'
  },
  {
    id: 'caridina-dragon-blood',
    commonName: 'Dragon Blood Shrimp',
    scientificName: 'Caridina hybrid (commercial line; parent species unresolved)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Blue Calceo Shrimp', 'Blue Dragon Shrimp', 'Dragon Blood (Blue Calceo)'],
    summary: 'A blue-striped, selectively bred Caridina hybrid trade line sold as Dragon Blood or Blue Calceo. Its parent species and breeding pedigree are not identified.',
    caution: 'Do not assign this hybrid to Caridina mariae, C. serrata or C. cantonensis as a pure species. Seller husbandry values are trade guidance only and are not approved as a species-level care range.',
    sourceUrl: 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/dragon-blood-blue-calceo/',
    references: ['https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/dragon-blood-blue-calceo/', 'https://saturnshrimp.co.za/product-category/livestock/freshwater-shrimp/caridina-shrimp/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Saturn Shrimp describes Dragon Blood/Blue Calceo as a rare hybrid Caridina developed by breeders in Germany. The page does not name the parent species or provide a verifiable breeding pedigree.',
      'The seller’s description of body colour and blue dragon-scale striping is useful for identifying the commercial form, but appearance alone cannot establish its species ancestry.',
      'Keep Dragon Blood separate from Bee Shrimp and Tiger Shrimp until reliable breeder or taxonomic evidence establishes the parentage.',
      'The seller recommends specialist soft-water conditions, but those values are not independently corroborated for a defined species. No definitive temperature, pH, GH, KH, TDS, tank-size or breeding profile is approved.'
    ],
    reviewedOn: '2027-01-01', batch: 108, status: 'Research candidate — identity unresolved; not verified for stocking advice'
  },
  {
    id: 'caridina-blue-aura',
    commonName: 'Blue Aura Shrimp',
    scientificName: 'Caridina serrata (seller attribution; identity to verify)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Blue Aura Caridina'],
    summary: 'A pale blue, finely speckled Caridina trade shrimp sold in South Africa as Blue Aura. The seller identifies it as Caridina serrata, but the stock identity has not been independently confirmed.',
    caution: 'Do not merge Blue Aura with Aura Blue Tiger/Blue Tiger Shrimp or the Caridina mariae Tiger Shrimp entry on colour or similar names alone. Keep the seller’s C. serrata attribution provisional.',
    sourceUrl: 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/blue-aura/',
    references: ['https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/blue-aura/', 'https://doi.org/10.11646/zootaxa.3889.2.1', 'https://www.garnelio.de/en/more/blog/shrimp/a-cough-drop-in-the-aquarium-the-aura-blue', 'https://www.theshrimpfarm.com/posts/dwarf-shrimp-scientific-names/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Saturn Shrimp explicitly identifies Blue Aura as Caridina serrata and describes a translucent light-blue body with fine speckling.',
      'The seller’s identification is a useful trade reference but does not include diagnostic characters, specimen provenance or a taxonomic determination. Retain the name as a provisional seller attribution.',
      'Taxonomic attribution is conflicting: Garnelio identifies the bred Aura Blue line as C. serrata, matching the South African seller’s label, while The Shrimp Farm specialist guide groups Aura Blue with Tangerine Tiger under C. cantonensis. Neither source documents the identity of the specific South African stock. Keep C. serrata as a provisional seller attribution and record the conflict rather than silently changing the species name.',
      'Do not conflate Blue Aura with Aura Blue Tiger: the latter is already an alias in the Tiger Shrimp record and is marketed as a tiger-patterned form. Similar trade wording is not proof of the same animal.',
      'Tangerine Tiger is also assigned to C. serrata by some retailers, while other hobby references identify it as C. cantonensis. This disagreement does not prove that Blue Aura and Tangerine Tiger are the same commercial line.',
      'No multi-source Blue Aura care consensus was established; do not copy care values from Tiger, Tangerine Tiger or Bee Shrimp.'
    ],
    reviewedOn: '2027-01-01', batch: 108, status: 'Research candidate — identity unresolved; not verified for stocking advice'
  },
  {
    id: 'caridina-orange-eye-royal-blue',
    commonName: 'Orange Eye Royal Blue Tiger Shrimp',
    scientificName: 'Caridina cf. cantonensis (seller attribution; trade line)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Orange Eye Royal Blue', 'OE Royal Blue Tiger', 'OERBT'],
    summary: 'A selectively bred, solid dark-blue orange-eyed Caridina tiger trade line. The South African seller says it was developed by selecting Orange Eye Blue Tigers without stripes.',
    caution: 'This is a breeder line, not a confirmed separate species. Do not merge it into Caridina mariae Tiger Shrimp simply because it contains “Tiger” in its trade name; the seller assigns it to C. cf. cantonensis.',
    sourceUrl: 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-royal-blue/',
    references: ['https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-royal-blue/', 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-red-tiger/', 'https://www.aquariumcoop.com/blogs/aquarium/tiger-shrimp'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Saturn Shrimp identifies the line as Caridina cf. cantonensis and gives the trade names Orange Eye Royal Blue Tiger, OE Royal Blue Tiger and OERBT.',
      'The seller states that the line was selectively bred from Orange Eye Blue Tigers by selecting individuals without stripes, resulting in a more solid dark-blue body. This is seller-reported breeding history, not an independently verified pedigree.',
      'The seller’s C. cf. cantonensis attribution differs from the C. mariae assignment used for Orange Eye Red/Blonde Tiger in some current sources. Do not merge the Royal Blue line with the C. mariae Tiger Shrimp entry.',
      'Treat it as a selectively bred trade line under provisional C. cf. cantonensis, not as a formally established species or subspecies. Do not transfer a complete care profile until independently corroborated.'
    ],
    reviewedOn: '2027-01-01', batch: 108, status: 'Research candidate — identity unresolved; not verified for stocking advice'
  },
  {
    id: 'caridina-orange-eye-red-devil',
    commonName: 'Orange Eye Red Devil Shrimp',
    scientificName: 'Caridina cf. cantonensis (seller trade attribution; exact line identity to verify)',
    category: 'Crustaceans', subcategory: 'Caridina shrimp', waterTypes: ['Freshwater'],
    aliases: ['Orange Eye Red Devil', 'OERD Shrimp', 'Orange Eye Red King Kong'],
    summary: 'A selectively bred red Caridina trade line with orange eyes. The seller says it is typically bred from the Extreme Red King Kong Taiwan Bee line.',
    caution: 'The stated parent line is seller-reported and does not prove every stock has the same pedigree. Keep this separate from Orange Eye Orange Devil and Orange Eye Yellow Devil.',
    sourceUrl: 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-red-devils/',
    references: ['https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-red-devils/', 'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/extreme-red-king-kong/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Saturn Shrimp describes Orange Eye Red Devil as a red, orange-eyed selectively bred shrimp typically bred from the Extreme Red King Kong Taiwan Bee line.',
      'The seller does not supply a specimen-level identification or documented pedigree. Retain the cf. cantonensis attribution as provisional trade information only.',
      'Do not merge it into the Orange Eye Orange Devil or Yellow King Kong records: the seller presents these as distinct colour lines and uses different breeding descriptions.',
      'No independent multi-source care consensus was found for this exact Orange Eye Red Devil line. Do not treat the seller’s general Caridina advice as a verified species profile.'
    ],
    reviewedOn: '2027-01-01', batch: 109, status: 'Research candidate — identity unresolved; not verified for stocking advice'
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    references: ['https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23', 'https://itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=98191'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Valid western Atlantic species found around the Caribbean and Gulf of Mexico; ITIS records Clibanarius tricolor as a valid species.',
      'Feeds on detritus, microalgae and other available organic material on reef surfaces.',
      'Hermit crabs change shells as they grow. Provide a selection of clean, appropriately sized empty shells; shell competition can result in snails being killed or displaced.',
      'A fixed stocking ratio, lifespan and complete feeding schedule were not established in this review.'
    ]
  },
  'paguristes-cadenati': {
    reviewedOn: '2026-12-30',
    references: ['https://www.aquarium.org/animals/red-reef-hermit-crab/', 'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2698'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Western Atlantic and Caribbean reef hermit crab; the Oregon Coast Aquarium describes it as a shallow-reef detritivore.',
      'Aquarium sources describe scavenging of detritus and algae; supplement food only where the available natural food is insufficient.',
      'Offer varied empty shells as it grows. Some aquarium sources report shell-related attacks on snails and other hermits, so do not treat reef-safe as an unconditional guarantee.',
      'Published sources differ on adult-size estimates; no single maximum size is used here pending a stronger species-specific consensus.'
    ]
  },
  'ciliopagurus-strigatus': {
    reviewedOn: '2026-12-30',
    references: ['https://www.surg.org.au/species/ciliopagurus-strigatus-herbst-1804/', 'https://www.cmar.csiro.au/caab/taxon_report.cfm?caab_code=28827015', 'https://doi.org/10.5252/z2009n2a1'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    references: ['https://www.tfhmagazine.com/articles/saltwater/mithraculus-mithrax-sculptus'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Western Atlantic species associated with algae-covered rocky shores, rubble and seagrass habitats.',
      'Consumes algae, including bubble algae, but is omnivorous rather than a dedicated algae-only feeder.',
      'Larger individuals may prey on small fish and other aquarium animals, particularly when natural food is scarce; reef compatibility is conditional.',
      'Do not treat it as guaranteed bubble-algae control. Monitor feeding and any changes in behaviour toward tankmates.'
    ]
  },
  'lybia-tessellata': {
    reviewedOn: '2026-12-30',
    references: ['https://www.surg.org.au/species/lybia-tessellata-latreille-1812/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Small tropical Indo-Pacific crab associated with shallow rocky and coral reefs; a field account reports a carapace width around 20 mm.',
      'Carries small sea anemones in its claws, commonly reported as Bunodeopsis or Triactis, and uses the anemones while defending itself and gathering food.',
      'Its host association is a major part of its natural history. Exact host availability and long-term aquarium outcomes require further evidence.',
      'Do not assume that an arbitrary anemone species can replace its natural host or that the crab can be maintained without suitable host access.'
    ]
  },
  'stenorhynchus-seticornis': {
    reviewedOn: '2026-12-30',
    references: ['https://science.mnhn.fr/taxon/species/stenorhynchus/seticornis', 'https://caribbean-diving.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?epi=7&id=6440'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Accepted species name is Stenorhynchus seticornis; museum taxonomy records it in the family Inachoididae.',
      'Caribbean reef crab with a narrow triangular body and very long, slender legs; documented on algae-covered rocks and reef habitats.',
      'A reliable species-specific aquarium diet and safe-tankmate list were not established in this review.',
      'Do not label it a harmless clean-up crab. Hold compatibility advice for small shrimp, worms and other invertebrates pending stronger species-specific evidence.'
    ]
  },
  'neopetrolisthes-maculatus': {
    reviewedOn: '2026-12-30',
    references: ['https://museum.wa.gov.au/explore/blogs/andrew-hosie/creature-feature-neopetrolisthes-maculatus/index.html'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Western Australian Museum records this porcelain crab living on or around large sea anemones on tropical reefs.',
      'It is a filter feeder: fine setae on its mouthparts sweep small suspended organisms and particles from the water.',
      'The museum account reports that a single pair occupies and defends each host anemone; this should not be converted into a general group-housing recommendation.',
      'A suitable host anemone and adequate suspended food are central husbandry considerations. Exact host compatibility and feeding frequency remain unresolved.'
    ]
  },
  'alpheus-bellulus': {
    reviewedOn: '2026-12-30',
    references: ['https://www.tfhmagazine.com/articles/saltwater/pistol-shrimps-and-gobies-perfect-partners-full-article', 'https://scispace.com/pdf/additions-to-the-marine-decapod-crustacea-decapoda-fauna-of-2o1q0r3v.pdf'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Indo-Pacific snapping shrimp documented in a 2022 South African marine-decapod paper from 9 Mile Reef, Sodwana Bay, KwaZulu-Natal.',
      'Lives in burrows and may form mutualistic associations with particular gobies. Published aquarium accounts name several possible partner species, but pairings are not interchangeable.',
      'Provide a stable burrowing area and avoid assuming that any watchman goby will pair with this shrimp.',
      'The snapping behaviour is natural; exact aquarium feeding frequency, lifespan and breeding protocol remain unresolved.'
    ]
  },
  'alpheus-randalli': {
    reviewedOn: '2026-12-30',
    references: ['https://www.practicalfishkeeping.co.uk/features/special-relationships-keeping-pistol-shrimps-and-gobies/', 'https://www.tfhmagazine.com/articles/saltwater/pistol-shrimps-and-gobies-perfect-partners-full-article'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Small Indo-Pacific pistol shrimp known for burrow-sharing with selected shrimp-goby species.',
      'Aquarium literature reports associations with Stonogobiops, Cryptocentrus and Amblyeleotris gobies; confirm compatibility for the exact goby species.',
      'Not every Alpheus species is goby-symbiotic. Trade labels such as “pistol shrimp” are not enough to establish behaviour or pairing.',
      'Provide a stable burrowing area. A complete species-specific feeding schedule, lifespan and captive-breeding method remain unresolved.'
    ]
  },
  'odontodactylus-scyllarus': {
    reviewedOn: '2026-12-30',
    references: ['https://www.montereybayaquarium.org/animals/the-ocean/animals-a-to-z/peacock-mantis-shrimp', 'https://decapoda.nhm.org/pdfs/14509/14509-001.pdf', 'https://www.aqwa.com.au/creature-features/aqwa-facts-peacock-mantis-shrimp/'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'WoRMS accepts Stenopus tenuirostris as a marine species. Do not confuse it with Stenopus hispidus or the similarly labelled Stenopus cf. zanzibaricus.',
      'Aquarium references describe it as a smaller boxer shrimp with blue-violet colouring; reports suggest it may be less disruptive than larger Stenopus species, but this should not be generalised to all individuals.',
      'Avoid housing it with other Stenopus species and monitor interactions with smaller ornamental shrimp.',
      'Species-specific feeding frequency, minimum space, breeding and long-term captive survival are not well established in the reviewed sources.'
    ]
  },


  'stenopus-scutellatus': {
    reviewedOn: '2026-12-30',
    references: ['https://doris.ffessm.fr/Especes/Stenopus-scutellatus-Crevette-doree-2929', 'https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=97297', 'https://reefs.com/meet-the-stenopus/'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    summary: 'Indo-Pacific conical top shell reaching about 3.8 cm; nocturnal grazer of algae and detritus, reported able to right itself when overturned.',
    caution: 'Retailer water targets are practical aquarium guidance, not controlled tolerance limits. Do not infer a universal minimum tank volume.',
    sourceUrl: 'https://www.marinespecies.org/',
    batch: 94,
    references: ["https://www.liveaquaria.com/products/radiate-top-shell-snail","https://www.marinespecies.org/aphia.php?p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["LiveAquaria reports a maximum size around 3.8 cm, nocturnal algae/detritus grazing and ability to right itself after overturning.","Supplemental herbivore food may be needed if natural algae is insufficient; no fixed portion or schedule is published."],
    reviewedOn: '2027-01-01',
    researchUpdateBatch: 105,
    profile: {"identification":"Conical, thick-shelled Indo-Pacific top shell, sometimes sold as Red Stripe Trochus; maximum size about 3.8 cm.","origin":"Indo-Pacific.","habitat":"Shallow reef surfaces with algae and detritus.","aquariumRequirements":"Established marine aquarium with live rock and adequate grazing area. LiveAquaria reports that it can right itself after overturning.","substrate":"Live rock and hard surfaces.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"No species-specific intensity is established; provide a normal marine day-night cycle.","waterParameters":"LiveAquaria lists SG 1.023–1.025, pH 8.1–8.4 and dKH 8–12; trade targets only.","temperature":"LiveAquaria lists 22–26°C; trade guidance only.","feeding":"Nocturnal herbivore grazing algae and detritus; supplement with herbivore food if natural growth is insufficient.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid pufferfish, triggerfish and shell-crushing crabs.","commonProblems":"Starvation in overly clean aquaria, acclimation stress and predation by snail-eating tankmates.","communitySuitability":{"verdict":"Conditional","reason":"Species-specific aquarium observations are promising, but important long-term care and breeding details remain unverified."},"reproduction":{"breedingConditions":"No repeatable home-aquarium breeding protocol was established.","eggsOrYoung":"Species-specific larval and juvenile rearing details remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific natural-history and aquarium sources. No universal minimum volume or fixed feeding ration is invented."},
    status: 'Researched profile — care guidance available'},
  {
    id: 'za-marine-columbella-mercatoria',
    commonName: 'Common Dove Snail',
    scientificName: 'Columbella mercatoria',
    category: 'Snails and molluscs',
    subcategory: 'Grazing snails',
    waterTypes: ['Marine'],
    summary: "A small Atlantic marine dove snail, about 20 mm, that grazes film algae, diatoms, fine hair algae and algal detritus on rock, glass and substrate. It can reproduce in aquaria in small numbers.",
    caution: "Suitable only where natural grazing is available; do not rely on it as a complete algae-control solution. Supplement with marine algae food only when natural grazing is insufficient and remove uneaten food. No fixed feeding frequency or universal minimum volume is established.",
    sourceUrl: 'https://www.reefcleaners.org/dove-snail-detail',
    batch: 94,
    references: ["https://www.reefcleaners.org/dove-snail","https://coralaxy.de/en/products/columbella-mercatoria-1"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Reef Cleaners reports a maximum size around 20 mm and activity on rocks, glass and substrate.","It consumes film algae, diatoms, fine hair algae, algal detritus and some cyanobacteria; it prefers hard surfaces but also visits sand.","Eggs hatch as fully formed juveniles without a planktonic larval stage, allowing small numbers to reproduce in aquaria.","No evidence-based fixed feeding frequency or portion size was found."],
    profile: {"identification":"A small Atlantic dove snail with a variable shell pattern, reaching about 20 mm.","origin":"Atlantic Ocean.","habitat":"Hard surfaces such as rocks and glass, with occasional activity on sand.","aquariumRequirements":"A mature marine aquarium with established film algae and diatoms. Provide hard surfaces to graze and do not rely on it as the sole means of algae control.","substrate":"Rock, glass and substrate; it prefers hard grazing surfaces but also visits sand.","filtration":"Stable marine water quality and protection from pump intakes.","lighting":"Normal marine aquarium lighting that supports natural film algae; no special species-specific lighting requirement was established.","waterParameters":"No species-specific validated pH, salinity or temperature range was established.","temperature":"No exact species-specific aquarium temperature target established.","feeding":"Grazes film algae, diatoms, fine hair algae, algal detritus and some cyanobacteria. If natural grazing is insufficient, provide small amounts of suitable marine algae food and remove uneaten supplements.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on small snails.","incompatibleSpecies":"Avoid snail-eating fish, shell-crushing crabs and aggressive hermit crabs.","commonProblems":"Starvation in a new or overly clean aquarium; predation; and pump-intake injury.","communitySuitability":{"verdict":"Conditional","reason":"A small grazer for mature marine aquaria with adequate natural film algae. It is not a guaranteed algae-control solution."},"reproduction":{"breedingConditions":"Reproduction can occur in aquaria; eggs hatch as fully formed juveniles without a planktonic larval stage.","eggsOrYoung":"Direct development produces fully formed juvenile snails; small numbers may survive in ordinary aquaria.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Species-specific aquarium diet, size, substrate use and direct-development reproduction are supported by Reef Cleaners. Exact water targets and feeding frequency are not established."},
    researchUpdateBatch: 102,
    reviewedOn: '2027-01-01',
    status: 'Researched profile — care guidance available'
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    summary: 'Indo-Pacific sand-burrowing nassariid, reported around 20–35 mm, that emerges to scavenge organic matter and meaty leftovers.',
    caution: 'Likely a carnivorous scavenger, not an algae grazer. Available aquarium guidance is limited; exact feeding schedule, long-term survival and universal tank size remain unverified.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+margaritifer',
    batch: 95,
    references: ["https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+margaritifer","https://www.conchology.be/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Taxonomy and regional shell records support identity and reported 20–35 mm size; a single aquarium source lists 23–28°C but no multi-source consensus was found.","Keep as a research candidate until species-specific captive feeding and maintenance evidence is stronger."],
    reviewedOn: '2027-01-01',
    researchUpdateBatch: 105,
    status: 'Research candidate — not verified for stocking advice'},
  {
    id: 'za-marine-lithopoma-phoebium',
    commonName: 'Spiny Star Snail',
    scientificName: 'Lithopoma phoebium',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Astraea phoebia', 'Astralium phoebium', 'Spiny Star Astraea', 'Ninja Star Snail'],
    summary: 'Small western Atlantic star-shell, about 2.5 cm, that grazes green microalgae, turf/hair algae and diatoms; older aquarium literature calls it Astraea phoebia.',
    caution: 'Can struggle to right itself when overturned and is sensitive to abrupt salinity change. Do not leave it upside down.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=413409&p=taxdetails',
    batch: 96,
    references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2768","https://www.marinespecies.org/aphia.php?id=413409&p=taxdetails"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Saltcorner reports about 2.5 cm, shallow western Atlantic rocky habitat, algae/diatom grazing and aquarium specimens lasting years.","It may be unable to right itself after overturning; gently place it foot-down on a stable surface. The old Astraea name remains a searchable synonym."],
    reviewedOn: '2027-01-01',
    researchUpdateBatch: 105,
    profile: {"identification":"Small western Atlantic star-shell with greenish-tan spiral shell and small protrusions; about 2.5 cm. Older aquarium literature calls it Astraea phoebia.","origin":"Western Atlantic, Florida to Brazil.","habitat":"Shallow intertidal rock and rubble covered in algae and diatoms.","aquariumRequirements":"Mature marine aquarium with algae-bearing rock and stable salinity. May struggle to right itself after overturning.","substrate":"Rock and rubble.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"No species-specific intensity is established; provide a normal marine day-night cycle.","waterParameters":"Saltcorner lists SG 1.023–1.025 and pH 8.0–8.4; trade reference values.","temperature":"Saltcorner lists 20–26°C; single-source guidance.","feeding":"Grazes green microalgae, turf/hair algae and brown diatoms. Supplement with nori or vegetable algae tablets if natural food is insufficient.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid pufferfish, triggerfish and shell-crushing crabs; turn overturned animals upright.","commonProblems":"Starvation in overly clean aquaria, acclimation stress and predation by snail-eating tankmates.","communitySuitability":{"verdict":"Conditional","reason":"Species-specific aquarium observations are promising, but important long-term care and breeding details remain unverified."},"reproduction":{"breedingConditions":"No repeatable home-aquarium breeding protocol was established.","eggsOrYoung":"Species-specific larval and juvenile rearing details remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific natural-history and aquarium sources. No universal minimum volume or fixed feeding ration is invented."},
    status: 'Researched profile — care guidance available'},
  {
    id: 'za-marine-babylonia-formosae',
    commonName: 'Orange Marble Snail',
    scientificName: 'Babylonia formosae',
    category: 'Snails and molluscs',
    subcategory: 'Sand and detritus snails',
    waterTypes: ['Marine'],
    aliases: ['Formosan Ivory Shell', 'Babylon Snail', 'Orange Marble Babylon'],
    summary: 'Tropical marine babylon whelk that buries in sand and searches for meaty food; a carnivorous scavenger rather than an algae-cleaning snail.',
    caution: 'May prey on smaller snails and bivalves. Reported adult sizes vary from about 3.5–6 cm to around 8 cm; plan for the larger animal and do not assume reef safety.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Babylonia',
    batch: 96,
    references: ["https://www.conchology.be/?family=BABYLONIIDAE&fullspecies=Babylonia+formosae+formosae&shellID=330&t=263","https://www.abyssaquatics.co.uk/product/orange-marble-snail/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Species accounts and aquarium trade descriptions support sand-burying and carnivorous scavenging behaviour; adult-size estimates conflict between sources.","No sufficiently robust, multi-source home-aquarium temperature, feeding-frequency or breeding protocol was established."],
    reviewedOn: '2027-01-01',
    researchUpdateBatch: 105,
    status: 'Research candidate — not verified for stocking advice'}
];

const MARINE_ANEMONE_RESEARCH_CANDIDATES_106 = ([
  {
    id: 'entacmaea-quadricolor', commonName: 'Bubble-tip anemone', scientificName: 'Entacmaea quadricolor',
    category: 'Anemones', subcategory: 'Clownfish-hosting anemones', waterTypes: ['Marine'],
    aliases: ['Bubble tip anemone', 'Rose bubble-tip anemone', 'BTA'],
    summary: 'Indo-Pacific and Red Sea host anemone with a distinctive bulbous-tipped tentacle form; commonly kept with clownfish and capable of splitting in aquariums.',
    caution: 'More adaptable than many host anemones, but still needs a mature, stable marine aquarium. It can move and sting neighbouring corals; protect pump and overflow intakes. Captive-propagated specimens are generally a safer choice than stressed wild-collected stock.',
    sourceUrl: 'https://reefbuilders.com/2023/02/08/the-indomitable-red-bubble-tip-anemone/',
    references: ['Reef Builders — The indomitable Red Bubble Tip Anemone', 'Practical Fishkeeping — Keeping anemones in the reef aquarium', 'Nausicaá — Bubble-tip anemone species profile'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    references: ['Saltcorner — Heteractis crispa species profile', 'LiveAquaria — Sebae Anemone care profile', 'Practical Fishkeeping — Keeping anemones in the reef aquarium'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Identification and range: Heteractis crispa is also called the Leathery Sea Anemone. It occurs across the Indo-West Pacific, from the Red Sea toward the central Pacific.',
      'Adult size: Specialist aquarium references report an oral disc around 30 cm (12 in), with larger individuals possible. Plan for the mature footprint rather than the small size often sold.',
      'Placement and substrate: It may attach in a protected rock or rubble crevice or bury its foot in sand. One specialist reference recommends a sand bed around 10 cm deep when it chooses a buried position.',
      'Lighting and feeding: Provide strong reef lighting and moderate water movement. It is photosynthetic but also takes small marine meaty foods; sources differ on feeding frequency, so use small portions and monitor body condition and water quality.',
      'Compatibility and breeding: It can host several clownfish species, but compatibility depends on the exact clownfish species and is not guaranteed. Keep it away from corals and vulnerable invertebrates because of its sting and possible movement. Species-specific captive breeding details remain incomplete.'
    ],
    reviewedOn: '2026-12-31', batch: 106,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Heteractis_crispa.jpg/960px-Heteractis_crispa.jpg',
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
    references: ['LiveAquaria — Long Tentacle Anemone care profile', 'Tropical Fish Hobbyist — Anemones and Clownfishes: 3 Symbiotic Pairs', 'Quality Marine — Macrodactyla doreensis species and care notes'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    references: ['LiveAquaria — Ritteri / Magnificent Anemone care profile', 'Saltcorner — Heteractis magnifica species profile', 'OATA — Tropical Marine Invertebrates: How to care for anemones'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Identification and range: Heteractis magnifica is also known as the Ritteri Anemone. It occurs across the Indo-West Pacific, including the Red Sea and Pacific island reefs.',
      'Adult size: Saltcorner records a possible diameter around 90 cm (36 in) in the wild. Aquarium specimens may remain smaller, but a very large adult footprint must be planned for.',
      'Placement and lighting: It usually attaches its foot to exposed rock in open water, often high on the reef. It needs intense lighting and strong water movement; weak light or poor flow can lead to persistent expansion, movement or decline.',
      'Feeding: It is photosynthetic and also captures animal prey. Offer suitable marine meaty foods in controlled portions; avoid using heavy feeding as a substitute for adequate light.',
      'Compatibility: It naturally hosts many clownfish species but has a powerful sting and can injure nearby corals and animals. LiveAquaria classifies it as expert-only; it is not recommended for a new marine keeper.'
    ],
    reviewedOn: '2026-12-31', batch: 106,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Heteractis_magnifica%2C_Amphiprion_nigripes.jpg/960px-Heteractis_magnifica%2C_Amphiprion_nigripes.jpg',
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
    references: ['Oregon Coast Aquarium — Carpet Anemone species profile', 'Tropical Fish Hobbyist — Carpet Anemone Care', 'National University of Singapore — Prey capture by Stichodactyla haddoni'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Identification and habitat: Stichodactyla haddoni is commonly called Haddon’s Carpet Anemone. It lives mainly on soft sand in Indo-Pacific reef habitats, with its column buried and oral disc spread over the substrate.',
      'Adult size: Oregon Coast Aquarium reports a usual diameter around 50 cm, with some individuals reaching about 95 cm. This is a large animal and needs a dedicated footprint.',
      'Placement: Provide a broad, stable sand area so the column and foot can bury. Do not force the foot onto rock if the animal is adapted to a sandy position.',
      'Feeding and predation: It gains energy from symbiotic algae and captures small invertebrates and juvenile fish. A published observation records it consuming a hermit crab; treat small fish and invertebrates as potential prey.',
      'Compatibility and breeding: It associates with some clownfish, including Saddleback and Clarkii clownfish, but its sting and predatory feeding still pose a risk to tankmates. Oregon Coast Aquarium records broadcast spawning.'
    ],
    reviewedOn: '2026-12-31', batch: 106,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Stichodactyla_haddoni_01_by_Line1.JPG/960px-Stichodactyla_haddoni_01_by_Line1.JPG',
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
    references: ['Practical Fishkeeping — Keeping anemones in the reef aquarium', 'Tropical Fish Hobbyist — Carpet Anemone Care', 'Wikimedia Commons — Stichodactyla gigantea, Koh Phangan'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Identification and habitat: Stichodactyla gigantea is one of the carpet anemones. It has a broad oral disc covered in short tentacles and is found on Indo-Pacific reefs.',
      'Adult size and aquarium footprint: It can grow beyond 1 m in diameter. Practical Fishkeeping recommends a minimum aquarium volume around 500 L and a sand bed at least 10 cm deep for a suitable burrowing position.',
      'Lighting and flow: It requires strong reef lighting and suitable, well-distributed water movement. It should only be considered for a mature, stable marine system.',
      'Feeding and predation: It is photosynthetic but also captures animal prey. It can consume a wide range of fish and invertebrates; even clownfish are not automatically safe.',
      'Compatibility: It can host some clownfish and other symbionts, but the tank must be designed around its size and predatory risk. Keep it away from vulnerable fish and invertebrates.'
    ],
    reviewedOn: '2026-12-31', batch: 106,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Stichodactyla_gigantea%2C_Koh_Phangan.jpg/960px-Stichodactyla_gigantea%2C_Koh_Phangan.jpg',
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
    references: ['Reef Builders — The Flower Anemone: A Hardy Caribbean Beauty', 'Saltcorner — Phymanthus crucifer species profile', 'University of the West Indies — Phymanthus crucifer ecology guide'], 'https://tropicalfishandaquariums.com/shrimp/'],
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
,
{
  id: 'heterandria-formosa',
  commonName: 'Least Killifish',
  scientificName: 'Heterandria formosa',
  category: 'Fish',
  subcategory: 'Livebearers',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  summary: 'A very small North American livebearer that inhabits shallow, densely vegetated freshwater margins and is best maintained as a small colony with similarly tiny, peaceful tankmates.',
  caution: 'Do not confuse this species with Gambusia mosquito fish. Its tiny adult males are easily intimidated or eaten by larger fish, and it does not suit a typical mixed community aquarium.',
  sourceUrl: 'https://www.seriouslyfish.com/species/heterandria-formosa/',
  references: [
    'Tropical Fish & Aquariums — Livebearers: https://tropicalfishandaquariums.com/livebearers/',
    'Seriously Fish — Heterandria formosa: https://www.seriouslyfish.com/species/heterandria-formosa/',
    'FishBase — Heterandria formosa: https://www.fishbase.se/summary/Heterandria-formosa.html'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Heterandria formosa is the accepted species name and is commonly called Least Killifish or Dwarf Livebearer. It is a poeciliid livebearer, not a true killifish.',
    'Adult size: males reach about 20 mm standard length; females are larger. Do not convert this to a total-length claim without a source.',
    'Natural range and habitat: southeastern United States; shallow, heavily vegetated margins of still or sluggish water. Some populations occur in brackish conditions, but the aquarium profile is assigned to Freshwater based on its normal freshwater husbandry.',
    'Water: 20–26°C, pH 7.0–8.0 and GH 5–20 dGH are reported by specialist aquarium reference. KH and TDS are not established.',
    'Aquarium: use a mature, gently filtered, densely planted aquarium with minimal current. A small colony needs more space and cover than a single pair; do not treat a tiny pair-only tank as the preferred colony setup.',
    'Social and compatibility: maintain a colony with several females and males. Males may spar but serious injury is uncommon. Larger, faster or predatory fish can eat the males and outcompete the colony; similarly sized peaceful fish and appropriately sized shrimp are safer companions.',
    'Diet: omnivorous; accept small prepared foods but include live or frozen microfoods such as Artemia and Daphnia and some vegetable/algal matter. Ensure food is small enough for the males.',
    'Breeding: a livebearer with superfetation; embryos at different developmental stages can be present simultaneously. Females may release a few relatively large fry every day or two rather than one large brood. Fry can take powdered foods and Artemia nauplii; adults usually do not prey heavily on their own fry.',
    'Tropical Fish & Aquariums lists this species in its livebearer comparison, but its page-wide minimum-tank values are group-level editorial guidance and are not used as a species-specific tank-size rule.'
  ],
  profile: {
    identification: 'Tiny, slender livebearing toothcarp. Males are especially small and have a conspicuous gonopodium; females are larger-bodied.',
    origin: 'Southeastern United States, including coastal plain drainages.',
    habitat: 'Shallow, densely vegetated margins of still or sluggish freshwater. Some natural populations tolerate brackish conditions.',
    aquariumRequirements: 'A mature, densely planted aquarium with gentle filtration, low current and cover at the surface and among fine-leaved plants. Maintain a small colony rather than treating this as a solitary nano fish.',
    substrate: 'No specialist substrate is required; use a stable substrate that supports plants and does not trap waste.',
    filtration: 'Gentle sponge filtration is suitable. Avoid strong current and protect fry from filter intakes.',
    lighting: 'Moderate lighting with floating or fine-leaved plants for cover.',
    waterParameters: 'pH 7.0–8.0; GH 5–20 dGH. KH and TDS are not established.',
    temperature: '20–26°C.',
    feeding: 'Small omnivorous foods. Offer fine-quality prepared foods alongside live or frozen Artemia, Daphnia and other microfoods; include some vegetable/algal matter. Feed small portions that the tiny males can swallow and remove uneaten food.',
    suitableTankmates: 'Best in a species-focused colony. If mixed, choose only similarly tiny, peaceful fish and shrimp that will not outcompete or prey on the adults or fry.',
    incompatibleSpecies: 'Avoid larger fish, aggressive fish, fast feeders and predators that can swallow the tiny males or fry.',
    commonProblems: 'Being eaten or outcompeted in mixed communities; loss of fry through filter intake; poor feeding when food is too large; stress in open, strongly circulated tanks.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable for a carefully planned micro-community or species-focused planted tank, but too small for most ordinary community fish combinations.' },
    reproduction: {
      breedingConditions: 'A planted colony with both sexes is usually sufficient. Females can carry embryos at overlapping developmental stages.',
      eggsOrYoung: 'Live young are released in small numbers over time rather than in a single large brood. Fry are relatively large for the adult size and can take powdered food and Artemia nauplii.',
      parentalCare: 'No parental care. Adults usually show limited predation on their own fry, but dense cover improves survival.'
    },
    southAfricaStatus: '',
    researchStatus: 'Species-specific care profile compiled from specialist aquarium references and the Tropical Fish & Aquariums group comparison. Exact colony footprint and local trade availability remain to be checked.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Researched profile — care guidance available'
},
{
  id: 'sphaerichthys-osphromenoides',
  commonName: 'Chocolate Gourami',
  scientificName: 'Sphaerichthys osphromenoides',
  category: 'Fish',
  subcategory: 'Gouramis',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  summary: 'A small, slow-moving blackwater gourami from peat-swamp and forest-stream habitats that needs very soft, acidic water, subdued light and careful feeding.',
  caution: 'Not a routine beginner community fish. Wild-type specimens are sensitive to unsuitable water and are easily outcompeted by larger or more boisterous tankmates.',
  sourceUrl: 'https://www.seriouslyfish.com/species/sphaerichthys-osphromenoides/',
  references: [
    'Tropical Fish & Aquariums — Gouramis: https://tropicalfishandaquariums.com/gouramis/',
    'Seriously Fish — Sphaerichthys osphromenoides: https://www.seriouslyfish.com/species/sphaerichthys-osphromenoides/',
    'Practical Fishkeeping — The Chocolate Gourami: https://www.practicalfishkeeping.co.uk/features/the-chocolate-gourami-sphaerichthys-osphromenoides/'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Sphaerichthys osphromenoides, Chocolate Gourami. It is distinct from the other chocolate gourami species and should not be merged with S. selatanensis.',
    'Adult size: about 50 mm standard length in the specialist profile; trade listings may quote total length or larger captive specimens.',
    'Natural range and habitat: peat swamps and sluggish, vegetated waters in parts of the Malay Peninsula, Sumatra and Borneo. Water is often very soft, acidic and tannin-stained.',
    'Water: specialist aquarium guidance gives 26–31°C, pH 4.0–6.5 and GH 0–3 dGH for wild fish; captive-bred fish may adapt to somewhat higher hardness. Do not present the upper captive tolerance as the wild-water optimum. KH and TDS remain unverified.',
    'Aquarium: a shaded, mature, well-structured aquarium with soft sand, roots, leaf litter, floating plants and gentle filtration. Avoid strong flow and abrupt large water changes.',
    'Social behaviour: slow-moving and conspecific-oriented. A group of six or more is advised by specialist guidance; hierarchy and feeding competition can occur within groups.',
    'Compatibility: choose small, peaceful, slow-moving tankmates. Fast or assertive fish can intimidate it and take food before it feeds.',
    'Diet: micropredator taking small aquatic crustaceans, worms, insect larvae and zooplankton. It may initially reject dry foods; use small live or frozen foods such as Artemia nauplii, Daphnia and micro-worms while gradually testing suitable prepared foods.',
    'Breeding: published aquarium sources describe difficult breeding and specialist mouthbrooding behaviour in the genus. Exact sex roles, incubation duration and fry schedule for this entry are not asserted here pending a species-specific source check.',
    'Tropical Fish & Aquariums gives family-wide gourami ranges; these broad values are not substituted for the much narrower species-specific blackwater requirements above.'
  ],
  profile: {
    identification: 'Small, deep-bodied brown gourami with a distinctive chocolate pattern. Identify it separately from other Sphaerichthys species; trade names can be inconsistent.',
    origin: 'Malay Peninsula, Sumatra and Borneo, with locality-specific records requiring care.',
    habitat: 'Peat-swamp forest waters, shallow pools and slow-flowing vegetated streams with very soft, acidic, tannin-rich water.',
    aquariumRequirements: 'A mature, shaded blackwater-style aquarium with abundant cover, leaf litter, roots and floating plants. Keep in a group and avoid abrupt changes in chemistry.',
    substrate: 'Soft sand or fine, smooth substrate with leaf litter and wood.',
    filtration: 'Mature biological filtration with gentle flow. Avoid turbulent current and large sudden water changes.',
    lighting: 'Subdued lighting, diffused by floating vegetation.',
    waterParameters: 'Wild-fish reference: pH 4.0–6.5 and GH 0–3 dGH. Captive-bred fish may tolerate higher hardness, reported up to about 10 dGH. KH and TDS are not established.',
    temperature: '26–31°C in the specialist wild-fish profile.',
    feeding: 'Micropredator. Offer small live or frozen Artemia nauplii, Daphnia, grindal worms, micro-worms and other suitably small aquatic foods. Some individuals are reluctant to accept dry foods. Feed carefully so all group members receive food.',
    suitableTankmates: 'Small, peaceful, slow-moving species with matching soft, acidic water requirements; a species-focused group is often the safest option.',
    incompatibleSpecies: 'Avoid fast, boisterous, aggressive or substantially larger fish that can intimidate it or outcompete it at feeding time. Do not mix with close congeners where hybridisation risk is a concern.',
    commonProblems: 'Failure to thrive in hard or alkaline water; stress from strong current or abrupt water changes; chronic underfeeding when outcompeted; disease risk in immature or unstable aquaria.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best for experienced keepers able to provide stable, very soft acidic water and carefully selected tankmates.' },
    reproduction: {
      breedingConditions: 'Breeding is considered difficult. Provide a quiet, mature, soft and acidic setup with abundant cover. Do not publish an exact home protocol until species-specific evidence is reconciled.',
      eggsOrYoung: 'Mouthbrooding is reported within Sphaerichthys, but species-specific incubation timing and fry feeding details are not confirmed in this profile.',
      parentalCare: 'Parental mouthbrooding is reported for the genus; exact role and timing for this species require further confirmation.'
    },
    southAfricaStatus: '',
    researchStatus: 'Species-specific water, habitat and diet guidance verified from specialist references. Exact breeding sequence and captive-bred tolerance range need further corroboration.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Researched profile — care guidance available'
},
{
  id: 'pseudomugil-luminatus',
  commonName: 'Red Neon Blue-eye',
  scientificName: 'Pseudomugil luminatus',
  category: 'Fish',
  subcategory: 'Rainbowfish and blue-eyes',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  summary: 'A tiny, active New Guinea blue-eye with vivid red-orange and neon-blue male coloration; it shoals loosely and suits a planted aquarium with small peaceful companions.',
  caution: 'Very small and easily intimidated or eaten. Do not confuse it with Pseudomugil paskai; the two are similar but distinct species.',
  sourceUrl: 'https://rainbowfish.angfa.org.au/blue_eye_species/pseudomugil_luminatus.html',
  references: [
    'Tropical Fish & Aquariums — Rainbowfish: https://tropicalfishandaquariums.com/rainbowfish/',
    'Home of the Rainbowfish (ANGFA) — Pseudomugil luminatus: https://rainbowfish.angfa.org.au/blue_eye_species/pseudomugil_luminatus.html',
    'FishBase — Pseudomugil luminatus: https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Pseudomugil&SpeciesName=luminatus&print=&sps=',
    'California Academy of Sciences — Eschmeyer’s Catalog of Fishes: https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=74290',
    'HeldeReef Aquatics — Red Neon Blue-eye: https://www.heldereef.co.za/freshwater-livestock/freshwater-fish/blue-eye-red-neon-pseudomugil-luminatus/'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Pseudomugil luminatus Allen, Unmack & Hadiaty, 2016; accepted species name confirmed by Eschmeyer’s Catalog of Fishes. It is not P. paskai.',
    'Adult size: FishBase reports about 1.92 cm standard length; the ANGFA account gives about 22 mm SL. Do not convert these to total length.',
    'Range and habitat: known from the Timika area of Papua Province, Indonesian New Guinea. Habitat includes sago-Pandanus swamp and forest streams with clear but dark-stained, slow-flowing water. A government species report gives 26–28°C, pH 4.8–7.2 and conductivity 7–126 µS/cm at sampled sites.',
    'Aquarium water: aquarium references vary. A South African breeder lists 22–26°C and pH 6.5–7.5; broader hobby guidance gives 22–28°C. A practical starting overlap is 22–26°C and pH 6.5–7.5, with KH/GH/TDS not sufficiently established as species-specific targets.',
    'Aquarium: planted tank with floating cover, open swimming space, dark substrate and stable clean water. Avoid strong current and abrupt deterioration in water quality.',
    'Social behaviour: active, loosely shoaling blue-eye. Keep a group of at least six; several males can display, but ensure females and subordinate males have cover and feeding access.',
    'Diet: micropredator taking tiny insects and zooplankton. Offer fine micro-pellets or crushed flake supplemented with baby brine shrimp, Daphnia, microworms and other small live/frozen foods.',
    'Compatibility: small, peaceful fish and adult dwarf shrimp may be suitable. Avoid larger, aggressive or fast-feeding species that can prey on or outcompete it.',
    'Breeding: continuous egg scattering/spawning is described in hobby sources, with eggs attached to plants or spawning mops. Exact egg count, incubation duration and fry schedule vary and remain provisional.',
    'Conservation context: FishBase reports an Endangered assessment dated 2019. This is a conservation note, not an aquarium care parameter.'
  ],
  profile: {
    identification: 'Tiny blue-eye. Adult males have a yellowish to reddish body, a bright neon-blue stripe along the upper body and spotted median fins; females are plainer.',
    origin: 'Timika region, Papua Province, Indonesian New Guinea.',
    habitat: 'Sago-Pandanus swamp and slow-flowing forest streams with clear, dark-stained water and dense marginal vegetation.',
    aquariumRequirements: 'A planted aquarium with floating cover, dark substrate, gentle circulation and open midwater swimming space. Keep a group and avoid larger tankmates.',
    substrate: 'Dark sand or fine smooth substrate; provide planted areas and leaf litter where appropriate.',
    filtration: 'Stable, efficient biological filtration with gentle flow and good oxygenation.',
    lighting: 'Moderate lighting with floating plants to diffuse glare and provide cover.',
    waterParameters: 'A practical aquarium starting range is pH 6.5–7.5. Natural sampled waters include pH 4.8–7.2; KH, GH and TDS targets are not established.',
    temperature: '22–26°C practical aquarium starting range; natural sampled sites were reported at 26–28°C.',
    feeding: 'Micropredator. Feed small micro-pellets or crushed flake and supplement with baby brine shrimp, Daphnia, microworms and other tiny live or frozen foods. Use small portions and confirm all fish feed.',
    suitableTankmates: 'Other tiny, peaceful fish and adult dwarf shrimp; keep a group of at least six and allow room for display behaviour.',
    incompatibleSpecies: 'Avoid larger fish, aggressive species and fast feeders that can eat, intimidate or outcompete this small blue-eye.',
    commonProblems: 'Stress and predation in mixed communities; poor feeding when foods are too large; deterioration in water quality; confusion with the similar Pseudomugil paskai.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable for a carefully selected nano community with matching small peaceful species; a species-focused planted group is safer.' },
    reproduction: {
      breedingConditions: 'Egg scattering among fine plants or a spawning mop is reported. A dedicated shallow, gently filtered setup may improve egg and fry survival.',
      eggsOrYoung: 'Eggs are attached to vegetation or spawning material. Exact incubation time and first-food schedule need more species-specific corroboration.',
      parentalCare: 'No parental care; adults may consume eggs or fry, so provide cover or separate spawning material.'
    },
    southAfricaStatus: '',
    researchStatus: 'Identity, range and habitat confirmed from taxonomic and specialist sources. Aquarium water and breeding details are supported by a mixture of specialist and local breeder references and remain provisional where noted.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Researched profile — care guidance available'
},
{
  id: 'ambastaia-sidthimunki',
  commonName: 'Dwarf Chain Loach',
  scientificName: 'Ambastaia sidthimunki',
  category: 'Fish',
  subcategory: 'Loaches',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  summary: 'A small, highly social botia that often swims above the substrate and can be maintained in planted aquaria when kept in a substantial group with clean, oxygenated water.',
  caution: 'Do not keep singly or in pairs. Reports of fin-nipping or aggression conflict; use a large group and avoid slow, long-finned tankmates.',
  sourceUrl: 'https://www.seriouslyfish.com/species/ambastaia-sidthimunki/',
  references: [
    'Tropical Fish & Aquariums — Loaches: https://tropicalfishandaquariums.com/loaches/',
    'Seriously Fish — Ambastaia sidthimunki: https://www.seriouslyfish.com/species/ambastaia-sidthimunki/',
    'The Trop Company — Dwarf Chain Loach: https://www.tropco.co.uk/product_info.php?cPath=86&products_id=4876'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Ambastaia sidthimunki, Dwarf Chain Loach. Do not conflate it with A. nigrolineata; older distribution claims for the latter have sometimes been misapplied to A. sidthimunki.',
    'Adult size: specialist aquarium reference reports about 60 mm standard length.',
    'Range and habitat: restricted to the Mae Klong basin in western Thailand and the Ataran drainage near the Thailand–Myanmar border according to specialist locality review. Habitat includes clear, well-oxygenated forest streams with sand, rocks, driftwood and leaf litter.',
    'Aquarium footprint: specialist guidance recommends at least an 80 × 30 cm base. Plan for the group and adult activity rather than using a generic small-tank minimum.',
    'Water: a practical aquarium range is about 22–27°C and pH 6.0–7.5. GH/KH/TDS are not reliably established in the sources reviewed.',
    'Maintenance: mature, clean, well-oxygenated water, moderate flow, smooth substrate and numerous hides. They squeeze into gaps; block spaces where a fish could become trapped and use a tight lid.',
    'Social needs: keep at least five or six, preferably ten or more. Small groups can produce social stress and abnormal aggression.',
    'Behaviour and compatibility: often described as peaceful but specialist reports conflict, including possible damage to sedentary or long-finned fish. Avoid treating the species as universally community-safe; observe interactions and use robust, active companions.',
    'Diet: omnivorous, taking sinking prepared foods, frozen/live foods and small invertebrates. It may eat snails but is not an obligate snail-eater and should not be marketed as pest control.',
    'Breeding: captive breeding details and a reliable fry schedule were not established in the sources reviewed.'
  ],
  profile: {
    identification: 'Small, slender botia with a chain-like dark pattern along the flanks. It is more active in open water than many bottom-oriented loaches.',
    origin: 'Mae Klong basin and Ataran drainage in western Thailand, near the Thailand–Myanmar border.',
    habitat: 'Clear, well-oxygenated forest streams with mixed sand and rock, submerged wood and leaf litter; some sections are slow to moderately flowing.',
    aquariumRequirements: 'A mature, well-oxygenated planted aquarium with open swimming space, smooth sand or fine gravel, wood, rocks and multiple hides. Provide an 80 × 30 cm or larger base and a tight lid.',
    substrate: 'Smooth sand or fine gravel with rounded stones; avoid sharp edges and narrow gaps that can trap fish.',
    filtration: 'Strong biological filtration, clean water and moderate current. Avoid introducing the species to an immature aquarium.',
    lighting: 'Subdued to moderate lighting with planted cover and shaded retreats.',
    waterParameters: 'pH 6.0–7.5. GH, KH and TDS targets remain unresolved.',
    temperature: '22–27°C practical aquarium range.',
    feeding: 'Omnivorous bottom and midwater feeder. Offer quality sinking foods, small frozen/live foods and a varied prepared diet. Feed across several locations so the whole group can eat; snails may be eaten but are not a complete or required diet.',
    suitableTankmates: 'Robust, active fish with matching water needs that are not small enough to be eaten and do not have delicate trailing fins. Keep a substantial group of conspecifics.',
    incompatibleSpecies: 'Avoid sedentary, very slow or long-finned species where fin damage or harassment could occur; avoid tiny fish and shrimp that may be eaten.',
    commonProblems: 'Social stress in undersized groups; injuries from squeezing into narrow gaps; sensitivity to accumulated organic waste; possible fin damage to tankmates in some setups.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can work in a carefully planned community, but group size, tank footprint and reports of variable aggression need to be considered.' },
    reproduction: {
      breedingConditions: 'No reliable home-aquarium breeding protocol was established.',
      eggsOrYoung: 'Egg and fry details remain unverified.',
      parentalCare: 'Parental care has not been established from the sources reviewed.'
    },
    southAfricaStatus: '',
    researchStatus: 'Species-specific identity, locality, footprint, group size and behaviour researched. Some compatibility reports conflict; breeding and hardness data remain unresolved.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Researched profile — care guidance available'
},
{
  id: 'limnopilos-naiyanetri',
  commonName: 'Thai Micro Crab',
  scientificName: 'Limnopilos naiyanetri',
  category: 'Crustaceans',
  subcategory: 'Freshwater crabs',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  summary: 'A tiny, fully aquatic freshwater crab from Thailand that lives among aquatic roots and plants and feeds by collecting fine suspended particles and biofilm.',
  caution: 'Very small, secretive and easily outcompeted. Keep only in a mature, peaceful aquarium with abundant moss, fine plants and natural microfood.',
  sourceUrl: 'https://www.practicalfishkeeping.co.uk/features/articles/thai-micro-crab-limnopilos-naiyanetri/',
  references: [
    'Tropical Fish & Aquariums — Crabs & Crayfish: https://tropicalfishandaquariums.com/crabs-crayfish/',
    'Practical Fishkeeping — Thai micro crab: https://www.practicalfishkeeping.co.uk/features/articles/thai-micro-crab-limnopilos-naiyanetri/',
    'Diversity — Invasive Potential of Pet-Traded Pill-Box Crabs from Genus Limnopilos: https://www.mdpi.com/1424-2818/11/6/91',
    'Horizon Aquatics — Thai micro crabs: https://www.horizonaquatics.co.uk/products/thai-micro-crabs-limnopilos-naiyanetri'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Limnopilos naiyanetri, a tiny hymenosomatid false spider crab from Thailand. Do not merge with other Limnopilos species.',
    'Adult size: carapace about 1 cm across; not a 1 cm body length measurement.',
    'Natural habitat: originally recorded among the root systems of water hyacinths in Thailand. The species is fully aquatic and does not require a land area.',
    'Water: aquarium sources give roughly 22–27°C and pH 6.5–7.5. GH/KH values from retailers are not a reliable species-specific consensus; keep water stable and avoid extremes.',
    'Aquarium: mature, planted, peaceful aquarium with moss, fine-leaved plants, roots, wood and surfaces carrying biofilm. Use gentle filtration and protect small crabs from filter intakes.',
    'Feeding: fine suspended particles, microorganisms and biofilm collected using setae on the claws. Supplement with finely powdered invertebrate foods and tiny sinking foods; ensure food reaches the crab rather than being taken by fish or shrimp.',
    'Compatibility: the tiny size makes it vulnerable to fish, larger shrimp and more assertive invertebrates. A species-focused setup is safest; small peaceful shrimp and snails may be possible but offspring survival is uncertain.',
    'Breeding: the 2019 scientific review notes that biology and reproduction were poorly studied at that time; it suggests larvae may develop in freshwater. Do not promise easy captive breeding or a verified fry schedule.',
    'Tropical Fish & Aquariums lists this as fully aquatic; this is consistent with specialist aquarium reporting and the scientific review of the genus.'
  ],
  profile: {
    identification: 'Minute freshwater crab with a rounded carapace and long, slender legs. Fine bristles on the claws help collect suspended food particles.',
    origin: 'Thailand.',
    habitat: 'Freshwater vegetation and root systems, including water hyacinth roots in its original locality records.',
    aquariumRequirements: 'A mature, peaceful, densely planted aquarium with moss, fine-leaved plants, roots and wood. Fully aquatic; no land section is required.',
    substrate: 'Fine sand or smooth substrate with leaf litter and plant roots.',
    filtration: 'Gentle filtration with protected intakes; maintain stable, clean water without strong suction.',
    lighting: 'Low to moderate light with dense plant cover and shaded areas.',
    waterParameters: 'pH about 6.5–7.5 from aquarium references. GH, KH and TDS are not established as species-specific targets.',
    temperature: '22–27°C from aquarium references.',
    feeding: 'Fine particulate omnivore/filter-feeder. Provide natural biofilm and microorganisms plus finely powdered invertebrate foods and tiny sinking foods. Feed sparingly but ensure food reaches the crab; remove uneaten material.',
    suitableTankmates: 'Safest in a species-focused setup. Small peaceful shrimp and snails may be considered in a mature aquarium, but competition and predation on young crabs remain possible.',
    incompatibleSpecies: 'Avoid fish, large shrimp, predatory crabs and any tankmate large enough to eat or outcompete this tiny crab.',
    commonProblems: 'Starvation in immature or overly clean tanks; competition for fine foods; predation; loss through filter intakes; stress from unstable water.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only with very small, peaceful companions and abundant mature biofilm; species-only is safest.' },
    reproduction: {
      breedingConditions: 'Captive reproduction is poorly documented. Maintain a mature, stable freshwater setup with abundant cover and microfood.',
      eggsOrYoung: 'Larval development may occur in freshwater, but the published evidence is limited and a reliable home-rearing protocol is not established.',
      parentalCare: 'No dependable species-specific parental-care description was found.'
    },
    southAfricaStatus: '',
    researchStatus: 'Taxonomy, fully aquatic habit and feeding adaptations researched. Exact water chemistry and captive reproduction remain poorly documented.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Researched profile — care guidance available'
},
{
  id: 'physella-acuta',
  commonName: 'Bladder Snail',
  scientificName: 'Physella acuta',
  category: 'Snails and molluscs',
  subcategory: 'Freshwater snails',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Acute Bladder Snail', 'European Physa', 'Physa acuta'],
  summary: 'A small, air-breathing freshwater snail that grazes algae and detritus and often arrives as an unnoticed hitchhiker on plants or decorations.',
  caution: 'Breeds rapidly when food is plentiful. A sudden population increase usually indicates excess available food; it is not a deliberate algae-control solution.',
  sourceUrl: 'https://nas.er.usgs.gov/queries/factsheet.aspx?SpeciesID=1025',
  references: [
    'Tropical Fish & Aquariums — Snails: https://tropicalfishandaquariums.com/snails/',
    'USGS NAS — Physella acuta: https://nas.er.usgs.gov/queries/factsheet.aspx?SpeciesID=1025',
    'Freshwater Gastropods of North America — Physa acuta: https://fwgna.org/species/physidae/p_acuta.html',
    'NatureServe Explorer — Physella acuta: https://explorer.natureserve.org/Taxon/ELEMENT_GLOBAL.2.815001/Physella_acuta'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Physella acuta (Draparnaud, 1805), commonly called acute bladder snail or bladder snail. Older sources may use Physa acuta; retain it as a searchable synonym.',
    'Identification: small, thin, left-opening shell with a short pointed spire; exact identification can be confused with similar Physidae, so do not identify every hitchhiker as this species from shell shape alone.',
    'Habitat: shallow freshwater in ponds, streams, ditches and vegetated margins; tolerates a wide range of conditions and can occur in disturbed waters.',
    'Adult size: USGS reports up to about 16 mm shell height. Tropical Fish & Aquariums gives 0.3–0.5 in (0.8–1.2 cm), which is a typical aquarium size rather than a maximum.',
    'Water: the website gives 18–27°C and pH 7.0–8.0. These are broad aquarium reference values, not a narrow physiological requirement. Species-specific GH/KH/TDS targets are not established.',
    'Diet: grazes algae, biofilm and detritus; supplemental feeding is usually unnecessary in tanks with available food. Avoid excess feeding that drives rapid population growth.',
    'Breeding: lays gelatinous egg masses on submerged surfaces and develops directly. High reproductive output and rapid maturation explain why populations can increase quickly.',
    'Caution: taxonomy within Physidae is difficult and some older names have been treated as synonyms differently by later checklists. Keep the accepted working name explicit and do not create duplicate records for Physa acuta.'
  ],
  profile: {
    identification: 'Small bladder snail with a thin, usually translucent shell that opens to the left. Similar physid snails can be difficult to distinguish without closer examination.',
    origin: 'Native-range interpretation has changed; genetic and fossil evidence supports a North American origin, with widespread introductions elsewhere.',
    habitat: 'Shallow freshwater ponds, streams, ditches and vegetated margins, including disturbed and nutrient-rich waters.',
    aquariumRequirements: 'A hardy freshwater snail often introduced accidentally with plants. It can live in ordinary freshwater aquaria but should be monitored because populations multiply quickly when food is abundant.',
    substrate: 'No special substrate required; uses glass, plants, hardscape and other submerged surfaces.',
    filtration: 'Normal mature aquarium filtration; avoid trapping snails in exposed intakes.',
    lighting: 'No special lighting requirement.',
    waterParameters: 'Tropical Fish & Aquariums gives pH 7.0–8.0. GH, KH and TDS targets are not established for aquarium care.',
    temperature: '18–27°C is the broad range listed by Tropical Fish & Aquariums.',
    feeding: 'Grazes algae, biofilm and detritus. Usually obtains enough food from available surfaces; avoid routine extra feeding unless the aquarium is very clean. Remove excess food to prevent population explosions.',
    suitableTankmates: 'Peaceful fish and shrimp that do not eat small snails.',
    incompatibleSpecies: 'Puffers, snail-eating loaches and other molluscivores may prey on them.',
    commonProblems: 'Rapid population growth when overfed; shell damage in unsuitable acidic or mineral-poor water; misidentification among similar bladder snails.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can live in freshwater aquaria, but often behaves as an incidental hitchhiker rather than a deliberately stocked ornamental snail.' },
    reproduction: {
      breedingConditions: 'No special trigger is required when food and conditions are suitable.',
      eggsOrYoung: 'Gelatinous egg masses are attached to submerged surfaces; development is direct.',
      parentalCare: 'No parental care.'
    },
    southAfricaStatus: '',
    researchStatus: 'Identity, freshwater ecology and reproductive mode supported by USGS and specialist mollusc references. Aquarium temperature and pH are broad website guidance.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Researched profile — care guidance available'
},
{
  id: 'asolene-spixii',
  commonName: 'Spixi Snail',
  scientificName: 'Asolene spixii',
  category: 'Snails and molluscs',
  subcategory: 'Freshwater snails',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Spixi Apple Snail', 'Zebra Apple Snail'],
  summary: 'A small South American freshwater apple-snail relative with a banded shell; it is mostly nocturnal and lays gelatinous egg masses below the water surface.',
  caution: 'Can consume other snail eggs and may damage delicate plants or soft growth. Avoid assuming it has the same adult size or feeding habits as larger Pomacea apple snails.',
  sourceUrl: 'https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Asolene-spixii.pdf',
  references: [
    'Tropical Fish & Aquariums — Snails: https://tropicalfishandaquariums.com/snails/',
    'US Fish & Wildlife Service — Ecological Risk Screening Summary, Asolene spixii: https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Asolene-spixii.pdf'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Asolene spixii (d’Orbigny, 1837), also rendered Asolene spixi in some older aquarium and literature sources. Retain Asolene spixii as the catalogue working name.',
    'Origin: southeastern Brazil, including Rio Grande do Sul and the Rio Paraná region in the FWS risk-screening summary.',
    'Habitat: freshwater rivers, ditches, canals and lakes. It can remain hidden or partly buried during inactive periods.',
    'Adult size: the Tropical Fish & Aquariums page gives about 0.8–1.2 in (2–3 cm); this should be treated as a typical aquarium estimate pending a stronger species-specific maximum-size reference.',
    'Water: the site gives 20–26°C and pH 7.0–8.0. These are provisional aquarium values; GH/KH/TDS and the full tolerance range are not established from the independent source reviewed.',
    'Behaviour and diet: largely nocturnal; feeds on algae and plant-associated material. The aquarium site reports egg predation, so do not assume compatibility with other snail breeding colonies.',
    'Reproduction: lays gelatinous egg masses on submerged objects or vegetation. Development is aquatic; exact incubation time and fry/juvenile feeding schedule were not established.',
    'Do not transfer care figures from Pomacea species to Asolene without species-specific evidence.'
  ],
  profile: {
    identification: 'Small apple-snail relative with a pointed shell and dark spiral bands on a lighter ground colour.',
    origin: 'Southeastern Brazil, including the Rio Grande do Sul and Paraná region.',
    habitat: 'Freshwater rivers, ditches, canals and lakes, including vegetated margins.',
    aquariumRequirements: 'A freshwater aquarium with stable water, plant cover and surfaces for grazing. Provide hides for its nocturnal activity and monitor plant damage and snail-egg predation.',
    substrate: 'Sand or fine smooth substrate; the snail may partly bury itself when inactive.',
    filtration: 'Mature, stable filtration; protect the animal from exposed filter intakes.',
    lighting: 'Normal aquarium lighting with shaded retreats; it is more active at night.',
    waterParameters: 'Tropical Fish & Aquariums lists pH 7.0–8.0; GH, KH and TDS remain unverified.',
    temperature: '20–26°C provisional aquarium range from the website.',
    feeding: 'Grazes algae and plant-associated material. Offer small supplemental vegetable or sinking foods only if natural grazing is insufficient; remove leftovers. Observe whether it consumes soft plants or other snail egg masses.',
    suitableTankmates: 'Peaceful fish and invertebrates that do not prey on snails. Avoid mixing with valuable snail egg clutches.',
    incompatibleSpecies: 'Puffers and snail-eating loaches may prey on it. Avoid delicate snail breeding colonies if egg predation is observed.',
    commonProblems: 'Starvation in clean tanks with little biofilm; plant damage; predation on other snails’ egg masses; uncertainty in trade identification and maximum size.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable for a planned freshwater invertebrate aquarium, but its nocturnal habits and reported egg predation need to be considered.' },
    reproduction: {
      breedingConditions: 'Provide stable freshwater and submerged surfaces or vegetation for egg deposition.',
      eggsOrYoung: 'Eggs are laid underwater in gelatinous masses. Exact incubation and juvenile feeding schedules are unresolved.',
      parentalCare: 'No parental care.'
    },
    southAfricaStatus: '',
    researchStatus: 'Freshwater range and reproductive mode supported by the USFWS risk-screening summary. Aquarium care ranges remain provisional and need additional specialist corroboration.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'lymnaea-stagnalis',
  commonName: 'Great Pond Snail',
  scientificName: 'Lymnaea stagnalis',
  category: 'Snails and molluscs',
  subcategory: 'Freshwater snails',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Pond Snail', 'Great Pond Snail', 'Great Ramshorn?'],
  summary: 'A comparatively large temperate freshwater pulmonate snail that inhabits still or slow-moving vegetated waters and grazes algae and decaying plant matter.',
  caution: 'A cool-water species, not a routine warm tropical community snail. It can be opportunistic and may consume soft plant tissue or animal material.',
  sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7716593/',
  references: [
    'Tropical Fish & Aquariums — Snails: https://tropicalfishandaquariums.com/snails/',
    'PMC — The pond snail Lymnaea stagnalis: https://pmc.ncbi.nlm.nih.gov/articles/PMC7716593/',
    'PubMed — Lymnaea stagnalis as a freshwater model invertebrate: https://pubmed.ncbi.nlm.nih.gov/30877957/'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Lymnaea stagnalis, Great Pond Snail. The Tropical Fish & Aquariums page uses Pond Snail as the common name; keep Great Pond Snail as the more precise display name to reduce confusion with smaller pond-snail taxa.',
    'Habitat: shallow margins of still or slow-flowing freshwater with aquatic vegetation. It is widespread across temperate parts of Europe, Asia and North America.',
    'Adult size: Tropical Fish & Aquariums gives about 1.5–2.25 in (4–6 cm) shell length; this is a large snail compared with common hitchhiker pond snails.',
    'Water: the website lists 15–24°C and pH 7.0–8.5. Treat this as a cool-water guide, not a tropical range. GH/KH/TDS targets need further species-specific checking.',
    'Diet: algae and decaying plants are common foods; published review notes occasional carnivory, including predation on small animals. Do not describe it as exclusively herbivorous.',
    'Breeding: hermaphroditic; cross-fertilisation is common, and egg masses are laid underwater. Research literature describes rapid reproduction and maturity at around three months under laboratory conditions.',
    'Aquarium fit: a cool-water or temperate aquarium is a better match than a heated tropical tank. Do not recommend it as a routine tankmate for delicate plants or eggs.'
  ],
  profile: {
    identification: 'Large freshwater snail with a tall, pointed shell and a broad muscular foot.',
    origin: 'Widespread across temperate freshwater regions of Europe, Asia and North America.',
    habitat: 'Shallow pond margins, lakes and slow-flowing waters with abundant aquatic vegetation.',
    aquariumRequirements: 'A cool-water freshwater aquarium with stable conditions, open grazing surfaces and plant cover. It is not a good match for a warm tropical community tank.',
    substrate: 'Fine sand or smooth gravel with planted areas and surfaces for grazing.',
    filtration: 'Mature, stable filtration with adequate oxygenation; allow access to the surface because it is a pulmonate air-breather.',
    lighting: 'Normal daylight cycle; provide vegetation and shaded resting areas.',
    waterParameters: 'pH 7.0–8.5 from the aquarium comparison. GH, KH and TDS are not established here.',
    temperature: '15–24°C, as listed by Tropical Fish & Aquariums; prefer the cooler part of this range for long-term care.',
    feeding: 'Grazes algae and decaying plant matter, but can be opportunistic and may consume animal material. Supplement only as needed and remove leftovers.',
    suitableTankmates: 'Other cool-water species that do not prey on snails and do not require warmer tropical conditions.',
    incompatibleSpecies: 'Avoid puffers, snail-eating loaches and warm-water tropical fish with incompatible temperature needs. Monitor soft plants and eggs.',
    commonProblems: 'Heat stress in tropical aquaria; shell erosion in unsuitable water; rapid reproduction; occasional predation on small animals or eggs.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best suited to a cool-water invertebrate setup rather than a standard heated tropical community aquarium.' },
    reproduction: {
      breedingConditions: 'Stable cool freshwater with submerged surfaces and adequate food.',
      eggsOrYoung: 'Hermaphroditic adults lay gelatinous egg masses underwater. Maturity and reproduction can occur rapidly in favourable conditions.',
      parentalCare: 'No parental care.'
    },
    southAfricaStatus: '',
    researchStatus: 'Natural history and reproductive biology supported by scientific reviews. Aquarium temperature and pH ranges are from the website’s species comparison and need specialist husbandry corroboration.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'cipangopaludina-japonica',
  commonName: 'Japanese Trapdoor Snail',
  scientificName: 'Cipangopaludina japonica',
  category: 'Snails and molluscs',
  subcategory: 'Freshwater snails',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Japanese Mystery Snail', 'Japanese Black Snail', 'Oriental Mystery Snail'],
  summary: 'A large East Asian freshwater operculate snail that gives birth to live young and is sometimes kept in cool-water aquaria and ponds.',
  caution: 'Do not confuse it with Pomacea mystery/apple snails. It is a cool-water, livebearing viviparid and can grow substantially larger than common aquarium nerites.',
  sourceUrl: 'https://nas.er.usgs.gov/Queries/FactSheet.aspx?SpeciesID=1046',
  references: [
    'Tropical Fish & Aquariums — Snails: https://tropicalfishandaquariums.com/snails/',
    'USGS NAS — Cipangopaludina japonica: https://nas.er.usgs.gov/Queries/FactSheet.aspx?SpeciesID=1046'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Cipangopaludina japonica (von Martens, 1861). USGS lists Japanese mystery snail, Japanese black snail and Japanese trapdoor snail among its common names and records multiple historical combinations.',
    'Adult size: USGS reports shells reaching about 50 mm; some North American populations range 30–65 mm high. Tropical Fish & Aquariums gives 1.5–2.5 in (4–6.5 cm).',
    'Native range: Japan, Taiwan and Korea; introduced populations are recorded elsewhere. Do not confuse this species with the unrelated aquarium mystery snail Pomacea diffusa.',
    'Habitat: lakes and other freshwater systems, including mesotrophic and eutrophic habitats.',
    'Water: the website gives 18–25°C and pH 7.0–8.0. Treat it as a cool-water species; GH/KH/TDS targets need further species-specific verification.',
    'Reproduction: viviparous/livebearing; females release developed young rather than laying an exposed egg clutch. The website describes a small number of live young at a time.',
    'Aquarium fit: consider only a spacious, cool-water setup with stable mineral content and room for a 5–6 cm shell. Do not use tropical mystery-snail care values.'
  ],
  profile: {
    identification: 'Large freshwater snail with a rounded, many-whorled shell and a hard operculum that closes the shell opening.',
    origin: 'Japan, Taiwan and Korea.',
    habitat: 'Freshwater lakes and other still or slow-moving water bodies.',
    aquariumRequirements: 'A cool-water freshwater aquarium or pond with stable mineral content, open grazing surfaces and enough space for a large snail.',
    substrate: 'Sand or fine gravel with smooth stones and grazing surfaces.',
    filtration: 'Mature, stable filtration and good oxygenation. Avoid sudden changes in water chemistry.',
    lighting: 'Normal day-night cycle; provide shaded resting areas.',
    waterParameters: 'pH 7.0–8.0 from the aquarium comparison. GH, KH and TDS need further species-specific verification.',
    temperature: '18–25°C from the aquarium comparison.',
    feeding: 'Grazes algae, biofilm and detritus. Supplement with appropriate sinking foods or vegetables when natural grazing is insufficient; remove leftovers.',
    suitableTankmates: 'Cool-water fish and invertebrates that do not eat snails and share the same mineral-rich freshwater conditions.',
    incompatibleSpecies: 'Avoid puffers and snail-eating loaches. Do not combine with warm tropical species requiring substantially higher temperatures.',
    commonProblems: 'Heat stress in tropical aquaria; shell erosion in soft or acidic water; mistaken identity with Pomacea mystery snails; insufficient food in very clean tanks.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable for a cool-water aquarium or pond, but its size and temperature preference make it unsuitable for many tropical community tanks.' },
    reproduction: {
      breedingConditions: 'Stable cool freshwater with adequate food and mineral availability.',
      eggsOrYoung: 'Livebearing; females release developed young rather than depositing a visible egg clutch.',
      parentalCare: 'No parental care after release.'
    },
    southAfricaStatus: '',
    researchStatus: 'Taxonomy, native range and adult size supported by USGS. Aquarium water values are sourced from the group website and remain provisional pending a dedicated specialist care reference.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
}

,
{
  id: 'bumblebee-shrimp-trade-form',
  commonName: 'Bumblebee Shrimp',
  scientificName: 'Caridina cf. breviata (aquarium-trade identity provisional; some trade animals may be C. venusta or Paracaridina zijinica)',
  category: 'Crustaceans',
  subcategory: 'Freshwater shrimp',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Bumble Bee Shrimp', 'Bumblebee Dwarf Shrimp', ],
  summary: 'A small, banded freshwater dwarf shrimp sold under the Bumblebee name. The aquarium-trade identity is not consistently resolved to Caridina breviata, so this is retained as a provisional trade-form record.',
  caution: 'Do not assume every shrimp sold as Bumblebee is Caridina breviata. Specialist trade research reports that the label may cover C. venusta or Paracaridina zijinica as well. Do not merge with Bee/Crystal shrimp or assign a species-level identity without diagnostic evidence.',
  sourceUrl: 'https://www.theshrimpfarm.com/blog/index.php/dwarf-shrimp-scientific-names',
  references: [
    'Tropical Fish & Aquariums — Freshwater Shrimp: https://tropicalfishandaquariums.com/shrimp/',
    'The Shrimp Farm — Dwarf Shrimp Scientific Names: https://www.theshrimpfarm.com/blog/index.php/dwarf-shrimp-scientific-names',
    'ITIS — Caridina breviata: https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=1173904',
    'Flowgrow — Caridina cf. breviata Bumblebee: https://www.flowgrow.de/db/shrimp/caridina-cf-breviata-hummel',
    'Aqualog — Caridina sp. Bumble Bee: https://www.aqualog.de/en/lexikon/caridina-sp-bumble-bee-cf-breviata-2/'
  ],
  researchNotes: [
    'The Tropical Fish & Aquariums shrimp comparison lists Bumblebee Shrimp as Caridina breviata and gives 20–24°C and pH 6.2–7.2.',
    'ITIS recognises Caridina breviata Ng & Cai, 2000 as a valid species. This confirms the taxon exists, not that all aquarium-trade Bumblebee shrimp belong to it.',
    'Flowgrow uses the cautious identification Caridina cf. breviata and describes a cool-water freshwater shrimp from southern China; its values are hobby guidance and the page states that detailed husbandry information is limited.',
    'The Shrimp Farm reports that the Bumblebee trade name may be applied to C. venusta or Paracaridina zijinica and questions whether true C. breviata is commonly present in the hobby. This conflicts with the website’s confident assignment to C. breviata.',
    'Aqualog also labels the aquarium animal Caridina sp. Bumble Bee (= cf. breviata), supporting provisional rather than definitive identification.',
    'Keep as one trade-form research record until a specimen or reliable breeder provenance establishes the species. Do not create separate C. venusta or Paracaridina zijinica records solely from this common name.',
    'Provisional care: cool, clean freshwater; Flowgrow reports 14–25°C, pH 5–7, GH 0–8 dGH and KH 0–3 dKH. These values should not be treated as confirmed species-wide requirements because the trade identity is unresolved.',
    'Diet: graze biofilm and aufwuchs; supplement with small amounts of suitable shrimp foods, blanched vegetables and leaf litter. Avoid excess animal-protein feeding and overfeeding.',
    'Breeding: Flowgrow describes a specialised freshwater development with relatively developed juveniles, but this remains trade-form guidance rather than a verified protocol for all animals sold as Bumblebee Shrimp.'
  ],
  profile: {
    identification: 'Small, dark-and-light banded dwarf shrimp sold under the common name Bumblebee Shrimp. Trade specimens may not all represent the same species.',
    origin: 'Trade-form sources associate Caridina cf. breviata with southern China; exact origin depends on the identity of the individual stock.',
    habitat: 'If correctly identified as C. breviata, reported from cool, clean freshwater streams in southern China. Trade animals may represent other taxa.',
    aquariumRequirements: 'A mature, clean freshwater aquarium with stable cool-to-moderate temperatures, fine plants, moss, leaf litter and abundant biofilm. Treat species-level husbandry as provisional until stock identity is confirmed.',
    substrate: 'Fine sand or smooth gravel with moss, leaf litter and surfaces for biofilm.',
    filtration: 'Gentle but effective filtration with good oxygenation; protect shrimplets from intakes.',
    lighting: 'Moderate lighting with mosses and plants; maintain grazing surfaces.',
    waterParameters: 'Provisional trade-form guidance: pH 5.0–7.2, GH 0–8 dGH and KH 0–3 dKH. Do not treat these as confirmed for every Bumblebee-labelled shrimp.',
    temperature: 'Provisional trade-form guidance 14–25°C; Tropical Fish & Aquariums gives 20–24°C.',
    feeding: 'Biofilm and aufwuchs grazer. Supplement sparingly with quality shrimp foods, blanched vegetables and leaf litter. Remove leftovers and avoid excessive protein-rich foods.',
    suitableTankmates: 'Best with similarly small, peaceful freshwater invertebrates and very small non-predatory fish only after confirming stock identity and temperature needs.',
    incompatibleSpecies: 'Avoid fish or invertebrates that prey on shrimp, including larger cichlids, bettas, goldfish, crayfish and crabs. Do not mix with other Caridina trade forms if hybridisation or lineage confusion is a concern.',
    commonProblems: 'Trade-name misidentification; temperature mismatch; copper exposure; poor moulting in unstable water; predation and competition for biofilm.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable for a carefully planned freshwater shrimp aquarium, but exact identity must be confirmed before species-specific care or compatibility is published.' },
    reproduction: {
      breedingConditions: 'Trade sources describe freshwater reproduction, but the breeding identity and protocol are not consistent across Bumblebee-labelled stock.',
      eggsOrYoung: 'Some sources report relatively developed juveniles rather than a marine larval phase; confirm this for identified stock before publishing a definitive schedule.',
      parentalCare: 'No parental care beyond egg carrying by the female.'
    },
    southAfricaStatus: '',
    researchStatus: 'Added as a provisional trade-form record because the common name is used for more than one taxon. Exact identity, optimal parameters and breeding details remain unresolved.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
}

,
{
  id: 'parathelphusa-pantherina',
  commonName: 'Panther Crab',
  scientificName: 'Parathelphusa pantherina',
  category: 'Crustaceans',
  subcategory: 'Freshwater crabs',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  summary: 'A fully aquatic endemic freshwater crab from Lake Matano, Sulawesi. It is much larger and more predatory than the tiny Thai micro crab and is best treated as a specialist species-tank animal.',
  caution: 'The website’s aquarium size and tank recommendations are not independently validated. A field study reports carapace widths around 4 cm, so do not rely on the small dimensions quoted in some trade summaries.',
  sourceUrl: 'https://www.tropicalfishandaquariums.com/crabs-crayfish/',
  references: [
    'Tropical Fish & Aquariums — Crabs & Crayfish: https://tropicalfishandaquariums.com/crabs-crayfish/',
    'Sentosa et al. 2017 — Biological aspects of endemic crabs in Lake Matano: https://karya.brin.go.id/25604/1/2549-8029_24-2_2017-5.pdf',
    'Universitas Gadjah Mada — Identification of Parathelphusa sp. in Lake Matano using taxonomy and DNA barcoding: https://jurnal.ugm.ac.id/v3/jtbb/article/view/18022'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Parathelphusa pantherina, a freshwater crab in the family Gecarcinucidae. A 2025 Lake Matano study using morphology and DNA barcoding identified P. pantherina among the local forms and found another morphotype remained unresolved.',
    'Range and habitat: endemic to Lake Matano, South Sulawesi, Indonesia. It is a true freshwater crab and fully aquatic; it does not require a terrestrial paludarium.',
    'Size: a 2017 field study reported mean carapace width around 4 cm. This is a carapace measurement, not total leg span. The website’s 1.5–2 in estimate is not directly comparable.',
    'Aquarium water: Tropical Fish & Aquariums gives 24–29°C and pH 7.5–8.5. These are provisional aquarium values; no independent controlled husbandry study was located.',
    'Aquarium: fully aquatic, warm, hard-water species; provide stable filtration, rockwork, caves and a tight lid. Given its size and predatory potential, use a species-focused aquarium rather than assuming community safety.',
    'Diet: likely opportunistic omnivore/scavenger based on the family and aquarium group guidance. Species-specific diet trials were not located; offer varied sinking foods and remove leftovers.',
    'Compatibility: treat as predatory and potentially capable of catching small fish, shrimp and snails. Do not assume it is community-safe because the group page lists it as an aquarium crab.',
    'Breeding: sex-specific reproductive biology and captive breeding schedule were not established in the sources reviewed.',
    'This record is a research candidate, not a claim that a universal tank volume or complete captive care protocol is known.'
  ],
  profile: {
    identification: 'Large, patterned freshwater crab commonly called the Panther Crab. It should be identified separately from other Parathelphusa species.',
    origin: 'Lake Matano, South Sulawesi, Indonesia.',
    habitat: 'Freshwater lake habitat in the Lake Matano system; fully aquatic.',
    aquariumRequirements: 'A warm, stable, hard-water freshwater aquarium with secure rockwork, caves and a tight lid. Treat as a specialist species tank until compatibility is better documented.',
    substrate: 'Sand or smooth gravel with stable rocks and caves; ensure hardscape cannot collapse when the crab digs or climbs.',
    filtration: 'Efficient biological filtration and stable, clean water.',
    lighting: 'Normal aquarium lighting with shaded caves and retreats.',
    waterParameters: 'Provisional aquarium guide: pH 7.5–8.5. GH, KH and TDS are not independently established.',
    temperature: '24–29°C provisional aquarium range from Tropical Fish & Aquariums.',
    feeding: 'Treat as an opportunistic omnivore. Offer varied sinking foods and suitable vegetable and animal matter in controlled portions; remove leftovers and monitor actual intake.',
    suitableTankmates: 'A species-focused setup is safest. Any tankmate would need to be too large or robust to be captured and should share the same water conditions.',
    incompatibleSpecies: 'Avoid small fish, dwarf shrimp, snails and other slow or vulnerable invertebrates that may be caught and eaten.',
    commonProblems: 'Predation on tankmates; escape; unstable water; injury from unstable hardscape; uncertain species-specific feeding and breeding requirements.',
    communitySuitability: { verdict: 'No', reason: 'Predatory behaviour and limited species-specific compatibility evidence make a community aquarium an unsafe default recommendation.' },
    reproduction: {
      breedingConditions: 'Captive breeding requirements are not established. Avoid promising successful reproduction from general crab-care guidance.',
      eggsOrYoung: 'Species-specific clutch size, incubation and larval development in aquaria remain unresolved.',
      parentalCare: 'Not established from the sources reviewed.'
    },
    southAfricaStatus: '',
    researchStatus: 'Taxonomy, endemic freshwater habitat and field size evidence located. Aquarium water and care details remain provisional; species-specific feeding, breeding and tank-size data are incomplete.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'ptychognathus-pom-pom-trade',
  commonName: 'Pom Pom Crab',
  scientificName: 'Ptychognathus cf. barbatus (aquarium-trade identification provisional)',
  category: 'Crustaceans',
  subcategory: 'Brackish-water crabs',
  waterTypes: ['Brackish'],
  primaryWaterType: 'Brackish',
  aliases: ['Freshwater Pom Pom Crab', 'Pom-Pom Crab'],
  summary: 'A small, fully aquatic crab sold as the Pom Pom Crab. Aquarium-trade animals have historically been labelled Ptychognathus barbatus, but recent taxonomic work shows that this name has been applied to multiple similar species.',
  caution: 'Species identity and optimal long-term salinity are unresolved. The trade name “Freshwater Pom Pom Crab” does not establish that every population thrives permanently in freshwater; this record is conservatively assigned to Brackish Water pending specimen-level identification.',
  sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12238988/',
  references: [
    'Tropical Fish & Aquariums — Crabs & Crayfish: https://tropicalfishandaquariums.com/crabs-crayfish/',
    'ZooKeys 1243 (2025) — A new species of Ptychognathus previously identified as P. barbatus: https://pmc.ncbi.nlm.nih.gov/articles/PMC12238988/',
    'Aquatic Arts — Pom Pom Crab: https://aquaticarts.com/products/pom-pom-crab',
    'Aqua Imports — Freshwater Pom Pom Crab: https://www.aqua-imports.com/product/freshwater-pom-pom-crab/'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: aquarium-trade Pom Pom Crabs have traditionally been sold as Ptychognathus barbatus. A 2025 taxonomic paper found that some East and Southeast Asian specimens historically identified as P. barbatus represent a newly described species. Use Ptychognathus cf. barbatus for trade animals unless exact identity is confirmed.',
    'Habitat and water type: Ptychognathus species are associated with estuaries, coastal streams and freshwater-influenced brackish environments; freshwater occurrences are also reported. Some aquarium suppliers maintain trade animals fully submerged in freshwater, while another specialist source recommends low-end brackish water as the conservative long-term choice. Evidence conflicts.',
    'Water-category decision: assigned to Brackish Water only, as the conservative default based on genus-level estuarine ecology and the specialist recommendation. Do not duplicate the same trade form under Freshwater.',
    'Aquarium: fully aquatic; it does not require a land area. Provide a tight lid, submerged cover, rocks, wood and surfaces to forage on. It may climb and escape.',
    'Size: trade references commonly give about 1–2.5 cm across the shell, but exact maximum size depends on the actual species.',
    'Diet: omnivorous scavenger and particulate feeder; collects fine food particles with setae on its claws, grazes algae and detritus, and accepts small sinking foods.',
    'Compatibility: may prey on tiny shrimp, very small snails and small bottom-dwelling fish. Do not assume it is shrimp-safe in every setup.',
    'Breeding: aquarium reproduction is not established. Trade sources suggest a larval stage may require brackish conditions, but no repeatable captive breeding protocol was verified.',
    'Do not publish species-specific care or breeding claims under the definitive name P. barbatus until the aquarium-trade population has been taxonomically resolved.'
  ],
  profile: {
    identification: 'Small crab with conspicuous hair-like tufts on the claws, sold under the Pom Pom Crab trade name. Aquarium specimens may represent more than one Ptychognathus species.',
    origin: 'Aquarium trade stock is reported from Taiwan and other Indo-Pacific localities; exact origin depends on the supplier and population.',
    habitat: 'Ptychognathus species are associated with shallow coastal streams, estuaries and freshwater-influenced brackish habitats. Freshwater occurrence is also reported.',
    aquariumRequirements: 'Fully aquatic aquarium with a tight lid, rocks, wood and submerged surfaces for foraging. Assigned to a low-end brackish setup as a conservative default pending better population-level evidence; freshwater maintenance is reported by some aquarists but should not be assumed optimal for all stock.',
    substrate: 'Sand or smooth gravel with rocks, wood and crevices.',
    filtration: 'Stable, mature filtration and good oxygenation. Avoid strong exposed intakes and secure the lid.',
    lighting: 'Normal aquarium lighting with shaded retreats.',
    waterParameters: 'Exact salinity requirement is unresolved. Low-end brackish water is the conservative provisional category; pH and hardness should be matched to the verified population rather than copied from a generic trade label.',
    temperature: 'About 22–27°C is reported by the group website and trade references; confirm for identified stock.',
    feeding: 'Omnivorous particulate feeder and scavenger. Offer fine sinking foods, biofilm and algae; use small portions and remove uneaten food.',
    suitableTankmates: 'Robust, similarly sized brackish-compatible invertebrates and fish that will not prey on the crab or be captured by it. A species-focused setup is safest.',
    incompatibleSpecies: 'Avoid tiny shrimp, very small snails, small bottom-dwelling fish and aggressive predators.',
    commonProblems: 'Trade-name misidentification; uncertain salinity requirements; escape; predation on small tankmates; starvation where fine foods and biofilm are unavailable.',
    communitySuitability: { verdict: 'Conditional', reason: 'Fully aquatic but its identity, salinity preference and compatibility vary by trade population. Use a conservative setup and avoid vulnerable tankmates.' },
    reproduction: {
      breedingConditions: 'Captive breeding has not been established. Brackish larval development is suspected for some populations but remains unverified.',
      eggsOrYoung: 'Exact egg and larval development depend on the species represented by the trade stock; no reliable aquarium protocol is available.',
      parentalCare: 'No species-specific parental-care protocol was established.'
    },
    southAfricaStatus: '',
    researchStatus: 'Added as a provisional trade-form record. The 2025 taxonomic revision undermines unqualified use of P. barbatus, and freshwater versus low-brackish husbandry remains disputed.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
}

,
{
  id: 'symphysodon-discus',
  commonName: 'Heckel Discus',
  scientificName: 'Symphysodon discus',
  category: 'Fish',
  subcategory: 'Cichlids',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Red Discus', 'Heckel Discus'],
  summary: 'A distinct discus species associated with very soft, acidic Rio Negro and nearby Amazon blackwater habitats. It should not be merged with the common domestic discus record or treated as a colour strain.',
  caution: 'More demanding than many tank-bred discus. Wild habitat chemistry is exceptionally soft and acidic; ordinary domestic discus care ranges should not be copied over without adjustment.',
  sourceUrl: 'https://www.fishbase.se/Summary/Symphysodon-discus',
  references: [
    'Tropical Fish & Aquariums — Discus: https://tropicalfishandaquariums.com/discus/',
    'FishBase — Symphysodon discus: https://www.fishbase.se/Summary/Symphysodon-discus',
    'Practical Fishkeeping — Definitive guide to Discus: https://www.practicalfishkeeping.co.uk/features/articles/definitive-guide-to-discus-part-one/',
    'OATA — How to look after discus: https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-discus/',
    'Scientific review — Overview of the discus fish (Symphysodon spp.): https://www.scielo.br/j/bjb/a/rvq4kg735vVPFBQVGqxh88G/?lang=en'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Symphysodon discus Heckel, 1840, commonly called Heckel Discus or Red Discus. FishBase and current systematic reviews recognise it as distinct from S. aequifasciatus; do not merge it into the existing common Discus profile.',
    'The Tropical Fish & Aquariums discus guide distinguishes Heckel Discus from the domestic S. aequifasciatus colour strains and gives the Heckel form a warmer, more acidic range. This is consistent with specialist habitat literature.',
    'Range and habitat: Rio Negro and nearby lower Abacaxis and Trombetas drainages in the Brazilian Amazon. Specialist habitat reporting describes deep, dark, tea-coloured blackwater with very low conductivity and extremely low pH.',
    'Size: FishBase reports 12.3 cm standard length and a maximum around 20 cm total length from cited literature. The website gives 13–15 cm body length for its comparison row; keep measurement bases separate.',
    'Natural water: FishBase reports pH 4.2–6.2, hardness 0–1 dH and 26–30°C. Specialist field accounts describe typical Heckel blackwater at pH around 4.5 and very low conductivity. These are habitat observations and not a universal captive target.',
    'Aquarium water: the site recommends 29–31°C and pH 5.0–6.0; OATA gives broad genus-level captive guidance of 26–30°C and pH 6.0–7.5. These conflict because they refer to different scopes and populations. For wild Heckel fish, favour the specialist blackwater evidence; for captive-bred stock, establish provenance and acclimation history before setting targets.',
    'Aquarium: large, tall, mature aquarium with exceptional stability, clean water, gentle flow, wood, leaf litter and shaded open swimming space. Group housing is recommended; the site gives five or more, while specialist accounts describe large wild shoals.',
    'Diet: omnivore taking worms, crustaceans, insects and plant matter. In aquaria use quality discus pellets or granules with suitable frozen/live foods such as bloodworm, Artemia and mysis; offer multiple small meals and remove leftovers.',
    'Compatibility: calm, heat-tolerant fish only. Avoid fast feeders, fin nippers and aggressive cichlids. Do not assume tank-bred discus compatibility data apply to wild Heckel fish.',
    'Breeding: discus are biparental substrate spawners; parents fan and guard eggs and larvae, and free-swimming fry initially feed on skin mucus. Species-specific Heckel captive breeding protocols and fry schedules remain limited.',
    'The 2025 review of Symphysodon recognises three distinct species: S. aequifasciatus, S. discus and S. tarzoo. The AA catalogue should keep separate records for confirmed species and should not create separate entries for domestic colour strains.'
  ],
  profile: {
    identification: 'Round, laterally compressed discus with a strong dark vertical bar through the body and other vertical stress bars. It is a distinct species, not simply a colour strain of the common domestic discus.',
    origin: 'Brazilian Amazon basin, especially the Rio Negro and nearby lower Abacaxis and Trombetas drainages.',
    habitat: 'Deep, quiet blackwater habitats with dark tannin-stained water, very low conductivity, soft acidic chemistry and submerged roots and branches.',
    aquariumRequirements: 'A large, tall, mature aquarium with exceptionally stable warm, soft water, gentle flow, wood, leaf litter and shaded open swimming space. Keep in a group and match the setup to the stock’s wild or captive-bred origin.',
    substrate: 'Fine sand with stable driftwood and leaf litter; avoid sharp décor and leave open swimming areas.',
    filtration: 'High-capacity mature biological filtration with gentle, diffuse flow. Maintain very clean water and avoid abrupt changes.',
    lighting: 'Subdued lighting with shaded retreats and floating or overhead cover.',
    waterParameters: 'Wild habitat references: pH 4.2–6.2 and hardness 0–1 dH; specialist field accounts report even lower pH and conductivity in core Heckel habitat. Captive-bred tolerance may differ; do not substitute general domestic discus parameters for wild fish without provenance.',
    temperature: '26–30°C in FishBase natural-history data; specialist aquarium guidance for Heckel fish commonly extends to 29–31°C.',
    feeding: 'Omnivorous. Offer quality discus pellets or granules with varied frozen/live foods such as bloodworm, Artemia, mysis, worms and other suitable small invertebrates. Use several small meals and remove leftovers promptly.',
    suitableTankmates: 'Calm, heat-tolerant fish with matching soft-water needs, such as carefully selected cardinal tetras, rummy-nose tetras or Sterbai Corydoras only when the aquarium conditions and feeding access suit all species. A dedicated group is safest.',
    incompatibleSpecies: 'Avoid fast or aggressive feeders, fin-nippers, cooler-water fish and most territorial cichlids that can bully or outcompete discus.',
    commonProblems: 'Stress from abrupt chemistry changes, poor water quality, underfeeding, bullying and mismatch between wild blackwater needs and ordinary domestic discus conditions.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best for experienced keepers with a large, stable, soft-water aquarium and carefully chosen warm-water companions; a dedicated group is safer.' },
    reproduction: {
      breedingConditions: 'Provide a quiet, mature, very soft and acidic setup with a clean vertical spawning surface. Exact Heckel-specific captive parameters remain incompletely documented.',
      eggsOrYoung: 'Parents lay adhesive eggs on a surface, fan and guard them. Newly free-swimming fry initially graze on mucus produced on the parents’ skin.',
      parentalCare: 'Both parents guard eggs and larvae and provide skin mucus to newly free-swimming fry.'
    },
    southAfricaStatus: '',
    researchStatus: 'Distinct identity, native range, blackwater ecology and genus-level reproduction verified from FishBase, specialist discus literature and scientific review. Captive water targets and a repeatable Heckel-specific breeding schedule remain unresolved.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
}

,
{
  id: 'biotodoma-cupido',
  commonName: 'Cupid Cichlid',
  scientificName: 'Biotodoma cupido',
  category: 'Fish',
  subcategory: 'South American cichlids',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Green-streaked Eartheater'],
  summary: 'A peaceful, sand-sifting Amazonian eartheater that needs soft water, a mature aquarium and a large footprint for a group.',
  caution: 'Not a small-tank dwarf cichlid. Specialist guidance recommends a 150 × 45 cm base; it is sensitive to deteriorating water quality and should not enter an immature aquarium.',
  sourceUrl: 'https://www.seriouslyfish.com/species/biotodoma-cupido/',
  references: [
    'Tropical Fish & Aquariums — South American Cichlids: https://tropicalfishandaquariums.com/south-american-cichlids/',
    'Seriously Fish — Biotodoma cupido: https://www.seriouslyfish.com/species/biotodoma-cupido/'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Biotodoma cupido, Cupid Cichlid; formerly Geophagus cupido. Do not confuse with B. wavrini.',
    'Adult size: up to about 100 mm standard length in the specialist profile.',
    'Range and habitat: Amazon basin and neighbouring South American drainages, including records from the Guaporé and Rio Negro. Habitat is variable, with seasonal changes in depth, turbidity and flow; avoid assuming all populations occupy identical water.',
    'Aquarium footprint: specialist guidance recommends 150 × 45 cm or larger. This is a large-footprint eartheater, despite its relatively compact body.',
    'Water: 20–30°C, pH 5.0–7.0 and GH 1–5 dGH in the specialist profile. A studied stream had mean pH 6.1 and temperature 27.6°C. KH/TDS are not established.',
    'Aquarium: mature, very clean, soft-water aquarium with fine sand, open bottom area, roots and subdued lighting. Specialist advice recommends large weekly water changes; adapt the amount to the tank’s measured waste and stability rather than treating one percentage as universal.',
    'Social behaviour: peaceful outside breeding but group-oriented. Keep a group with adequate floor area; spawning pairs may defend a site.',
    'Diet: benthophagous/sand-sifting feeder taking small invertebrates and organic material. Provide fine sinking foods and suitably small frozen/live foods; ensure all fish feed and keep sand clean.',
    'Compatibility: calm, similarly sized fish sharing soft-water needs. Avoid aggressive or fast feeders that outcompete it.',
    'Breeding and fry schedule require further species-specific verification; do not infer parental gill-carrying from the etymology of the genus name.'
  ],
  profile: {
    identification: 'Small-to-medium eartheater cichlid with a dark flank blotch above the upper lateral line; locality-related colour and shape variation occurs.',
    origin: 'Amazon basin and adjacent South American drainages, including records from Brazil, Peru, Colombia, Guyana and Bolivia.',
    habitat: 'Variable river and floodplain habitats with seasonal changes in water depth, turbidity and flow; some populations inhabit clear, tannin-stained streams.',
    aquariumRequirements: 'A mature, spacious soft-water aquarium with a large sand-covered floor area, roots, subdued lighting and very clean water. Specialist guidance recommends a 150 × 45 cm base.',
    substrate: 'Fine, soft sand is essential for natural sifting behaviour.',
    filtration: 'High-capacity mature filtration and careful removal of fine suspended waste; maintain excellent water quality.',
    lighting: 'Subdued to moderate lighting with shaded areas.',
    waterParameters: 'pH 5.0–7.0 and GH 1–5 dGH from specialist guidance. KH and TDS are not established.',
    temperature: '20–30°C in the specialist profile; a studied habitat averaged about 27.6°C.',
    feeding: 'Sand-sifting omnivore/micropredator. Offer fine sinking pellets and varied small live or frozen invertebrates. Feed measured portions across the group and remove leftovers; avoid coarse foods too large to sift or swallow.',
    suitableTankmates: 'Peaceful, similarly sized soft-water fish that do not outcompete it for bottom foods.',
    incompatibleSpecies: 'Avoid aggressive territorial cichlids, large predators and fast feeders that monopolise food.',
    commonProblems: 'Stress and stunting in undersized aquaria; poor feeding where substrate is unsuitable; deterioration in water quality; damage or wear from coarse substrate.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful outside breeding but requires a large footprint, soft water and excellent maintenance; choose tankmates carefully.' },
    reproduction: {
      breedingConditions: 'Provide a mature, stable, soft-water aquarium with sand and potential spawning surfaces. Exact captive breeding protocol needs further confirmation.',
      eggsOrYoung: 'Egg and fry schedule not fully established in the sources reviewed.',
      parentalCare: 'Species-specific parental-care details remain unresolved; do not infer gill-carrying from the genus etymology.'
    },
    southAfricaStatus: '',
    researchStatus: 'Identity, adult size, footprint and water chemistry researched from specialist species sources. Exact group size, diet schedule and breeding details remain incomplete.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'trichromis-salvini',
  commonName: 'Salvini Cichlid',
  scientificName: 'Trichromis salvini',
  category: 'Fish',
  subcategory: 'Central American cichlids',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ["Salvin's Cichlid", 'Cichlasoma salvini'],
  summary: 'A colourful but territorial Central American cichlid that preys on smaller fish and becomes especially aggressive while breeding.',
  caution: 'Not a peaceful community cichlid. It will eat fish that fit in its mouth and needs carefully selected robust tankmates or a species-focused setup.',
  sourceUrl: 'https://www.seriouslyfish.com/species/trichromis-salvini/',
  references: [
    'Tropical Fish & Aquariums — Central American Cichlids: https://tropicalfishandaquariums.com/central-american-cichlids/',
    'Seriously Fish — Trichromis salvini: https://www.seriouslyfish.com/species/trichromis-salvini/'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Trichromis salvini; formerly Cichlasoma salvini. Common name Salvini or Salvin’s Cichlid.',
    'Adult size: specialist profile gives about 152 mm standard length; males may be larger than females.',
    'Range and habitat: eastern parts of southern Mexico, Guatemala and Belize; occurs in rivers and tributaries, including flowing sections.',
    'Water: 22–26°C, pH 6.5–8.0 and GH 8–15 dGH from specialist aquarium guidance. KH/TDS are not established.',
    'Footprint: specialist reference gives a 90 × 30 cm base as a minimum context for one fish/pair; more space is needed for multiple adults or mixed communities.',
    'Behaviour: territorial and aggressive, especially when breeding. It may prey on any fish it can swallow; do not use small community fish as tankmates.',
    'Diet: omnivorous in captivity but primarily carnivorous in nature, taking aquatic invertebrates and small fish. Use quality cichlid pellets with varied frozen/live foods and occasional vegetable matter.',
    'Breeding: pair formation can be difficult; specialist advice suggests growing a group of juveniles to allow a compatible pair to form. Both parents guard eggs and fry; reported clutch size and fry schedule vary.'
  ],
  profile: {
    identification: 'Medium-sized Central American cichlid with strong yellow, orange and dark patterning; males tend to show more vivid colours and pointed fin tips.',
    origin: 'Eastern southern Mexico, Guatemala and Belize.',
    habitat: 'Rivers and tributaries, including flowing central channels and quieter margins.',
    aquariumRequirements: 'A mature, well-filtered aquarium with sand, secure décor, hiding places and open swimming space. Use a species-focused setup or robust tankmates of similar size and temperament.',
    substrate: 'Sand or fine smooth gravel with secure rocks and wood.',
    filtration: 'Efficient biological filtration and strong water quality; maintain stable, oxygenated water.',
    lighting: 'Moderate lighting with caves and sight breaks.',
    waterParameters: 'pH 6.5–8.0; GH 8–15 dGH. KH and TDS are not established.',
    temperature: '22–26°C.',
    feeding: 'Omnivorous in captivity, with a carnivorous natural diet. Use a quality cichlid pellet as staple and rotate suitable frozen/live foods with occasional vegetable matter. Feed measured portions and remove leftovers.',
    suitableTankmates: 'Only robust, similarly sized Central American cichlids that can tolerate territorial behaviour; a single fish or compatible pair may be safer.',
    incompatibleSpecies: 'Avoid small fish, dwarf shrimp, peaceful community fish and slow or long-finned tankmates that may be eaten or bullied.',
    commonProblems: 'Severe aggression during pair formation and breeding; predation on smaller fish; injury from territorial conflict; water quality decline in a heavily stocked tank.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a carefully planned aggressive-cichlid community or species-focused aquarium; not for a peaceful community tank.' },
    reproduction: {
      breedingConditions: 'Allow a compatible pair to form in a spacious, structured aquarium. A group of juveniles may be grown on to allow pair selection.',
      eggsOrYoung: 'Eggs are laid on cleaned surfaces; both parents guard eggs and fry. Exact incubation and first-food timing need further confirmation.',
      parentalCare: 'Both parents guard the clutch and young.'
    },
    southAfricaStatus: '',
    researchStatus: 'Identity, size, water parameters, aggression and breeding behaviour researched from specialist aquarium sources. Exact fry schedule remains unresolved.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Researched profile — care guidance available'
},
{
  id: 'vieja-melanurus',
  commonName: 'Redhead Cichlid',
  scientificName: 'Vieja melanurus',
  category: 'Fish',
  subcategory: 'Central American cichlids',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Vieja synspila', 'Redhead Cichlid (older trade name)'],
  summary: 'A large Central American cichlid from the Usumacinta basin. It is commonly sold under the older name Vieja synspila and needs a very large aquarium.',
  caution: 'Do not use the older trade spelling as the accepted species name. Adult pairs need a very large footprint; this is not a medium community fish.',
  sourceUrl: 'https://www.seriouslyfish.com/species/vieja-melanurus/',
  references: [
    'Tropical Fish & Aquariums — Central American Cichlids: https://tropicalfishandaquariums.com/central-american-cichlids/',
    'Seriously Fish — Vieja melanurus: https://www.seriouslyfish.com/species/vieja-melanurus/'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Vieja melanurus (Günther, 1862). Older aquarium literature and trade labels frequently use Vieja synspila; retain that as a searchable alias, not a second entry.',
    'Adult size: up to about 350 mm standard length in the specialist profile.',
    'Range and habitat: endemic to the Usumacinta basin in Mexico, Guatemala and Belize; found in still or slow-moving lowland rivers and lakes.',
    'Water: 24–30°C, pH about 7.0 and GH 10–15 dGH from specialist guidance. Some wild occurrences in mildly brackish conditions are reported, but long-term tolerance is unknown; keep this aquarium profile Freshwater only.',
    'Aquarium footprint: specialist guidance cites about 120 × 60 × 60 cm (500 L) for a pair of adults. Secure hardscape because large fish can dislodge décor.',
    'Diet: omnivorous, with meaningful plant/algal material as well as suitable animal foods. Use a quality large-cichlid staple and varied vegetables and frozen foods; avoid overfeeding.',
    'Behaviour: large and moderately aggressive; territorial behaviour increases around breeding. Avoid small tankmates.',
    'Breeding: substrate-spawning cichlid with parental care; exact captive fry schedule requires further confirmation.'
  ],
  profile: {
    identification: 'Large, deep-bodied Central American cichlid with a red/orange head and colourful adult patterning. Commonly sold under the older name Vieja synspila.',
    origin: 'Usumacinta River basin, including Mexico, Guatemala and Belize.',
    habitat: 'Still or slow-moving lowland rivers and lakes with soft substrate and submerged structure.',
    aquariumRequirements: 'Very large, robustly filtered freshwater aquarium with secure rockwork and wood. A specialist reference gives approximately 500 L and a 120 × 60 cm base for an adult pair.',
    substrate: 'Sand or fine gravel; secure all hardscape against digging and movement.',
    filtration: 'High-capacity biological and mechanical filtration with good oxygenation.',
    lighting: 'Normal aquarium lighting; provide shaded retreats.',
    waterParameters: 'pH about 7.0 and GH 10–15 dGH. Mildly brackish occurrence is reported in nature, but long-term salinity tolerance is unknown; catalogue as Freshwater.',
    temperature: '24–30°C.',
    feeding: 'Omnivore. Use a quality large-cichlid pellet with vegetable/algal foods and suitable frozen or live animal foods. Offer measured portions, ensure subordinate fish feed and remove leftovers.',
    suitableTankmates: 'Only very large, robust fish with compatible water needs and temperament; a species-focused pair is often safer.',
    incompatibleSpecies: 'Avoid small fish, shrimp, snails and delicate or peaceful tankmates that may be eaten, injured or bullied.',
    commonProblems: 'Insufficient adult footprint; damaged décor from digging; aggression; poor water quality from heavy feeding and large body size.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can be kept with carefully chosen robust large fish, but a dedicated species aquarium is the safer default.' },
    reproduction: {
      breedingConditions: 'Provide a large stable aquarium with a cleaned spawning surface and room for the pair to defend a territory.',
      eggsOrYoung: 'Eggs are laid on a surface and guarded; exact incubation and fry feeding details need further species-specific confirmation.',
      parentalCare: 'Parental guarding is typical of the group; exact duration for this entry remains unresolved.'
    },
    southAfricaStatus: '',
    researchStatus: 'Accepted name, former trade name, adult size, habitat and water ranges researched. Exact adult social arrangement and fry schedule need further verification.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Researched profile — care guidance available'
},
{
  id: 'parachromis-managuensis',
  commonName: 'Jaguar Cichlid',
  scientificName: 'Parachromis managuensis',
  category: 'Fish',
  subcategory: 'Central American cichlids',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Jaguar Guapote', 'Managuense'],
  summary: 'A very large, predatory Central American cichlid that requires a huge, secure aquarium and should be treated as a specialist predator.',
  caution: 'Can reach around 55 cm total length in FishBase; small fish and invertebrates are prey. Do not use a generic 200 L figure as an adult stocking recommendation.',
  sourceUrl: 'https://www.seriouslyfish.com/species/parachromis-managuensis/',
  references: [
    'Tropical Fish & Aquariums — Central American Cichlids: https://tropicalfishandaquariums.com/central-american-cichlids/',
    'Seriously Fish — Parachromis managuensis: https://www.seriouslyfish.com/species/parachromis-managuensis/',
    'FishBase — Parachromis managuensis: https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=344&genusname=Parachromis&speciesname=managuensis'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Parachromis managuensis, Jaguar Cichlid or Jaguar Guapote.',
    'Adult size: FishBase reports up to 55 cm total length. Seriously Fish reports 610 mm standard length, a substantially larger figure and a different measurement basis; use 55 cm TL as the conservative verified reference while flagging the specialist discrepancy.',
    'Range and habitat: eastern Central America from Honduras through Nicaragua to Costa Rica; inhabits lakes, ponds and streams with variable turbidity and substrate.',
    'Water: 24–30°C, pH 6.0–8.0 and GH 6–18 dGH from specialist aquarium guidance. FishBase reports pH 7.0–8.7 and GH 10–15. Use overlap cautiously and avoid implying narrow limits.',
    'Aquarium: requires a very large, secure aquarium with strong filtration, robust hardscape and substantial swimming space. The 120 × 38 cm specialist base is not adequate for the largest adults; use a much larger custom system as the fish grows.',
    'Behaviour: highly territorial and predatory; smaller fish are food. A large individual or compatible pair may be maintained alone or with very large robust companions only after careful planning.',
    'Diet: primarily carnivorous in nature, taking fish and invertebrates. In aquaria use nutritionally complete large-predator pellets with varied appropriate frozen foods; avoid feeding live feeder fish as a staple.',
    'Breeding: substrate spawner with strong parental care. Large spawns can produce thousands of fry; plan for space and responsible fry management before breeding.'
  ],
  profile: {
    identification: 'Large, elongated Central American cichlid with a reticulated pattern of dark spots and blotches resembling a jaguar coat.',
    origin: 'Atlantic-slope Central America from Honduras through Nicaragua to Costa Rica.',
    habitat: 'Warm lakes, ponds and streams with varied substrates, from silty and murky waters to clearer flowing habitats.',
    aquariumRequirements: 'Very large, secure freshwater aquarium with substantial swimming room, heavy-duty filtration and robust hardscape. Increase tank size substantially as the fish approaches adult size; do not treat a 200 L listing as adequate for a 55 cm predator.',
    substrate: 'Sand or smooth gravel with stable, heavy décor.',
    filtration: 'Very high-capacity biological and mechanical filtration with strong oxygenation.',
    lighting: 'Normal aquarium lighting with secure retreats.',
    waterParameters: 'Specialist aquarium guidance: pH 6.0–8.0, GH 6–18 dGH. FishBase reports pH 7.0–8.7 and GH 10–15; the sources overlap broadly around neutral-to-alkaline water.',
    temperature: '24–30°C.',
    feeding: 'Carnivorous predator. Use complete large-cichlid/predator pellets and varied suitable frozen foods. Avoid relying on live feeder fish; offer measured portions and remove leftovers.',
    suitableTankmates: 'Only very large, robust fish that cannot be swallowed and can withstand territorial behaviour; a species-focused setup is safest.',
    incompatibleSpecies: 'Avoid small fish, shrimp, snails and all delicate or slow-moving tankmates that may be eaten.',
    commonProblems: 'Outgrowing undersized tanks; predation; severe territorial aggression; excessive waste and filtration demand; injury from unsecured décor.',
    communitySuitability: { verdict: 'No', reason: 'A large predator with high space and filtration demands; ordinary community stocking is unsafe.' },
    reproduction: {
      breedingConditions: 'A compatible pair requires a very large aquarium and a cleaned hard spawning surface. Do not encourage breeding without a plan for the large number of fry.',
      eggsOrYoung: 'Eggs are laid on a cleaned surface and guarded; fry are moved to pits after hatching. Large spawns may number in the thousands.',
      parentalCare: 'Both parents can guard eggs and young; care may continue for several weeks.'
    },
    southAfricaStatus: '',
    researchStatus: 'Species identity, range, predatory behaviour and water ranges researched. Maximum size sources conflict; adult tank footprint and reliable fry schedule need further review.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'neolamprologus-buescheri',
  commonName: 'Striped Lamprologus',
  scientificName: 'Neolamprologus buescheri',
  category: 'Fish',
  subcategory: 'Lake Tanganyika cichlids',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Buescheri Cichlid'],
  summary: 'A small but highly aggressive Lake Tanganyika rock-dwelling cichlid that needs alkaline water, extensive caves and a carefully structured group.',
  caution: 'Small size does not mean peaceful. Specialist guidance describes it as one of the most aggressive small cichlids; not suitable for beginners or a generic community tank.',
  sourceUrl: 'https://www.seriouslyfish.com/species/neolamprologus-buescheri/',
  references: [
    'Tropical Fish & Aquariums — Lake Tanganyika Cichlids: https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/',
    'Seriously Fish — Neolamprologus buescheri: https://www.seriouslyfish.com/species/neolamprologus-buescheri'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Neolamprologus buescheri, Striped Lamprologus; several geographic morphs occur, including Gombi, Kachese, Kamakonde and Zaire. Keep locality labels as variants, not separate species.',
    'Adult size: about 70 mm standard length.',
    'Range and habitat: endemic to the southern part of Lake Tanganyika; inhabits deep rocky areas with sandy substrate at approximately 15–40 m.',
    'Water: 24–28°C, pH 8.5–9.0 and GH 8–25 dGH from specialist guidance. Maintain stable alkaline water; KH/TDS not established.',
    'Aquarium footprint: specialist source gives 90 × 38 cm base (about 103 L) for one male with several females. This is a specific harem context, not a universal community minimum.',
    'Social behaviour: highly aggressive toward conspecifics; use one male with several females and provide numerous caves and hiding places for subordinate fish.',
    'Diet and compatibility: exact diet details are limited; use suitable small sinking cichlid foods and varied invertebrate foods. Avoid mixing with similarly shaped or more aggressive cave-dwelling Tanganyikans unless the tank is planned for it.'
  ],
  profile: {
    identification: 'Small striped rock-dwelling Tanganyika cichlid with several locality-associated colour forms.',
    origin: 'Southern Lake Tanganyika, East Africa.',
    habitat: 'Deep rocky shorelines with piles of rock over sand, typically around 15–40 m depth.',
    aquariumRequirements: 'Alkaline Lake Tanganyika aquarium with extensive rock piles, numerous caves and hiding places. Specialist guidance gives a 90 × 38 cm base for one male with several females.',
    substrate: 'Sand with stable piles of rocks and caves.',
    filtration: 'Mature, efficient filtration with stable, highly oxygenated alkaline water.',
    lighting: 'Moderate lighting with shaded caves.',
    waterParameters: 'pH 8.5–9.0; GH 8–25 dGH. KH and TDS are not established.',
    temperature: '24–28°C.',
    feeding: 'Offer small sinking cichlid pellets and varied suitable frozen/live invertebrate foods. Exact natural diet is not fully described; feed measured portions and ensure subordinate fish can access food.',
    suitableTankmates: 'Best in a species-focused harem. Any tankmates must be robust Tanganyika species with matching water needs and enough territory separation.',
    incompatibleSpecies: 'Avoid similar cave-dwelling species that intensify territorial conflict, small vulnerable fish and peaceful community fish.',
    commonProblems: 'Severe conspecific aggression; lack of caves; unstable alkaline water; subordinate fish being trapped or excluded from food.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for an experienced Lake Tanganyika setup with a carefully managed harem and extensive rockwork.' },
    reproduction: {
      breedingConditions: 'Provide caves and a stable alkaline environment; a male with several females is the specialist recommendation.',
      eggsOrYoung: 'Species-specific egg count, incubation and fry schedule need further confirmation.',
      parentalCare: 'Parental care details remain incomplete in the sources reviewed.'
    },
    southAfricaStatus: '',
    researchStatus: 'Identity, locality, size, water chemistry and harem footprint researched. Exact diet and fry schedule remain unresolved.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'eretmodus-cyanostictus',
  commonName: 'Striped Goby Cichlid',
  scientificName: 'Eretmodus cyanostictus',
  category: 'Fish',
  subcategory: 'Lake Tanganyika cichlids',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Blue-spotted Goby Cichlid'],
  summary: 'A specialised Lake Tanganyika rock-grazing cichlid adapted to surge zones, with reduced buoyancy and a diet based on algae-covered rock surfaces.',
  caution: 'Delicate in aquaria and not recommended for beginners. It needs very high water quality, strong oxygenation, alkaline water and a specialised plant/algae-rich diet.',
  sourceUrl: 'https://www.seriouslyfish.com/species/eretmodus-cyanostictus',
  references: [
    'Tropical Fish & Aquariums — Lake Tanganyika Cichlids: https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/',
    'Seriously Fish — Eretmodus cyanostictus: https://www.seriouslyfish.com/species/eretmodus-cyanostictus'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Eretmodus cyanostictus, Striped Goby Cichlid; a Lake Tanganyika goby cichlid.',
    'Adult size: about 80 mm standard length.',
    'Habitat: rocky shoreline surge zones and shallow rock surfaces in Lake Tanganyika.',
    'Water: 24–28°C, pH 8.0–9.0 and GH 10–25 dGH in specialist guidance. KH/TDS not established.',
    'Aquarium footprint: 90 × 30 cm base is given by specialist guidance. Provide extensive rockwork, open grazing surfaces, strong oxygenation and a soft sandy substrate.',
    'Feeding: scrapes algae and biofilm from rocks using specialised teeth. Avoid meaty foods as a staple; provide algae-rich grazing surfaces and suitable herbivore foods.',
    'Behaviour: territorial and adapted to surge zones; reduced swim bladder buoyancy keeps it close to rock surfaces. Do not treat it as a general community cichlid.',
    'Breeding and pair structure require further species-specific review; do not infer details from other goby cichlids.'
  ],
  profile: {
    identification: 'Goby-shaped Tanganyika cichlid with blue spotting and a specialised body adapted to remain close to rocky surfaces.',
    origin: 'Lake Tanganyika, East Africa.',
    habitat: 'Rocky shorelines in the surge zone, especially shallow surfaces with algae growth.',
    aquariumRequirements: 'Specialist Lake Tanganyika aquarium with extensive rockwork, strong oxygenation, high water quality and open grazing surfaces. Not recommended for beginners.',
    substrate: 'Soft sand is essential; specialist sources suggest it may aid digestion.',
    filtration: 'Very efficient biological filtration, strong oxygenation and stable alkaline water.',
    lighting: 'Strong lighting to encourage natural algal growth on rock surfaces.',
    waterParameters: 'pH 8.0–9.0 and GH 10–25 dGH. KH and TDS not established.',
    temperature: '24–28°C.',
    feeding: 'Specialised algae/biofilm grazer. Encourage natural growth on rock and offer suitable algae-rich herbivore foods. Avoid meaty foods as a staple and monitor body condition.',
    suitableTankmates: 'Only carefully selected Lake Tanganyika species with matching alkaline water and non-competing feeding habits; a species-focused setup may be safer.',
    incompatibleSpecies: 'Avoid predatory fish, aggressive tankmates and species that compete heavily for grazing surfaces or require different water conditions.',
    commonProblems: 'Poor water quality; inadequate algal/plant-based nutrition; stress from insufficient oxygen or unsuitable flow; failure to provide sand and rock grazing surfaces.',
    communitySuitability: { verdict: 'Conditional', reason: 'A specialised Tanganyika cichlid for experienced keepers; not suitable for a general community aquarium.' },
    reproduction: {
      breedingConditions: 'Exact captive breeding requirements need further species-specific confirmation.',
      eggsOrYoung: 'Egg and fry details remain unresolved in this research pass.',
      parentalCare: 'Not established in the sources reviewed.'
    },
    southAfricaStatus: '',
    researchStatus: 'Identity, habitat, size, water chemistry and specialised grazing diet researched. Social structure and breeding details require further verification.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'iodotropheus-sprengerae',
  commonName: 'Rusty Cichlid',
  scientificName: 'Iodotropheus sprengerae',
  category: 'Fish',
  subcategory: 'African cichlids',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Lavender Cichlid'],
  summary: 'A relatively small, less aggressive Lake Malawi mbuna that grazes rocky surfaces and is best kept in a harem with stable hard alkaline water.',
  caution: 'It is easily outcompeted by larger mbuna. Avoid mixing it with large or highly aggressive species that dominate food and shelter.',
  sourceUrl: 'https://www.seriouslyfish.com/species/iodotropheus-sprengerae',
  references: [
    'Tropical Fish & Aquariums — African Cichlids: https://tropicalfishandaquariums.com/african-cichlids/',
    'Seriously Fish — Iodotropheus sprengerae: https://www.seriouslyfish.com/species/iodotropheus-sprengerae',
    'Cichlid Room Companion — Iodotropheus sprengerae: https://cichlidae.com/species.php?id=49'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Iodotropheus sprengerae, Rusty Cichlid or Lavender Cichlid; distinct from Labidochromis vellicans, with which it may be confused.',
    'Adult size: about 100 mm standard length.',
    'Range and habitat: endemic to the southern part of Lake Malawi around Boadzulu, Chinyankwazi and Chinyamwezi islands; inhabits shallow rocky littoral zones.',
    'Water: 25–29°C, pH 7.5–8.8 and GH 10–25 dGH in specialist guidance. KH/TDS not established.',
    'Aquarium footprint: 90 × 30 cm base for one male and a small group of females; a longer tank is advisable with multiple males.',
    'Social behaviour: one of the smaller and less aggressive mbuna but can be outcompeted by larger species. Use a harem arrangement and provide rockwork and sight breaks.',
    'Diet: algae/periphyton grazer. Provide spirulina and vegetable-rich mbuna foods with limited animal-protein supplements; avoid a high-protein carnivore diet.',
    'Breeding: maternal mouthbrooder and readily bred in aquaria, but exact incubation and fry first-food schedule require further corroboration.'
  ],
  profile: {
    identification: 'Small Malawi mbuna with a rusty purple-brown colour; may be confused with certain Labidochromis vellicans populations.',
    origin: 'Southern Lake Malawi around Boadzulu, Chinyankwazi and Chinyamwezi islands.',
    habitat: 'Shallow rocky littoral zones with algae-covered surfaces.',
    aquariumRequirements: 'Hard, alkaline Lake Malawi aquarium with rockwork, caves and open grazing surfaces. Keep a harem; avoid large aggressive mbuna that outcompete it.',
    substrate: 'Sand or fine gravel with secure rock piles.',
    filtration: 'Efficient filtration and strong oxygenation; maintain stable alkaline water.',
    lighting: 'Moderate to strong lighting to support natural algal growth.',
    waterParameters: 'pH 7.5–8.8; GH 10–25 dGH. KH and TDS are not established.',
    temperature: '25–29°C.',
    feeding: 'Primarily graze algae/periphyton. Use spirulina- and vegetable-rich mbuna foods as the staple, with limited suitable animal protein. Feed controlled portions and avoid excessive rich foods.',
    suitableTankmates: 'Smaller, less aggressive Lake Malawi mbuna with similar feeding and water requirements; choose tankmates that will not outcompete it.',
    incompatibleSpecies: 'Avoid large aggressive mbuna, piscivores and fast dominant feeders that prevent it accessing food.',
    commonProblems: 'Being outcompeted; poor diet balance; aggression in unsuitable mbuna communities; unstable hard alkaline water.',
    communitySuitability: { verdict: 'Conditional', reason: 'One of the milder mbuna but best kept in a carefully planned Malawi community or species-focused harem.' },
    reproduction: {
      breedingConditions: 'Maintain a harem in stable hard alkaline water with rockwork and secure retreats.',
      eggsOrYoung: 'Maternal mouthbrooder. Exact incubation duration and fry release timing need further confirmation.',
      parentalCare: 'Female mouthbroods eggs and developing young.'
    },
    southAfricaStatus: '',
    researchStatus: 'Identity, size, locality, water chemistry, diet and maternal mouthbrooding researched from specialist references. Exact fry schedule remains unresolved.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
},
{
  id: 'chindongo-saulosi',
  commonName: 'Saulosi Cichlid',
  scientificName: 'Chindongo saulosi',
  category: 'Fish',
  subcategory: 'African cichlids',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Saulosi Mbuna', 'Pseudotropheus saulosi'],
  summary: 'A small, strongly dimorphic Lake Malawi mbuna that inhabits rocky reefs and grazes biofilm. It needs a group, rockwork and carefully managed male aggression.',
  caution: 'The species is assessed as Critically Endangered in the 2018 IUCN assessment; prioritise verified captive-bred stock. Male aggression and hybridisation risk require careful group planning.',
  sourceUrl: 'https://www.fishbase.se/summary/8341',
  references: [
    'Tropical Fish & Aquariums — African Cichlids: https://tropicalfishandaquariums.com/african-cichlids/',
    'FishBase — Chindongo saulosi: https://www.fishbase.se/summary/8341',
    'Cichlid Room Companion — Chindongo saulosi: https://cichlidae.com/species.php?id=419',
    'Swedish 3Rs Center — Aquarium furnishings guide, Saulosi cichlid: https://jordbruksverket.se/download/18.67d9d786191d9acf038a3de/1732279994721/Aquarium-furnishings-for-fish-housed-in-a-laboratory-environment-%20a-guide-from-%20the-Swedish-3Rs-Center-tga.pdf'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Chindongo saulosi (Konings, 1990); formerly Pseudotropheus saulosi. Common name Saulosi Cichlid.',
    'Adult size: FishBase reports maximum 8.6 cm total length.',
    'Range and habitat: endemic to Lake Malawi, especially Taiwanee Reef; occupies sediment-free rocky habitat with current and abundant biocover/periphyton.',
    'Water: FishBase reports 23–27°C, pH 7.4–8.4 and GH 7–30 dH. Aquarium references commonly give 24–28°C and pH 7.5–8.5. Keep hard alkaline water stable; KH/TDS need further species-specific verification.',
    'Aquarium: rock-heavy Malawi setup with caves, strong filtration and oxygenation, sandy substrate and grazing surfaces. Group management is essential.',
    'Social behaviour: males are territorial, while females are yellow and males develop blue/black bars. Keep one male with several females or a carefully planned mbuna group; avoid mixing with lookalike species where hybridisation may occur.',
    'Diet: grazer of biocover/periphyton, including algae, diatoms, fungi and small invertebrates. Use a vegetable/spirulina-rich mbuna staple; add small amounts of suitable invertebrate foods rather than feeding a rich carnivore diet.',
    'Conservation: IUCN assessment dated 22 May 2018 lists the species as Critically Endangered. This does not change its freshwater category or aquarium water needs; it supports preference for captive-bred fish.',
    'Breeding: maternal mouthbrooder. Exact clutch size and fry schedule remain unresolved in this pass.'
  ],
  profile: {
    identification: 'Small Malawi mbuna with pronounced sexual dimorphism: mature males are blue with dark vertical bars, while females remain bright yellow.',
    origin: 'Taiwanee Reef, Lake Malawi, East Africa.',
    habitat: 'Rocky reef with strong current and abundant biocover on sediment-free surfaces.',
    aquariumRequirements: 'Rock-heavy Lake Malawi aquarium with caves, sight breaks, grazing surfaces, strong filtration and good oxygenation. Maintain a carefully structured group with more females than males.',
    substrate: 'Sand or fine gravel with extensive stable rockwork.',
    filtration: 'Strong biological filtration and high oxygenation; maintain stable hard alkaline water.',
    lighting: 'Moderate to strong lighting to encourage natural biofilm and algae growth.',
    waterParameters: 'pH 7.4–8.4; GH 7–30 dGH from FishBase. Aquarium sources often use pH 7.5–8.5. KH and TDS are not established.',
    temperature: '23–27°C from FishBase; aquarium sources commonly give 24–28°C.',
    feeding: 'Biofilm/periphyton grazer. Feed a vegetable- and spirulina-rich mbuna staple, with occasional suitable invertebrate foods. Avoid excessive protein and ensure subordinate fish can graze and feed.',
    suitableTankmates: 'Compatible Lake Malawi mbuna of similar size and temperament, with adequate group size and space. Avoid lookalike species where hybridisation is a concern.',
    incompatibleSpecies: 'Avoid large predators, highly aggressive mbuna and soft-water community fish.',
    commonProblems: 'Male aggression; hybridisation with similar-looking mbuna; poor diet balance; loss of grazing access; unstable alkaline water.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a planned Malawi mbuna aquarium with carefully managed group composition and rockwork.' },
    reproduction: {
      breedingConditions: 'Maintain a harem or carefully planned group in stable hard alkaline water.',
      eggsOrYoung: 'Maternal mouthbrooder; exact incubation and fry release timing remain unresolved.',
      parentalCare: 'Female carries eggs and developing young in the mouth.'
    },
    southAfricaStatus: '',
    researchStatus: 'Identity, habitat, size, water ranges, diet and conservation assessment researched. Exact breeding schedule and optimal group ratio need further verification.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
},
  {
    id: 'macrobrachium-lanchesteri',
    commonName: 'Whisker Shrimp',
    scientificName: 'Macrobrachium lanchesteri (De Man, 1911)',
    category: 'Crustaceans',
    subcategory: 'Freshwater prawns and shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Asian Glass Shrimp', 'Riceland Prawn', 'Lanchester’s Glass Shrimp'],
    summary: 'A larger, long-armed freshwater prawn from Southeast Asia. It is an opportunistic omnivore and predator rather than a harmless algae-cleaning dwarf shrimp.',
    caution: 'Trade identification must be checked: transparent “ghost” or “glass” shrimp are frequently sold under mixed common names, and similar Macrobrachium species can be confused. Do not place with dwarf shrimp, tiny fish, fry, slow fish or small snails. A secure lid and hides are important. The species is freshwater; do not assign brackish water merely because some other Macrobrachium species have brackish larval requirements.',
    sourceUrl: 'https://tropicalfishandaquariums.com/shrimp/whisker-shrimp/',
    references: [
      'https://tropicalfishandaquariums.com/shrimp/',
      'https://www.theshrimpfarm.com/posts/whisker-shrimp-care/',
      'https://www.blackwaterbotanicalaquariums.co.uk/knowledge/lanchesters-glass-shrimp-macrobrachium-lanchesteri-habitat-and-care/',
      'https://www.jstor.org/stable/20103944'
    ],
    researchNotes: [
      'Tropical Fish & Aquariums lists Macrobrachium lanchesteri as Whisker Shrimp and distinguishes it from the Palaemonid ghost shrimp group. It reports a 22–28°C range, pH 6.5–7.8, a 10-gallon minimum and a semi-aggressive predator/scavenger lifestyle. These are secondary care-guide values, not yet an AA consensus.',
      'The Shrimp Farm identifies the species as native to Southeast Asia, especially Malaysia, Singapore, Thailand, Brunei and Laos, inhabiting shallow slow-flowing waters, rice paddies, ditches, ponds and reservoirs. It reports adults usually around 3.8 cm and occasionally up to 6.4 cm excluding claws.',
      'The Shrimp Farm reports pH 6.5–8, 24–29°C, GH 2–14 and TDS 100–300. The overlapping temperature range with Tropical Fish & Aquariums is 24–28°C; GH and TDS are not corroborated by the second source and remain provisional.',
      'The Shrimp Farm describes long chelipeds, nocturnal behaviour, jumping/climbing, opportunistic predation and aggression toward small fish and other shrimp. Use a secure lid, shelters and species-focused stocking; do not describe it as a safe community cleaner.',
      'Breeding: females carry eggs on the pleopods; tiny free-swimming zoea are difficult to rear and may be drawn into filters or eaten. The Shrimp Farm reports metamorphosis to juvenile shrimp at roughly three weeks under its described rearing conditions. Do not assume this is a simple self-sustaining colony.',
      'A 2024 taxonomic revision is reported by specialist literature to distinguish M. lanchesteri-like specimens from related species. A common name or transparent appearance alone is not enough to identify an individual trade shrimp; retain identification caution where provenance or diagnostic features are absent.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'red-claw-crab-parasesarma-bidens',
    commonName: 'Red Claw Crab',
    scientificName: 'Parasesarma bidens (De Haan, 1835)',
    category: 'Crustaceans',
    subcategory: 'Brackish-water crabs',
    waterTypes: ['Brackish'],
    aliases: ['Red-clawed Crab', 'Perisesarma bidens', 'Sesarma bidens', 'Thai Crab'],
    summary: 'A mangrove-associated semi-terrestrial crab that needs a humid land area and access to brackish water; it is not a fully aquatic freshwater community crab.',
    caution: 'Do not keep permanently submerged without a dry or humid land section. Provide a secure escape-proof lid, hiding places and a suitable shoreline. It is opportunistic and may catch small fish or other tank inhabitants; a species-focused paludarium is safer than a community aquarium. Older aquarium literature uses Perisesarma bidens; current taxonomic databases use Parasesarma bidens.',
    sourceUrl: 'https://tropicalfishandaquariums.com/crabs-crayfish/',
    references: [
      'https://tropicalfishandaquariums.com/crabs-crayfish/',
      'https://www.marinespecies.org/aphia.php?id=1061901&p=taxdetails',
      'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=2675868',
      'https://sufal.bforest.gov.bd/redlist/wp-content/uploads/2023/03/Volume-6-Crustaceans-Full-Book.pdf#page=153',
      'https://www.aquariumsource.com/red-claw-crab/'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums lists Red Claw Crab as Parasesarma bidens and classifies it as brackish and semi-terrestrial, requiring land to climb out. It gives 24–27°C and pH 7.5–8.5; these are preliminary secondary-care values, not an AA consensus.',
      'WoRMS and NCBI Taxonomy recognise Parasesarma bidens (De Haan, 1835) as the current name. Perisesarma bidens and Sesarma bidens are historical combinations/search aliases, not separate catalogue entries.',
      'The Bangladesh Red List crustacean account for the former combination Perisesarma bidens describes mangrove/coastal habitat, access to land, brackish conditions and opportunistic omnivory. It is not an entirely aquatic freshwater crab.',
      'Aquarium specialist sources warn that the crab needs land or an emergent platform, can climb and escape, and may prey on small fish. A tight lid, humid land section, hiding places and species-specific compatibility assessment are essential.',
      'Assign only to Brackish Water in AA. Do not duplicate it in Fresh Water merely because some individuals may survive short-term in freshwater; survival is not evidence of suitable long-term husbandry.',
      'Breeding and larval rearing in a home paludarium remain insufficiently established for a reliable step-by-step protocol. Do not invent an incubation period or fry schedule.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'hyphessobrycon-flammeus',
    commonName: 'Flame Tetra',
    scientificName: 'Hyphessobrycon flammeus Myers, 1924',
    category: 'Fish',
    subcategory: 'Tetras and other characins',
    waterTypes: ['Freshwater'],
    aliases: ['Von Rio Tetra', 'Von Rio Flame Tetra', 'Fire Tetra', 'Red Tetra', 'Rio Tetra', 'Orange Von Rio Tetra'],
    summary: 'A small, peaceful Brazilian characin with orange-red coloration. It is a schooling fish that needs stable, mature water and a planted aquarium with cover.',
    caution: 'Do not confuse it with other red or flame-coloured tetras. It is sensitive to accumulated organic pollution and should not be added to an immature aquarium. Group size and adult footprint matter more than the small body length.',
    sourceUrl: 'https://tropicalfishandaquariums.com/tetras/',
    references: [
      'https://tropicalfishandaquariums.com/tetras/',
      'https://www.seriouslyfish.com/species/hyphessobrycon-flammeus/',
      'https://www.aquariumdomain.com/SpeciesProfiles/FreshwaterCommunityFish/VonRioFlameTetra.shtml',
      'https://www.fishbase.org/summary/Hyphessobrycon_flammeus.html'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums includes Flame Tetra in its 26-species characin comparison and identifies it as Hyphessobrycon flammeus. It describes small schooling characins as needing a group, and gives family-level guidance of 22–29°C and pH 5.0–7.5; those family ranges are not a species-specific profile.',
      'Seriously Fish identifies the species as native to Rio de Janeiro and São Paulo states in Brazil. It reports up to 25 mm standard length, a minimum 60 × 30 cm aquarium base, 20–26°C, pH 5.5–7.5 and GH 1–12 dGH. AquariumDomain gives a broader temperature range while retaining pH 5.5–7.5. Treat 20–26°C and pH 5.5–7.5 as a provisional overlap pending more sources.',
      'Habitat: shallow, slowly flowing tributaries and marginal river zones with submerged vegetation, sandy substrate and clear to brownish water. Plants, floating cover, shaded areas and a mature filter are useful aquarium provisions.',
      'Diet: omnivorous, taking small invertebrates, crustaceans, filamentous algae and detritus in nature. In aquaria offer quality small prepared foods with regular small live or frozen foods such as Daphnia and insect larvae. Do not rely on dry food alone for best condition.',
      'Social behaviour: peaceful, group-living and best kept in a proper school. Seriously Fish recommends a mixed-sex group of 8–10 or more; do not reduce the social recommendation to a solitary or pair listing.',
      'Breeding: an egg-scattering free spawner with no parental care. A separate dim spawning tank with fine-leaved plants or a mesh barrier protects eggs. Seriously Fish recommends microscopic first foods such as Paramecium or suitably fine prepared food, followed by Artemia nauplii and microworm when fry are large enough.',
      'Seriously Fish reports that the species is commercially bred and that wild populations are uncommon or possibly absent from parts of its native range. Keep captive-bred availability distinct from the conservation status of wild populations.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'hyphessobrycon-erythrostigma',
    commonName: 'Bleeding Heart Tetra',
    scientificName: 'Hyphessobrycon erythrostigma (Fowler, 1943)',
    category: 'Fish',
    subcategory: 'Tetras and other characins',
    waterTypes: ['Freshwater'],
    aliases: ['Bleeding-heart Tetra', 'Tetra Perez'],
    summary: 'A larger, peaceful Amazonian tetra recognised by the red heart-shaped mark near the pectoral region. It prefers a planted, shaded aquarium and a group of its own species.',
    caution: 'Some specialist sources use the combination Megalamphodus erythrostigma while others retain Hyphessobrycon erythrostigma. Keep both names searchable if needed, but do not create separate fish entries. Published water ranges vary; use the overlapping range rather than the broadest reported extremes.',
    sourceUrl: 'https://tropicalfishandaquariums.com/tetras/',
    references: [
      'https://tropicalfishandaquariums.com/tetras/',
      'https://www.seriouslyfish.com/species/megalamphodus-erythrostigma/',
      'https://www.aquariumdomain.com/SpeciesProfiles/FreshwaterCommunityFish/BleedingHeartTetra.shtml',
      'https://aqua.org/explore/animals/bleeding-heart-tetra',
      'https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Bleeding-heart-Tetra.pdf'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums includes Bleeding Heart Tetra in its characin comparison, reporting 5–7 cm adult size, 22–27°C, pH 5.5–7.0 and a 30-gallon group aquarium. These are useful comparison values but should be checked against specialist species sources.',
      'The National Aquarium and AquariumDomain identify the fish as Hyphessobrycon erythrostigma, native to the western/upper Amazon basin, including Brazil and Peru. The National Aquarium reports a typical size of about 5–6.4 cm and a lifespan around 3–5 years.',
      'Seriously Fish uses Megalamphodus erythrostigma as the page heading but explains the ongoing generic reclassification and records Hyphessobrycon erythrostigma in its taxonomic discussion. Retain Hyphessobrycon erythrostigma as the current AA working name and make Megalamphodus searchable as an alternate combination, not a duplicate species.',
      'Water comparison: Seriously Fish reports 21–28°C, pH 4.0–7.5 and GH 1–12 dGH; AquariumDomain reports approximately 23–27°C and pH 5.5–7.0; Tropical Fish & Aquariums gives 22–27°C and pH 5.5–7.0. The practical overlap is approximately 23–27°C and pH 5.5–7.0. GH needs further corroboration.',
      'Habitat includes sluggish tributaries, side arms and forest lakes, often with submerged wood, roots and aquatic vegetation. Shaded planting, leaf litter and gentle flow are suitable environmental features; avoid treating extremely low wild dissolved oxygen readings as aquarium targets.',
      'Diet: opportunistic omnivore. Specialist sources describe aquatic insects and larvae, crustaceans and plant matter; Aquarium feeding should combine a suitable quality staple with small live or frozen invertebrate foods. Do not assume a purely carnivorous diet.',
      'Social and compatibility: a peaceful schooling fish that needs a proper group and a sufficiently long aquarium. Its larger adult size means tiny fish and shrimp fry may be vulnerable; assess tankmates by adult mouth size and temperament.',
      'Breeding: egg scatterer; females release eggs among plants and the eggs settle and adhere to surfaces. Adults do not provide parental care. National Aquarium reports eggs hatch within a few days and juveniles develop over about a month, but a complete home fry-feeding schedule still needs specialist verification.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'sewellia-lineolata',
    commonName: 'Reticulated Hillstream Loach',
    scientificName: 'Sewellia lineolata (Valenciennes, 1846)',
    category: 'Fish',
    subcategory: 'Hillstream loaches',
    waterTypes: ['Freshwater'],
    aliases: ['Tiger Hillstream Loach', 'Vietnamese Hillstream Loach', 'Gold Ring Butterfly Sucker', 'Balitora lineolata'],
    summary: 'A flattened, striped hillstream loach from fast-flowing Vietnamese headwaters. It requires cool, clean, highly oxygenated water, strong current and mature biofilm-covered surfaces.',
    caution: 'Not a standard warm community-tank loach. Do not add to a biologically immature aquarium or a warm, low-flow setup. Its high flow and oxygen requirements are central care needs, not optional extras.',
    sourceUrl: 'https://tropicalfishandaquariums.com/loaches/',
    references: [
      'https://tropicalfishandaquariums.com/loaches/',
      'https://www.seriouslyfish.com/species/sewellia-lineolata/',
      'https://fluvalaquatics.com/us/wp-content/uploads/2022/02/Species-Spotlight_HillStream-Loach_EN.pdf',
      'https://www.georgiaaquarium.org/animal/reticulated-hillstream-loach/'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums includes Sewellia lineolata as Hillstream Loach, with 20–24°C and pH 6.5–7.5. Seriously Fish records up to 65 mm standard length, a 75 × 30 cm base, 20–24°C, pH 6.0–7.5 and GH 1–10 dGH. Fluval gives 20–24°C, pH 6.5–7.5, GH 1–12 dH and recommends a larger 120 L tank for the flow system.',
      'The species is native to Vietnam, especially the Huong, Thu Bon, Tra Khuc, Ve and An Lao river drainages. It inhabits shallow, fast-flowing, oxygen-saturated headwaters with rock, gravel, sand and extensive biofilm.',
      'Provide very strong circulation: Seriously Fish recommends turnover around 15–20 times per hour, supported by powerheads or air stones as needed. Maintain excellent oxygenation and low organic waste. Do not interpret a standard canister filter turnover rating as sufficient without checking actual flow and oxygenation.',
      'A mature aquarium with algae-covered rocks and biofilm is essential. The fish grazes benthic algae and associated microorganisms; insect larvae may be taken opportunistically. Supplement with suitable algae-based prepared foods and soft vegetable-rich foods. Do not rely on a sterile clean tank or algae wafers alone.',
      'Keep a group; Seriously Fish suggests six or more. The species is not generally aggressive to dissimilar fish, but similar-shaped bottom dwellers may compete for grazing surfaces and territory. Tankmates must share the cooler, fast-flowing conditions.',
      'A tight-fitting lid is needed because the fish can climb glass. Ensure the aquascape has smooth rocks and no trapping gaps.',
      'Breeding is documented in aquaria and is relatively achievable for a loach. Mature rounded gravel provides egg refuges and microfauna for fry; sponge filtration reduces egg/fry intake. Seriously Fish describes spawning after a cool water change, sometimes following a short warm conditioning period. Exact fry-feeding details need separate validation.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'yaoshania-pachychilus',
    commonName: 'Panda Loach',
    scientificName: 'Yaoshania pachychilus (Chen, 1980)',
    category: 'Fish',
    subcategory: 'Hillstream loaches',
    waterTypes: ['Freshwater'],
    aliases: ['Panda Hillstream Loach'],
    summary: 'A small, flattened freshwater hillstream loach endemic to headwater streams on Dayaoshan Mountain in Guangxi, China. It clings and crawls over rocks rather than swimming constantly in open water.',
    caution: 'Despite its small size it is not a nano-tank fish. It needs cool, fast-flowing, oxygen-rich water and a mature biofilm supply. Avoid keeping it with warm-water community fish or bottom dwellers that compete for the same grazing surfaces.',
    sourceUrl: 'https://tropicalfishandaquariums.com/loaches/',
    references: [
      'https://tropicalfishandaquariums.com/loaches/',
      'https://www.seriouslyfish.com/species/yaoshania-pachychilus/',
      'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156&genusname=Yaoshania&speciesname=pachychilus'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums lists Yaoshania pachychilus as Panda Loach, about 5–6 cm, at 18–23°C and pH 6.5–7.5. Seriously Fish reports up to 60 mm standard length and a minimum base of 60 × 30 cm; it recommends very clean, oxygen-rich water and turnover above 15–20 times per hour. FishBase records freshwater demersal habitat and a maximum around 5.8 cm standard length.',
      'The species is restricted to the Meicun, Changtan and Dishui headwater streams on Dayaoshan Mountain, Guangxi, China. It occupies shallow, seasonal, fast-flowing riffles and tributaries with rock, sand, gravel and boulders.',
      'Its flattened body and horizontally oriented paired fins form a strong attachment surface. It clings to solid surfaces and moves by crawling or hopping; it is not an active open-water swimmer.',
      'Maintain a mature, highly oxygenated, fast-flowing aquarium with smooth water-worn rocks, algae/biofilm and stable water quality. Seriously Fish suggests turnover exceeding 15–20 times per hour; adjust equipment to achieve actual current and oxygen rather than relying on nominal pump ratings.',
      'Diet is based on biofilm and associated microorganisms. Provide established grazing surfaces and supplement with suitable algae-based foods. Avoid assuming that ordinary fish flakes or occasional algae wafers alone meet its nutritional needs.',
      'It is not aggressive but its specialised environment limits compatible tankmates. Seriously Fish recommends a group of at least four to observe natural behaviour; other inhabitants must tolerate cool, fast, oxygen-rich water and not outcompete it for feeding sites.',
      'Breeding information is limited. No reliable complete home spawning and fry-rearing schedule was confirmed in the consulted sources; leave exact egg and fry protocols unresolved.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'limia-melanogaster',
    commonName: 'Black-bellied Limia',
    scientificName: 'Limia melanogaster (Günther, 1866)',
    category: 'Fish',
    subcategory: 'Livebearers',
    waterTypes: ['Freshwater'],
    aliases: ['Blackbelly Limia', 'Poecilia melanogaster'],
    summary: 'A small, peaceful Jamaican livebearer suited to stable, hard, alkaline freshwater. It is uncommon in the aquarium trade.',
    caution: 'Do not confuse its older placement in Poecilia with a separate species. Some older literature uses Poecilia melanogaster; retain it as a searchable historical combination. This is a hard-water livebearer, not a soft-water community fish.',
    sourceUrl: 'https://tropicalfishandaquariums.com/livebearers/',
    references: [
      'https://tropicalfishandaquariums.com/livebearers/',
      'https://www.seriouslyfish.com/species/limia-melanogaster/',
      'https://www.fishbase.org/summary/10998',
      'https://www.britishlivebearerassociation.co.uk/site/2019/08/06/limia-melanogaster-gunther-1866/'
    ,
      'https://tropicalfishandaquariums.com/assets/pdf/livebearers--limia/livebearers--limia-care-sheet-letter.pdf'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums lists Black-bellied Limia as Limia melanogaster and reports 22–28°C and pH 7.5–8.5. Seriously Fish independently gives 22–28°C, pH 7.5–8.5 and GH 20–30 dGH, with an adult maximum of 40 mm standard length and a 60 × 30 cm aquarium base.',
      'The species is endemic to Jamaica and usually inhabits small streams. It was formerly placed in Poecilia, and older literature may still use Poecilia melanogaster; current aquarium and specialist sources use Limia melanogaster.',
      'Provide densely planted areas, floating cover and open swimming space. It is peaceful and can be combined with other small fish that tolerate hard, alkaline water.',
      'Diet is described as unfussy; use a varied omnivorous livebearer diet with suitable prepared foods and small animal/plant components.',
      'Males are smaller and develop a gonopodium. Breeding is straightforward livebearing; Seriously Fish reports broods of roughly 20–50 fry and gestation around 4–6 weeks. Provide dense cover for females; newborn fry can accept newly hatched Artemia or powdered prepared food.',
      'The species is uncommon in the hobby, so availability should not be implied by its inclusion in the guide.',
      'The individual Tropical Fish & Aquariums Limia care sheet is genus-level rather than specific to L. melanogaster. It reports 22–28°C, pH 7.0–8.2, GH 10–25 dGH, a group of six or more and a 20 US gallon starting size. Seriously Fish gives a 60 × 30 cm base for L. melanogaster and pH 7.5–8.5/GH 20–30 dGH. Keep the species-specific specialist figures as the primary guide; use the genus sheet as a broader comparison, not a replacement.',
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'pareutropius-debauwi',
    commonName: 'African Glass Catfish',
    scientificName: 'Pareutropius debauwi (Boulenger, 1900)',
    category: 'Fish',
    subcategory: 'African catfish',
    waterTypes: ['Freshwater'],
    aliases: ['Debauwi Catfish', 'African Glass Catfish'],
    summary: 'A transparent African schilbid catfish from central African river systems. Species identification in the aquarium trade requires care because the similar P. buffei is more commonly imported.',
    caution: 'Important trade-identification warning: Seriously Fish reports that fish sold as “Debauwi catfish” are often Pareutropius buffei, while true P. debauwi is seldom imported. Do not treat a shop label or common name as proof of species identity; verify the single lateral stripe and pointed caudal-fin lobes against reliable diagnostic material.',
    sourceUrl: 'https://tropicalfishandaquariums.com/catfish/',
    references: [
      'https://tropicalfishandaquariums.com/catfish/',
      'https://faunafri.africamuseum.be/cloffa/table/taxon2/view/?idtaxon%3Aint=12668',
      'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=024&genusname=Pareutropius&speciesname=debauwi',
      'https://www.seriouslyfish.com/species/pareutropius-buffei'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums lists African Glass Catfish as Pareutropius debauwi, but this identification is not safe to accept uncritically. Seriously Fish states that P. buffei is commonly sold under the name “Debauwi catfish” and that true P. debauwi is seldom imported.',
      'The African freshwater fish reference CLOFFA records P. debauwi across the Congo basin and several Lower Guinea river systems, including the Ogooué, Nyanga, Kouilou and Chiloango. FishBase records a maximum of about 12.6 cm standard length.',
      'The most important identification difference described by Seriously Fish is that P. buffei has three lateral body stripes and black spots on the caudal lobes, while P. debauwi has one lateral stripe, lacks those caudal spots and has pointed caudal lobes. Juveniles can be difficult to distinguish.',
      'Tropical Fish & Aquariums gives a 24–28°C range, pH 6.0–7.5, GH 5–15 dGH, a 30-gallon minimum and a group of 5–6. These are provisional aquarium values; species-specific specialist husbandry for true P. debauwi is sparse.',
      'CLOFFA describes a riverine, gregarious fish with a likely preference for insects. Do not copy detailed P. buffei breeding instructions onto P. debauwi without confirming the identity.',
      'Keep the record as a research candidate with a strong identity warning; if the available fish cannot be distinguished from P. buffei, it should not be promoted as a confirmed P. debauwi profile.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'bunocephalus-coracoideus',
    commonName: 'Banjo Catfish',
    scientificName: 'Bunocephalus coracoideus (Cope, 1874)',
    category: 'Fish',
    subcategory: 'Banjo catfish',
    waterTypes: ['Freshwater'],
    aliases: ['Guitarrita', 'Banjo Cat'],
    summary: 'A flattened, leaf-mimicking South American catfish that rests on the bottom by day and is most active after dark. It needs soft substrate, leaf litter and shaded hiding places.',
    caution: 'Do not judge it by daytime activity: it is naturally secretive and nocturnal. Published adult size and minimum footprint differ by source and measurement; plan for the larger reported adult size and provide a broad, soft bottom.',
    sourceUrl: 'https://tropicalfishandaquariums.com/catfish/',
    references: [
      'https://tropicalfishandaquariums.com/catfish/',
      'https://www.seriouslyfish.com/species/bunocephalus-coracoideus/',
      'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=604&genusname=Bunocephalus&speciesname=coracoideus',
      'https://fish.mongabay.com/species/Dysichthys_coracoideus.html'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums lists Bunocephalus coracoideus as Banjo Catfish. Seriously Fish reports up to 150 mm standard length and a 60 × 38 cm base, with 20–27°C, pH 5.8–7.8 and GH 2–20 dGH. FishBase reports a smaller maximum of about 11 cm standard length and a minimum aquarium length around 80 cm. Retain the size and footprint discrepancy rather than presenting one exact maximum.',
      'Native range includes Bolivia, Peru and Brazil in the Amazon basin. Habitat includes forest streams, lakes and ponds with abundant leaf litter, fallen branches and organic debris.',
      'Provide fine sand or soft substrate, leaf litter, bogwood, shaded areas and multiple hiding places. It is largely inactive during daylight and becomes more active after dark.',
      'It accepts sinking foods and readily takes live or frozen bloodworm and earthworms. Feed after lights out so it can access food without competition; do not assume it will compete successfully with fast daytime feeders.',
      'Compatibility sources differ slightly: Seriously Fish says it generally does not prey on smaller fish, while older aquarium references warn that small, slender fish may be consumed. Use caution with very small fish and fry rather than making an absolute community-safety claim.',
      'Breeding is uncommon but documented. Seriously Fish describes night spawning directly onto the substrate, with adults eating eggs; eggs can hatch in about three days and fry accept microworm or brine shrimp nauplii after yolk-sac absorption. This is specialist-source guidance, not a guaranteed home-breeding result.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'pimelodus-pictus',
    commonName: 'Pictus Catfish',
    scientificName: 'Pimelodus pictus (Steindachner, 1876)',
    category: 'Fish',
    subcategory: 'Pimelodid catfish',
    waterTypes: ['Freshwater'],
    aliases: ['Pictus Cat', 'Pictus Catfish'],
    summary: 'An active, spotted South American catfish from the Amazon and Orinoco basins. It is a predator of small fish and needs a large, well-filtered aquarium with open swimming space.',
    caution: 'Often sold as a peaceful bottom-dweller, but it will eat small fish such as neons and guppies. It is active and should not be housed in a small community aquarium. Use a large adult footprint and robust, suitably sized tankmates.',
    sourceUrl: 'https://tropicalfishandaquariums.com/catfish/',
    references: [
      'https://tropicalfishandaquariums.com/catfish/',
      'https://www.seriouslyfish.com/species/pimelodus-pictus/',
      'https://www.fishkeeper.co.uk/fish/freshwater/catfish/pictus-catfish-',
      'https://www.aquariumfishparadise.com.au/pictus-catfish-pimelodus-pictus/'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums lists Pictus Catfish as Pimelodus pictus, around 10–13 cm, with a 55-gallon minimum and 24–27°C. Seriously Fish reports up to 120 mm standard length, a minimum 120 × 45 cm base, 22–25°C, pH 5.8–6.8 and GH 1–15 dGH. Fishkeeper gives 22–26°C and pH 6.0–7.5. The temperature overlap is approximately 22–25°C; pH varies between sources.',
      'Native to the Amazon and Orinoco basins in Colombia, Venezuela, Peru and Brazil. It inhabits shallow flowing water over sandy or muddy substrates in main channels and tributaries.',
      'It is an active, shoaling predator. Seriously Fish recommends a group of six or more for more natural behaviour and warns that small fish such as neons and guppies may be eaten. Use robust tankmates too large to swallow and leave generous swimming space.',
      'Provide fine sand, dimmer lighting, a few secure hides, strong efficient filtration and regular partial water changes. Deteriorating water quality can damage the barbels.',
      'Diet: opportunistic predator of aquatic invertebrates. It accepts live/frozen bloodworm, Tubifex, small earthworms and sinking prepared foods. Seriously Fish notes adults may only need feeding every few days; portion control is important because it can gorge itself.',
      'Breeding in the aquarium is not thought to have been achieved reliably. Do not publish a captive breeding protocol or fry schedule.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'physoschistura-mango',
    commonName: 'Rosy Loach',
    scientificName: 'Physoschistura mango Conway & Kottelat, 2023',
    category: 'Fish',
    subcategory: 'Loaches',
    waterTypes: ['Freshwater'],
    aliases: ["Petruichthys sp. 'rosy'", "Yunnanilus sp. 'rosy'", "Yunnanilus sp. 'orange'", 'Burmese Pink Loach', 'Tuberoschistura arakensis'],
    summary: 'A tiny, peaceful, highly social loach from the Hopong area of Shan State, Myanmar. It was described scientifically in 2023 after years in the aquarium trade as Petruichthys sp. “rosy”.',
    caution: 'The Browse by Fish page still uses the older undescribed trade label Petruichthys sp. “rosy”. This is now a formally described species, Physoschistura mango. Keep the old trade names searchable, but do not create separate entries for them or use the former genus as the accepted scientific name.',
    sourceUrl: 'https://tropicalfishandaquariums.com/loaches/',
    references: [
      'https://tropicalfishandaquariums.com/loaches/',
      'https://www.seriouslyfish.com/species/physoschistura-mango/',
      'https://www.aquariumglaser.de/en/fisharchive/physoschistura-mango-yunnanilus-sp-rosy-2/',
      'https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/10/2023/11/RBZ-2023-0051.pdf',
      'https://www.wwf.de/fileadmin/fm-wwf/Publikationen-PDF/Asien/WWF-New-Species-Report-Greater-Mekong-2023.pdf#page=30',
      'https://mcmerwe.co.za/shop/rosy-loach-petruichthys-sp-rosy/'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Taxonomy: the rosy loach was described as Physoschistura mango by Conway and Kottelat in 2023. Before its description it circulated in the trade as Petruichthys sp. “rosy”, Yunnanilus sp. and related provisional labels. The Tropical Fish & Aquariums page retains the older name; use Physoschistura mango as the AA scientific name and keep historical trade labels as aliases.',
      'Native range: waters around Hopong in Shan State, eastern Myanmar, in the Salween drainage. It is endemic to this area and has been collected alongside Danio margaritatus.',
      'Seriously Fish reports a maximum of 30 mm standard length, a 60 × 30 cm aquarium base, 20–26°C, pH 6.5–8.0 and GH 5–15 dGH. Tropical Fish & Aquariums gives 20–25°C and pH 6.5–7.5. The practical overlapping range is approximately 20–25°C and pH 6.5–7.5; retain the broader specialist values as context.',
      'It is highly gregarious and should be kept in a group of at least 8–10, preferably more. It is unusually active in open water for a loach and often hovers or schools in midwater rather than remaining on the substrate.',
      'A mature, planted aquarium with fine cover and open swimming space is suitable. It is peaceful but small and may be intimidated or outcompeted by larger or more boisterous fish. Choose similarly small peaceful companions.',
      'Diet: small omnivorous micropredator. Offer appropriately sized prepared foods plus small live/frozen invertebrates such as Daphnia, Moina and Artemia nauplii. Feed small portions that fit its mouth and ensure larger tankmates do not monopolise food.',
      'Breeding: egg-scattering spawner with no parental care. Seriously Fish reports that adults may spawn frequently in mature planted aquaria, with small numbers of fry sometimes appearing without intervention. A complete reliable fry schedule and first-food protocol still need species-specific verification.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'anabas-testudineus',
    commonName: 'Climbing Perch',
    scientificName: 'Anabas testudineus (Bloch, 1792)',
    category: 'Fish',
    subcategory: 'Climbing perches',
    waterTypes: ['Freshwater'],
    aliases: ['Climbing Gourami', 'Asian Climbing Perch'],
    summary: 'A robust, air-breathing Asian freshwater fish that grows much larger than most gouramis. It is predatory, highly adaptable and needs a large, securely covered aquarium.',
    caution: 'This is not a true gourami; Tropical Fish & Aquariums includes it as a close labyrinth-fish relative. It is primarily freshwater but occurs in brackish coastal habitats, so keep it under Fresh Water with a brackish-compatible note rather than duplicating it in two categories. It jumps, can move across damp land and may eat smaller tankmates.',
    sourceUrl: 'https://tropicalfishandaquariums.com/gouramis/',
    references: [
      'https://tropicalfishandaquariums.com/gouramis/',
      'https://www.seriouslyfish.com/species/anabas-testudineus/',
      'https://nas.er.usgs.gov/Queries/FactSheet.aspx?SpeciesID=306',
      'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Anabas&print=1&speciesname=testudineus'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums lists Climbing Perch among close relatives of gouramis, not as a true member of Osphronemidae. The correct family is Anabantidae. Use Climbing Perch as the primary catalogue name and do not merge it with any Trichogaster or Trichopodus gourami.',
      'Seriously Fish reports up to 200 mm standard length and a minimum base of 100 × 45 cm even for one specimen. FishBase and USGS give up to about 25 cm total length. Plan for the larger adult size and a large, escape-proof tank.',
      'Water range in Seriously Fish: 15–30°C, pH 5.5–8.0 and GH 2–25 dGH. FishBase/USGS classify it as freshwater and brackish; it is primarily a lowland freshwater fish but also occurs in brackish coastal habitats. For AA, assign only to Fresh Water and note “brackish-water compatible”.',
      'Native range extends across tropical South and Southeast Asia, including India, Sri Lanka, Bangladesh, Myanmar, Thailand, southern China, Malaysia and Indonesia. Habitat includes ponds, swamps, canals, rice paddies, pools, streams and some estuaries.',
      'It is an obligate atmospheric air-breather and a capable jumper. Use a tight-fitting lid with a humid air space above the water; Seriously Fish suggests a gap of roughly 10–15 cm. Avoid strong turbulent flow and provide cover, floating vegetation and a soft substrate.',
      'Diet is opportunistic and predatory: fish, invertebrates, molluscs and some plant material are reported. Offer larger meaty live/frozen foods and suitable sinking pellets; do not assume flakes alone are adequate.',
      'Unsuitable for a general small-fish community. Smaller fish may be eaten; use robust tankmates of appropriate size and assess conspecific aggression cautiously because reports conflict.',
      'Breeding: eggs are released into open water at the onset of rainy conditions, are non-adhesive and float near the surface. Seriously Fish reports high fecundity and surface-floating eggs, but a reliable home fry-feeding and grow-out protocol was not confirmed.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },

,
{
  id: 'cambarellus-patzcuarensis',
  commonName: 'Mexican Dwarf Crayfish',
  scientificName: 'Cambarellus patzcuarensis',
  category: 'Crustaceans',
  subcategory: 'Freshwater crayfish',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['CPO Crayfish', 'Mexican Orange Dwarf Crayfish', 'Orange Dwarf Crayfish', 'Lake Pátzcuaro Dwarf Crayfish'],
  summary: 'A small, fully aquatic Mexican dwarf crayfish, commonly sold in a selectively bred orange form. It is one of the smaller crayfish used in freshwater aquaria, but can still catch shrimplets and vulnerable bottom-dwelling tankmates.',
  caution: 'Not completely harmless in a community tank. It may catch shrimplets, small snails and vulnerable bottom fish, especially during feeding or moulting. Provide multiple hides and avoid pairing with large predatory fish.',
  sourceUrl: 'https://tropicalfishandaquariums.com/crabs-crayfish/',
  references: [
    'Tropical Fish & Aquariums — Crabs & Crayfish: https://tropicalfishandaquariums.com/crabs-crayfish/',
    'US Fish & Wildlife Service — Ecological Risk Screening Summary: https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Mexican-Dwarf-Crayfish.pdf',
    'Tropical Aquariums South Africa — CPO care sheet: https://www.tropicalaquarium.co.za/threads/caresheet-cpo-crayfish-cambarellus-patzcuarensis.31234/',
    'Aquatic Pets SA — Mexican Dwarf Crayfish: https://aquaticpetssa.com/products/mexican-dwarf-crayfish-cambarellus-patzcuarensis',
    'Karadal & Türkmen 2017 — Growth performance and substrate preference: https://dergipark.org.tr/en/pub/limnofish/article/323764'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Cambarellus patzcuarensis Villalobos, 1943, Mexican Dwarf Crayfish. The orange aquarium form is selectively bred; the wild type is usually brown. Colour morphs remain one species record.',
    'Range: native to Lake Pátzcuaro and nearby springs in Michoacán, Mexico. USFWS describes the species as freshwater and confirms aquarium trade use.',
    'Adult size: Tropical Fish & Aquariums gives 3–5 cm; other aquarium sources report around 4–6 cm. These are total body-length estimates, not carapace width.',
    'Water: Tropical Fish & Aquariums gives 18–24°C and pH 7.0–8.0. Tropical Aquariums SA gives 18–25.5°C and pH 6.5–8.0; Aquatic Pets SA gives 20–26°C and pH 6.5–7.5. A cautious shared starting range is 20–24°C and pH 7.0–8.0; GH/KH/TDS need further verification.',
    'Aquarium: fully aquatic; no land area required. Provide a mature freshwater aquarium with caves, plants, wood and a tight lid. TFA gives 10 US gallons, while local trade guidance gives 20–30 L for one animal and more for groups. Do not treat a small-volume retailer recommendation as a group minimum.',
    'Substrate: a 2017 experimental study found juvenile growth and substrate preference differed among treatments, with basalt performing well. Provide stable, smooth substrate and multiple hides; do not infer that basalt is mandatory.',
    'Diet: omnivorous scavenger. Offer sinking pellets, algae wafers, blanched vegetables, leaf litter and small animal-protein foods. Remove leftovers and ensure the crayfish can reach food without competing with fish.',
    'Compatibility: TFA describes it as the only crayfish in its comparison that may work in a community aquarium, but the same guide warns that shrimplets, snail eggs, Corydoras and slow bottom fish are at risk. Treat community compatibility as conditional, not guaranteed.',
    'Breeding: females carry eggs beneath the abdomen; USFWS summarises reported capacity up to about 60 eggs. Young develop directly and remain close to the female after hatching; exact incubation and fry feeding schedule need further confirmation.',
    'TFA comparison values are a useful cross-check but its 10-gallon recommendation is an editorial starting estimate. The species should not be described as completely shrimp-safe or universally peaceful.'
  ],
  profile: {
    identification: 'Small dwarf crayfish with a compact body and relatively short claws. The orange CPO form is selectively bred; wild-type animals are brown.',
    origin: 'Lake Pátzcuaro and nearby springs in Michoacán, Mexico.',
    habitat: 'Freshwater lake and spring habitats; fully aquatic.',
    aquariumRequirements: 'Mature freshwater aquarium with caves, plants, wood, stable water and a tight lid. A 30 L starting volume is commonly suggested for one animal; groups need more floor area and multiple hides.',
    substrate: 'Smooth sand or fine gravel with stable rocks and caves. Experimental work found substrate can affect juvenile growth and preference; basalt performed well but is not a mandatory substrate.',
    filtration: 'Mature biological filtration with gentle to moderate flow and good oxygenation. Protect small animals from exposed intakes.',
    lighting: 'Moderate lighting with shaded retreats and dense plant cover.',
    waterParameters: 'Practical starting range pH 7.0–8.0. GH, KH and TDS targets are not established.',
    temperature: '20–24°C cautious shared starting range; published aquarium guidance spans about 18–26°C.',
    feeding: 'Omnivorous scavenger. Offer sinking pellets, algae wafers, blanched vegetables, leaf litter and small animal-protein foods. Feed in a sheltered area, remove uneaten food and monitor body condition.',
    suitableTankmates: 'Only carefully selected peaceful fish that swim in the middle or upper water and are too large or quick to be caught. Adult nerite snails may be safer than small soft-shelled snails; a species-focused tank is safest.',
    incompatibleSpecies: 'Avoid large predatory fish, aggressive cichlids, puffers, crayfish and slow or bottom-dwelling fish that rest near the substrate. Shrimplets and snail eggs are vulnerable.',
    commonProblems: 'Failed moults from poor mineral balance or unstable water; predation on small tankmates; escape through lid gaps; injury during conspecific conflict; starvation where food is monopolised.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can work with selected midwater fish, but is not reliably shrimp-safe and may catch small bottom-dwelling tankmates.' },
    reproduction: {
      breedingConditions: 'Provide stable freshwater, multiple hides and adequate food. Keep young safe from fish and adult crayfish.',
      eggsOrYoung: 'Females carry eggs beneath the abdomen. Reports indicate clutches can reach around 60 eggs; young hatch as miniature crayfish and remain close to the female initially.',
      parentalCare: 'Female carries eggs and newly hatched young beneath the abdomen; extended parental care is limited.'
    },
    southAfricaStatus: '',
    researchStatus: 'Identity, native range, adult size, aquarium trade use, temperature/pH overlap and substrate research located. GH/KH/TDS, precise adult group footprint and reliable fry schedule need further verification.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Research candidate — not verified for stocking advice'
}

,
{
  id: 'poecilia-wingei',
  commonName: "Endler's Livebearer",
  scientificName: 'Poecilia wingei',
  category: 'Fish',
  subcategory: 'Livebearers',
  waterTypes: ['Freshwater'],
  primaryWaterType: 'Freshwater',
  aliases: ['Endler Guppy', 'Endler Livebearer', 'Endler’s Guppy'],
  summary: 'A tiny, active Venezuelan livebearer distinct from the common guppy. It is best maintained in a planted species-focused group with moderately hard, alkaline freshwater.',
  caution: 'Do not mix with guppies (Poecilia reticulata) if maintaining pure species lines: the two hybridise and produce fertile offspring. Small size does not make it suitable for a cramped aquarium.',
  sourceUrl: 'https://www.seriouslyfish.com/species/poecilia-wingei',
  references: [
    'Tropical Fish & Aquariums — Livebearers: https://tropicalfishandaquariums.com/livebearers/',
    'Seriously Fish — Poecilia wingei: https://www.seriouslyfish.com/species/poecilia-wingei',
    'FishBase — Poecilia wingei: https://www.fishbase.se/summary/Poecilia-wingei',
    'Fluval — Endler’s Guppy species spotlight: https://fluvalaquatics.com/us/wp-content/uploads/2026/12/Species-Spotlight_Endler-Guppy_EN.pdf',
    'Fishkeeper — Endler’s Guppy: https://www.fishkeeper.co.uk/fish/freshwater/livebearers/endlers-guppy',
    'INJAF — Beginners Guide to Livebearers: https://injaf.org/aquarium-fish/beginners-guide-to-livebearers/'
  ], 'https://tropicalfishandaquariums.com/shrimp/'],
  researchNotes: [
    'Identity: Poecilia wingei Poeser, Kempkes & Isbrücker, 2005, Endler’s Livebearer. It is a valid species distinct from the common guppy P. reticulata, despite close relationship and hybridisation.',
    'Adult size: Seriously Fish gives a maximum of 25 mm standard length; Fishkeeper reports about 2.5 cm; Fluval gives up to 4 cm, likely a total-length or trade measurement. Keep standard and total length separate.',
    'Range and habitat: endemic to the Campoma and Buena Vista lagoon systems near Carúpano in northeastern Venezuela. These are freshwater lagoons; the original Laguna de Patos was historically brackish but had become freshwater by the time the population was studied.',
    'Water: Seriously Fish gives 24–30°C, pH 7.0–8.5 and GH 15–35 dGH. Fluval gives 23–26°C, pH 7.0–8.0 and hardness 10–18 dH; Fishkeeper gives 24–28°C, pH 7.2–8.5 and 12–25 dH. A practical shared starting range is 24–28°C, pH 7.2–8.5 and GH about 15–25 dGH; KH/TDS not established.',
    'Aquarium footprint: Seriously Fish gives 45 × 30 cm (about 41 L); Fluval gives 40 L; INJAF recommends at least 50 L. A 40–50 L base aquarium is a reasonable starting point for a small group; increase space for breeding colonies.',
    'Aquarium setup: planted aquarium with floating plants, open swimming space, moderate filtration and stable hard water. Avoid a cramped nano tank despite the fish’s small body size.',
    'Social behaviour: active and peaceful within a group. Males display frequently; provide more females than males and several females per male to distribute courtship. Females may be territorial toward one another, so avoid keeping only one or two females.',
    'Diet: omnivore taking zoobenthos and detritus in nature. Offer small flakes or micro-pellets with vegetable/algal matter and small live/frozen foods such as baby brine shrimp and Daphnia.',
    'Compatibility: best in a species-focused group if maintaining a pure line. Small peaceful fish such as dwarf Corydoras, tiny rainbowfish and selected tetras may work, but larger fish can eat them. Do not keep with P. reticulata if avoiding hybrids.',
    'Breeding: livebearer; specialist sources report broods every 23–24 days, typically 5–25 fry depending on female size and age. Other general livebearer references give around four weeks. Fry accept powdered flake and Artemia nauplii; several small meals daily support growth.',
    'Conservation context: FishBase lists the species as Endangered (assessment dated 8 March 2021). Captive breeding is common in the hobby, but the aquarium trade has lost much of the natural genetic variability through inbreeding; do not imply that commercial strains represent wild genetic diversity.',
    'Tropical Fish & Aquariums lists Endler’s Livebearer at 22–28°C and pH 7.0–8.0, with a 10 US gallon editorial estimate and notes its ability to hybridise with guppies. This overlaps the broader specialist ranges but does not replace the species-specific footprint and hardness evidence.'
  ],
  profile: {
    identification: 'Very small livebearer with strong sexual dimorphism: males are brightly patterned with orange, black, green and blue markings; females are larger and much plainer.',
    origin: 'Campoma and Buena Vista lagoons near Carúpano, northeastern Venezuela.',
    habitat: 'Freshwater lagoons with warm, hard, alkaline water, abundant algae and marginal vegetation.',
    aquariumRequirements: 'A planted freshwater aquarium with floating cover, open swimming space and stable moderately hard to hard water. A 40–50 L base is a reasonable starting point for a small group; allow more space for a breeding colony.',
    substrate: 'Fine sand or smooth gravel; substrate is less important than plants, cover and open swimming space.',
    filtration: 'Mature biological filtration with gentle-to-moderate flow and stable water quality.',
    lighting: 'Moderate lighting with floating plants and areas of shade.',
    waterParameters: 'Practical shared starting range pH 7.2–8.5 and GH about 15–25 dGH. KH and TDS targets are not established.',
    temperature: '24–28°C practical shared starting range; specialist sources report a broader 23–30°C.',
    feeding: 'Omnivorous. Offer small flakes or micro-pellets with algae/vegetable matter and small live or frozen foods such as baby brine shrimp and Daphnia. Feed small portions that the fish can finish, remove leftovers and ensure all females feed.',
    suitableTankmates: 'Best in a species-focused group. If mixed, choose only very small peaceful fish such as dwarf Corydoras, tiny rainbowfish or suitable small tetras that will not prey on them.',
    incompatibleSpecies: 'Do not mix with common guppies if maintaining pure species lines; they hybridise. Avoid larger predators, aggressive fish and fast feeders that outcompete them.',
    commonProblems: 'Hybridisation with guppies; loss of natural genetic variability in heavily inbred commercial strains; harassment of females by males; stress in cramped tanks; fry predation.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful but very small. Best in a species-focused planted group; mixed communities must use tiny, peaceful tankmates and avoid guppies if pure lines matter.' },
    reproduction: {
      breedingConditions: 'Keep several females per male in a mature planted aquarium with floating cover and dense refuge.',
      eggsOrYoung: 'Livebearing. Specialist references report broods every 23–24 days, usually around 5–25 fry. Fry accept powdered flake and Artemia nauplii from birth.',
      parentalCare: 'No parental care after birth; dense plants improve fry survival.'
    },
    southAfricaStatus: '',
    researchStatus: 'Species identity, native range, water values, footprint, hybridisation and breeding researched from specialist and aquarium sources. KH/TDS and strain-specific captive lifespan remain unresolved.'
  },
  researchUpdateBatch: 108,
  reviewedOn: '2027-01-01',
  status: 'Researched profile — care guidance available'
},

  {
    id: 'geosesarma-vampire-crab',
    commonName: 'Vampire Crab',
    scientificName: 'Geosesarma spp. (trade group; species identity must be established for individual stock)',
    category: 'Crustaceans',
    subcategory: 'Freshwater semi-terrestrial crabs',
    waterTypes: ['Freshwater'],
    aliases: ['Vampire Crabs', 'Geosesarma Crab', 'Purple Vampire Crab', 'Red Devil Vampire Crab'],
    summary: 'Small Southeast Asian semi-terrestrial crabs sold under the collective trade name Vampire Crab. They require a humid land-dominant paludarium with a shallow freshwater pool, not a conventional fully aquatic aquarium.',
    caution: 'Geosesarma is a diverse genus, not one aquarium species. Different colour forms sold as vampire crabs may be different species and should not be mixed or assigned one species-level profile without identification. The exact care needs and conservation sensitivity vary by species and locality. Use captive-bred stock where its identity and origin are documented.',
    sourceUrl: 'https://tropicalfishandaquariums.com/crabs-crayfish/vampire-crab/',
    references: [
      'https://tropicalfishandaquariums.com/crabs-crayfish/vampire-crab/',
      'https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/11/app/uploads/2017/04/65rbz226-242.pdf#page=2',
      'https://pubmed.ncbi.nlm.nih.gov/30485965/',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC8062379/',
      'https://aquaticarts.com/collections/terrestrial-crabs/products/lecaude-vampire-crab'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums treats Vampire Crab as Geosesarma, a genus-level trade group. Its genus care sheet describes a semi-terrestrial freshwater animal with a land-dominant paludarium, approximately 60–75% damp land, a shallow freshwater pool, 22–27°C, pH 7.0–8.0 and high humidity. These are provisional genus-level aquarium values, not verified for every Geosesarma species.',
      'The Raffles Bulletin of Zoology review identifies Geosesarma as a genus in Sesarmidae, with dozens of described species, almost all semi-terrestrial and associated with freshwater habitats in Southeast Asia. It notes direct development in many species, with large eggs and abbreviated larval development.',
      'Peer-reviewed descriptions of Geosesarma larsi, G. todaeng and G. sodalis demonstrate that species-level identification depends on diagnostic morphology and locality, not colour alone. New species continue to be described; a generic trade label is not enough to assign a scientific species name.',
      'Aquatic Arts explicitly warns that its differently coloured vampire crab forms are not necessarily the same species and should not be housed together. Treat each identified species as a separate future record if the trade identity can be verified.',
      'Tropical Fish & Aquariums reports 2–3 year lifespan, omnivorous scavenging, a small group structure and direct development of young in the female brood chamber. Exact egg number, incubation time and crablet survival are likely species-dependent; do not publish the site genus-level numbers as universal.',
      'Compatibility: species-focused paludarium is safest. Adults may injure or consume molting crabs and crablets; avoid mixing different Geosesarma species or treating the group as harmless aquarium cleanup crew.',
      'Assign to Fresh Water only. The need for land is an enclosure requirement, not a separate water category. Keep the pool shallow and escape-proof enclosure design prominent in the profile.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'leptuca-pugilator-fiddler-crab',
    commonName: 'Atlantic Sand Fiddler Crab',
    scientificName: 'Leptuca pugilator (Bosc, 1802)',
    category: 'Crustaceans',
    subcategory: 'Brackish-water semi-terrestrial crabs',
    waterTypes: ['Brackish'],
    aliases: ['Fiddler Crab', 'Atlantic Fiddler Crab', 'Atlantic Sand Fiddler', 'Uca pugilator'],
    summary: 'A small Atlantic salt-marsh and estuary fiddler crab. It is semi-terrestrial and needs a sloping damp sand beach with access to shallow brackish water.',
    caution: '“Fiddler Crab” is used for many species in the aquarium trade. This entry is specifically Leptuca pugilator; do not assign its parameters to Asian or African fiddler crabs sold under the same common name. It is not a fully aquatic freshwater crab and must have a land/beach section.',
    sourceUrl: 'https://tropicalfishandaquariums.com/crabs-crayfish/fiddler-crab/',
    references: [
      'https://tropicalfishandaquariums.com/crabs-crayfish/fiddler-crab/',
      'https://gce-lter.marsci.uga.edu/public/app/species_details.asp?id=Uca+pugilator',
      'https://par.nsf.gov/servlets/purl/10500436',
      'https://www.marinespecies.org/aphia.php?p=taxdetails&id=421813'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'Tropical Fish & Aquariums identifies its Fiddler Crab as Leptuca pugilator (Bosc, 1801), the Atlantic sand fiddler. Its care guide recommends 22–27°C, pH 7.5–8.5, specific gravity 1.005–1.010, a damp sand beach occupying roughly 40–60% of the enclosure and a shallow water section. These are aquarium guidance values, not a universal range for all fiddler crab species.',
      'The Georgia Coastal Ecosystems Long Term Ecological Research site recognises Leptuca pugilator (older synonym Uca pugilator) and records it from sandy salt-marsh habitat on the Atlantic coast of North America. Its salinity-zone field labels the species Marine, which differs from the low-brackish aquarium salinity recommended by Tropical Fish & Aquariums. This reflects estuarine/salt-marsh variability; the AA aquarium husbandry category is provisionally Brackish, with the conflict retained.',
      'A peer-reviewed study describes L. pugilator grazing benthic microalgae in estuarine salt pannes, supporting a deposit-feeding ecology based on wet sediment and microalgae rather than a fish-food-only diet.',
      'The male has one greatly enlarged claw and the female has two small claws. Males defend burrows and may spar; provide separate beach/burrow space and avoid overcrowding.',
      'Fiddler crabs are semiterrestrial and breathe using moist gill chambers. A fully submerged aquarium without a land beach is unsuitable. Fit a tight lid and provide a gently sloped, damp substrate so the crab can move between air and water.',
      'Feeding: allow natural surface grazing on wet sand and offer small amounts of sinking foods, algae-based foods and vegetable matter. Remove leftovers promptly to avoid fouling the shallow water section.',
      'Breeding and larval rearing: do not assume home breeding is straightforward. The larval stage is planktonic and requires marine conditions; no simple captive rearing protocol was confirmed in the reviewed aquarium source.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },

  {
    id: 'cambarellus-patzcuarensis',
    commonName: 'Mexican Dwarf Crayfish',
    scientificName: 'Cambarellus patzcuarensis (Villalobos, 1943)',
    category: 'Crustaceans',
    subcategory: 'Dwarf crayfish',
    waterTypes: ['Freshwater'],
    aliases: ['CPO Crayfish', 'Orange Dwarf Crayfish', 'Blue Mexican Dwarf Crayfish', 'Mexican Blue Dwarf Crayfish'],
    summary: 'A small fully aquatic freshwater crayfish from Lake Pátzcuaro, Mexico. Orange and blue aquarium colour forms are captive-selected forms of the same species.',
    caution: 'More manageable than large crayfish, but not harmless to all tank mates. It may eat shrimplets, newly molted shrimp, snail eggs and slow bottom-dwelling animals. Provide multiple caves, a secure lid and mineral-rich stable water; avoid copper-containing treatments.',
    sourceUrl: 'https://tropicalfishandaquariums.com/crabs-crayfish/',
    batch: 108,
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://tropicalfishandaquariums.com/crabs-crayfish/',
      'https://tropicalaquarium.co.za/threads/caresheet-cpo-crayfish-cambarellus-patzcuarensis.30283/',
      'https://www.aquariumdomain.com/SpeciesProfiles/FreshwaterInvertebrates/DwarfOrangeCrayfish.shtml',
      'https://www.aquariumarcanum.com/species/dwarf-orange-crayfish/',
      'https://www.fishbase.org/summary/Cambarellus-patzcuarensis.html'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'TFA lists 18–24°C, pH 7.0–8.0 and a 10 US gallon minimum. Tropical Aquarium SA reports 18–25.5°C and pH 6.5–8.0; the cautious overlap is 18–24°C and pH 7.0–8.0. Keep stable water rather than chasing a precise number.',
      'Adult size is about 3–5 cm. The species is fully aquatic and much smaller than common large crayfish, but it still needs a tight lid, several hides and places to retreat while molting.',
      'The orange CPO and blue aquarium colour forms are not separate species. Keep one catalogue entry and use colour-form aliases.',
      'TFA describes it as the most community-tolerant crayfish in its comparison, but shrimp and specialist sources warn that it can catch shrimplets, newly molted shrimp, snail eggs and slow bottom fish. Treat compatibility as conditional, not universally safe.',
      'Omnivorous scavenger: offer sinking pellets, algae/vegetable foods, leaf litter and occasional frozen meaty foods. TFA suggests several small feeds per week; remove leftovers after a few hours.',
      'Leave the shed exoskeleton in the aquarium for the crayfish to consume after molting. Maintain adequate minerals and avoid copper-containing medicines or fertilizers.',
      'Females carry eggs beneath the abdomen and release miniature crayfish after development; exact incubation and fry schedule require additional species-specific verification.'
    ]
  },
  {
    id: 'corbicula-fluminea',
    commonName: 'Asian Freshwater Clam',
    scientificName: 'Corbicula fluminea (O. F. Müller, 1774)',
    category: 'Snails and molluscs',
    subcategory: 'Freshwater clams',
    waterTypes: ['Freshwater'],
    aliases: ['Asian Clam', 'Golden Clam', 'Freshwater Clam'],
    summary: 'A freshwater filter-feeding bivalve sometimes sold as an aquarium clam. It depends on suspended microscopic food rather than ordinary leftover fish food.',
    caution: 'Not recommended for a typical clean home aquarium. TFA warns that many aquarium clams slowly starve when the water does not contain enough suspended algae and bacteria; a dead clam buried in substrate can foul the water.',
    sourceUrl: 'https://tropicalfishandaquariums.com/crabs-crayfish/',
    batch: 108,
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://tropicalfishandaquariums.com/crabs-crayfish/',
      'https://nas.er.usgs.gov/queries/FactSheet.aspx?speciesID=92',
      'https://www.gbif.org/species/2289956'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'TFA identifies the common golden-clam trade animal as Corbicula fluminea and explains that clean, well-filtered aquariums often lack enough suspended microalgae and bacteria to sustain it.',
      'This species is a filter feeder, not a reliable aquarium cleaner. It needs a continuous supply of suitably small suspended food particles; sinking pellets and algae wafers do not replace that requirement.',
      'A clam that dies buried in sand can go unnoticed and cause a water-quality problem. Do not recommend it as an easy beginner invertebrate or as a substitute for mechanical filtration.',
      'Keep this as a research candidate with a strong suitability warning rather than a routine stocking recommendation.'
    ]
  },



  {
    id: 'macrobrachium-lanchesteri',
    commonName: 'Whisker Shrimp',
    scientificName: 'Macrobrachium lanchesteri (De Man, 1911)',
    category: 'Crustaceans',
    subcategory: 'Whisker shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Lanchester’s Glass Shrimp', 'Asian Glass Shrimp', 'Riceland Prawn'],
    summary: 'A Southeast Asian freshwater palaemonid prawn with a translucent body and elongated second pair of legs. It is an omnivore and opportunistic hunter, not a harmless dwarf-shrimp cleaner.',
    caution: 'Research candidate, not a stocking approval. The trade names ghost shrimp, glass shrimp and whisker shrimp are used for multiple palaemonid species. Assign this profile only to traceably identified Macrobrachium lanchesteri. It may prey on small shrimp and fish; use a species-focused setup unless tankmates are demonstrably unsuitable as prey.',
    sourceUrl: 'https://tropicalfishandaquariums.com/shrimp/whisker-shrimp/',
    batch: 111,
    reviewedOn: '2027-01-02',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://tropicalfishandaquariums.com/shrimp/',
      'https://tropicalfishandaquariums.com/shrimp/whisker-shrimp/',
      'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=82204',
      'https://www.garnelio.de/en/blogs/blog/macrobrachium-grossarmgarnelen-haltung-im-aquarium',
      'https://www.theshrimpfarm.com/blog/index.php/whisker-shrimp-care'
    ],
    researchNotes: [
      'NCBI Taxonomy recognises Macrobrachium lanchesteri as the current species name; Palaemon lanchesteri is the basionym. Do not treat these combinations as separate species.',
      'TF&A identifies its Whisker Shrimp care sheet as Macrobrachium lanchesteri. This provides a species-level candidate, unlike generic ghost shrimp or glass shrimp labels.',
      'TF&A lists approximately 4–5 cm, 22–28°C and pH 6.5–7.8, with a 10 US gallon editorial estimate. Garnelio reports specimens can reach around 10 cm, while other specialist aquarium sources give values up to 8 cm. Retain the size discrepancy and do not publish a final adult maximum or universal tank minimum yet.',
      'Garnelio describes it as an omnivore that may take dwarf shrimp, with freshwater reproduction and developed larvae. Other aquarium sources differ in the extent of predation and the exact larval requirements; do not promise a simple breeding schedule.',
      'TF&A classifies it as a hunter of small fish, fry and dwarf shrimp and recommends caution with small or slow tankmates. A species-only setup is the conservative default while species-specific compatibility is unresolved.',
      'Feed a varied omnivorous diet including suitable sinking foods and meaty items; do not treat it as an algae-only grazer. Monitor feeding competition and remove uneaten food.',
      'The profile must not be applied to unidentified shop stock merely labelled ghost, glass or whisker shrimp; require a traceable species identification before selecting this entry.'
    ]
  },
] as (CatalogueResearchCandidate | undefined)[]).filter((candidate): candidate is CatalogueResearchCandidate => candidate !== undefined);


const TFA_INVERTEBRATE_CROSSCHECKS: Record<string, { url: string; notes: string[] }> = {
  'neocaridina-davidi': { url: 'https://tropicalfishandaquariums.com/shrimp/', notes: [
    'TFA compares Cherry, Blue Dream, Yellow and Rili shrimp as colour forms within the Neocaridina davidi hobby group. Keep them as one species entry with searchable colour-form aliases, not duplicate species records.',
    'TFA gives 20–26°C and pH 7.0–7.8 and recommends a mature planted tank and a group. Keep exact hardness values species-specific and do not mix the Neocaridina range with Caridina bee-shrimp parameters.'
  ]},
  'caridina-bee-shrimp': { url: 'https://tropicalfishandaquariums.com/shrimp/', notes: [
    'TFA gives Crystal Red/Bee shrimp guidance around 20–23°C and pH 5.8–6.8, with soft acidic water and a mature planted aquarium. Treat this as trade-form guidance; the AA record retains the Caridina cantonensis/logemanni trade complex because commercial ancestry and naming vary.',
    'Do not merge bee shrimp with Neocaridina colour lines; their mineral and pH requirements are not interchangeable.'
  ]},
  'bumblebee-shrimp-trade-form': { url: 'https://tropicalfishandaquariums.com/shrimp/', notes: [
    'TFA gives Bumblebee Shrimp guidance around 20–24°C and pH 6.2–7.2. Keep the AA identification provisional because trade animals may be Caridina breviata, C. venusta or another similar form.',
    'Do not copy Crystal Red or Neocaridina water ranges to this provisional bumblebee trade form without specimen-level identity.'
  ]},
  'caridina-babaulti': { url: 'https://tropicalfishandaquariums.com/shrimp/', notes: [
    'TFA gives Babaulti shrimp guidance around 22–27°C and pH 6.5–7.5, group 10+, and a mature planted tank. This supports freshwater placement; hobby claims about adding salt remain disputed and do not justify a brackish category.'
  ]},
  'caridina-dennerli': { url: 'https://tropicalfishandaquariums.com/shrimp/', notes: [
    'TFA gives Sulawesi Cardinal Shrimp guidance around 27–29°C and pH 7.5–8.3. Keep this separate from soft acidic bee shrimp and do not use general Neocaridina care.',
    'Use a mature, warm, alkaline Lake Matano-style setup with stable mineral content; the species is specialist rather than beginner shrimp.'
  ]},
  'caridina-multidentata': { url: 'https://tropicalfishandaquariums.com/shrimp/', notes: [
    'TFA gives Amano Shrimp guidance around 20–26°C and pH 6.5–7.5 and a group of three or more. Adults live in freshwater, but larvae require brackish/marine development; do not promise a self-sustaining freshwater colony.'
  ]},
  'palaemon-paludosus': { url: 'https://tropicalfishandaquariums.com/shrimp/', notes: [
    'TFA uses the older trade name Palaemonetes paludosus; the AA profile uses Palaemon paludosus. Keep Palaemonetes paludosus as a searchable historical name.',
    'TFA gives about 20–27°C and pH 7.0–8.0. Ghost shrimp is a broad trade name, so confirm stock identity rather than assuming every transparent shrimp is this species.'
  ]},
  'atyopsis-moluccensis': { url: 'https://tropicalfishandaquariums.com/shrimp/', notes: [
    'TFA gives Bamboo Shrimp guidance around 23–28°C and pH 6.5–7.5. This is a filter-feeding shrimp that needs current and fine suspended food particles, not just algae wafers or leftover fish food.',
    'Provide elevated perches in a flow path and verify active fan-feeding; a shrimp that cannot feed in the current may slowly starve.'
  ]},
  'atya-gabonensis': { url: 'https://tropicalfishandaquariums.com/shrimp/', notes: [
    'TFA gives Vampire Shrimp guidance around 24–29°C and pH 6.5–7.8. Like Bamboo Shrimp, it is a filter feeder requiring current and suspended microfoods.',
    'Adult habitat is freshwater, but larval development requires brackish/marine conditions; do not describe it as easy to breed in a freshwater aquarium.'
  ]},
  'macrobrachium-lanchesteri': { url: 'https://tropicalfishandaquariums.com/shrimp/', notes: [
    'TFA lists Whisker Shrimp as Macrobrachium lanchesteri. Keep it distinct from harmless dwarf shrimp: long arms, opportunistic predation and risk to small fish/shrimp require species-focused compatibility.',
    'TF&A identifies Whisker Shrimp as Macrobrachium lanchesteri and warns that it catches small fish, fry and dwarf shrimp. Keep this separate from peaceful dwarf shrimp and do not apply generic ghost-shrimp advice to it.',
    'TF&A gives 22–28°C and pH 6.5–7.8; retain these as one source range pending independent species-specific consensus. Adult-size reports conflict, so do not publish a single definitive maximum from the comparison alone.'
  ]},
  'cambarellus-patzcuarensis': { url: 'https://tropicalfishandaquariums.com/crabs-crayfish/', notes: [
    'TFA gives 18–24°C and pH 7.0–8.0, fully aquatic, with a 10 US gallon minimum. Tropical Aquarium SA gives a slightly wider temperature range; the overlap is the safer starting point.',
    'TFA calls it the most community-tolerant crayfish in its comparison, but shrimp and specialist sources warn it can eat shrimplets, newly molted shrimp, snail eggs and slow bottom fish. Compatibility remains conditional.'
  ]},
  'limnopilos-naiyanetri': { url: 'https://tropicalfishandaquariums.com/crabs-crayfish/', notes: [
    'TFA gives Thai Micro Crab guidance around 22–27°C, pH 6.5–7.5 and 5 US gallons. It is fully aquatic, tiny and harmless to fish, shrimp and snails according to the guide.',
    'It filter-feeds on fine suspended particles and biofilm; use a mature planted tank with moss/roots and powdered foods rather than relying on pellets.'
  ]},
  'parathelphusa-pantherina': { url: 'https://tropicalfishandaquariums.com/crabs-crayfish/', notes: [
    'TFA gives Panther Crab guidance around 24–29°C, pH 7.5–8.5 and a 20 US gallon minimum. It is fully aquatic but a territorial predator; do not treat it as a harmless community crab.'
  ]},
  'ptychognathus-pom-pom-trade': { url: 'https://tropicalfishandaquariums.com/crabs-crayfish/', notes: [
    'TFA gives Pom Pom Crab guidance around 22–27°C, pH 7.0–8.0 and 5 US gallons. It is mostly aquatic but uses roots or plants reaching the surface; keep the existing Ptychognathus cf. barbatus trade identity provisional.',
    'TFA notes males spar and weak, sleeping or dead fish and small shrimp may be caught at night; compatibility is not universally safe.'
  ]},
  'geosesarma-vampire-crab': { url: 'https://tropicalfishandaquariums.com/crabs-crayfish/', notes: [
    'TFA gives Geosesarma vampire crab guidance around 22–27°C, pH 7.0–8.0 and 10 US gallons. It is semi-terrestrial and needs a humid paludarium that is mostly land with a shallow pool, not a fully submerged aquarium.',
    'The genus contains multiple species; keep the trade group provisional and do not claim every Geosesarma stock has identical requirements.'
  ]},
  'red-claw-crab-parasesarma-bidens': { url: 'https://tropicalfishandaquariums.com/crabs-crayfish/', notes: [
    'TFA gives 24–27°C and pH 7.5–8.5 and confirms a land area plus lightly brackish water. Do not list this crab as a fully aquatic freshwater community species.',
    'Provide a beach/emergent land area and a tight lid; males may fight and slow or sleeping fish may be caught.'
  ]},
  'leptuca-pugilator-fiddler-crab': { url: 'https://tropicalfishandaquariums.com/crabs-crayfish/', notes: [
    'TFA gives 22–27°C and pH 7.5–8.5 and confirms a brackish habitat with a sandy beach above the waterline. It is semi-terrestrial, not suitable for a fully submerged freshwater aquarium.',
    'Fiddler crab larvae are planktonic and require marine conditions; do not promise simple home breeding.'
  ]},
  'clibanarius-tricolor': { url: 'https://tropicalfishandaquariums.com/crabs-crayfish/', notes: [
    'TFA gives 24–27°C and pH 8.1–8.4 and identifies this as a marine reef hermit only. Provide spare empty shells of suitable sizes and stable marine salinity.',
  
      "TF&A confirms Blue Leg Hermit Crab as a small scavenging hermit. Provide spare empty shells in several sizes, a mature algae/biofilm supply and stable full-strength seawater; it may attack snails for shells if suitable shells are unavailable.",
    ]},
  'mithraculus-sculptus': { url: 'https://tropicalfishandaquariums.com/crabs-crayfish/', notes: [
    'TFA gives 24–27°C and pH 8.1–8.4 and notes bubble-algae grazing. Keep marine-only placement; it may become opportunistic and pick at corals or small invertebrates when food is scarce.',
  
      "TF&A confirms Emerald Crab as an algae-grazing crab, but it is opportunistic and may take coral polyps or small invertebrates if hungry. Do not treat it as guaranteed bubble-algae control; provide varied foods and monitor reef compatibility.",
    ]},
  'corbicula-fluminea': { url: 'https://tropicalfishandaquariums.com/crabs-crayfish/', notes: [
    'TFA warns that freshwater clams often starve in clean home aquariums because suspended microalgae and bacteria are insufficient. Do not describe this clam as an easy filter-feeding cleaner or routine beginner invertebrate.'
  ]},
  'pomacea-diffusa': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA labels the Mystery Snail as Pomacea bridgesii, but GBIF, NCBI and specialist apple-snail references identify the common aquarium Mystery Snail as Pomacea diffusa; P. bridgesii is a separate, much rarer species. Keep AA's P. diffusa record and do not create a duplicate P. bridgesii mystery-snail entry.",
    "TFA's snail guide supports an above-water egg-laying clutch, omnivorous feeding and a need for calcium/minerals; do not assume the same water range applies to every Pomacea species."
  ]},
  'vittina-natalensis': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA's Nerite guide cross-checks adult freshwater maintenance and grazing behaviour. Nerite eggs may be laid on hard surfaces but larvae need brackish/marine development; do not promise a freshwater breeding colony.",
    "TFA and Aquarium Co-Op both warn that nerites can starve in very clean aquariums with insufficient natural algae. Check that the tank has a mature grazing surface and supplement with suitable algae-based foods when natural growth is inadequate; do not assume they will thrive in a spotless tank."
  ]},
  'neritina-pulligera': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA's nerite section provides family-level husbandry context, not a species-specific care sheet for Military Helmet Nerite. Apply only the broad grazing, algae-food and freshwater adult / brackish-marine larval distinction; retain the WRC and other species-specific evidence for its own habitat and ranges.",
    "Nerites may starve in very clean aquariums with insufficient natural algae. Confirm an established grazing supply and supplement with suitable algae-based foods if needed."
  ]},
  'physella-acuta': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA describes bladder snails as small freshwater hitchhikers that lay gelatinous egg clusters and reproduce rapidly. A sudden population increase is a useful warning that excess food is reaching the aquarium; reduce feeding and remove leftovers rather than relying on chemicals or treating the snails as a guaranteed algae-control solution."
  ]},
  'planorbella-duryi': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA's Ramshorn guide supports freshwater placement and omnivorous grazing/scavenging. Population growth is strongly linked to available food; avoid presenting them as a guaranteed algae-control solution."
  ]},
  'anentome-helena': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA's Assassin Snail guide confirms predation on other snails. Do not house with a deliberately maintained ornamental snail colony or assume it will only eat pest snails; the guide specifically warns that small nerites and mystery snails can also be prey."
  ]},
  'melanoides-tuberculata': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA's Malaysian Trumpet Snail guide supports burrowing behaviour and nocturnal substrate activity. Population growth tracks available food; do not treat it as a substitute for substrate cleaning or feeding control.",
    "TFA describes this species as livebearing, with females capable of reproducing without males. Do not apply this reproductive mode to egg-laying bladder, ramshorn or pond snails."
  ]},
  'asolene-spixii': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA's Spixi Snail guide supports freshwater placement and an omnivorous diet. Keep plant-eating and snail-egg predation in compatibility notes; do not assume it is safe with all soft-leaved plants or snail species."
  ]},
  'lymnaea-stagnalis': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA's Great Pond Snail guide supports freshwater placement and a broad scavenging/herbivorous diet. Keep water-quality and population management notes species-specific; do not merge it with Physella bladder snails."
  ]},
  'cipangopaludina-japonica': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA's Japanese Trapdoor Snail guide supports freshwater placement and livebearing reproduction. Adult size, temperature and substrate details must remain species-specific rather than copied from small pest snails."
  ]},
  'tylomelania-orange-rabbit-trade': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA's Rabbit Snail guide cross-checks Tylomelania as warm-water Sulawesi snails. Retain trade-form uncertainty for orange rabbit stock and do not transfer one Tylomelania species' exact water range to another."
  ]},
  'tylomelania-patriarchalis': { url: 'https://tropicalfishandaquariums.com/snails/', notes: [
    "TFA's Rabbit Snail guide cross-checks warm, mineral-rich Sulawesi habitat and slow reproduction. Keep T. patriarchalis separate from unidentified orange Tylomelania trade forms."
  ]}
,
  'paguristes-cadenati': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A identifies Scarlet Reef Hermit Crab as a small scavenger. Provide multiple spare shells, mature biofilm and supplemental algae/meaty foods; monitor competition with snails and other hermits."
  ]},
  'neopetrolisthes-maculatus': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A describes Porcelain Crab as a filter-feeding associate of anemones/corals. It needs suitable suspended fine foods and moderate water movement; do not treat it as an algae grazer."
  ]},
  'lybia-tessellata': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A notes Pom Pom Crab carries small anemones for defence. Provide rock crevices and small meaty foods; it is delicate and may be outcompeted by aggressive crabs."
  ]},
  'percnon-gibbesi': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A includes Sally Lightfoot Crab among marine crabs. It is an active omnivore, not an algae-only cleaner; provide rockwork, varied foods and a secure lid, and monitor small invertebrates."
  ]},
  'stenorhynchus-seticornis': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A notes Arrow Crab is a predator/scavenger that may eat worms, small shrimp and other invertebrates. It is not a harmless reef clean-up animal; provide suitable meaty foods and monitor tankmates."
  ]},
  'ciliopagurus-strigatus': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A identifies Halloween Hermit Crab as an active scavenger. Supply spare shells, algae and supplemental meaty foods; it may attack snails or other hermits if shells or food are limited."
  ]},
  'lysmata-amboinensis': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A describes Skunk Cleaner Shrimp as a cleaner species, but it should not be relied on to cure fish parasites. Provide stable marine water, crevices and regular small meaty feedings; monitor aggressive fish that may prey on it."
  ]},
  'lysmata-debelius': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A identifies Blood Red Fire Shrimp as a shy ornamental shrimp. Provide caves and crevices, stable salinity and varied meaty foods; it may hide more than cleaner shrimp and can be bullied by larger fish."
  ]},
  'lysmata-wurdemanni': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A notes Peppermint Shrimp may consume Aiptasia, but effectiveness varies by species and individual. Do not assume every shrimp sold as peppermint is the same species or guaranteed pest control."
  ]},
  'stenopus-hispidus': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A describes Coral Banded Shrimp as territorial and capable of attacking other shrimp and small crustaceans. Usually keep one per tank or a proven pair; provide caves and meaty foods."
  ]},
  'stenopus-scutellatus': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A lists Golden Coral Banded Shrimp as a separate Stenopus species. Keep its identity separate from S. hispidus; it is territorial and needs caves, stable salinity and meaty foods."
  ]},
  'stenopus-tenuirostris': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A lists Blue Boxer Shrimp as a separate Stenopus species. Keep it distinct from Coral Banded Shrimp; provide crevices, stable marine chemistry and varied meaty foods."
  ]},
  'odontodactylus-scyllarus': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A identifies Peacock Mantis Shrimp as a powerful smasher with a solitary, predatory lifestyle. Use a species-only, escape-proof aquarium with robust construction; do not house with fish, shrimp, snails or other crustaceans."
  ]},
  'turbo-fluctuosus': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A describes Mexican Turbo Snail as a strong algae grazer. It needs established algae, stable marine chemistry and adequate oxygen; it may starve after the aquarium is stripped of algae, so supplement with algae sheets when needed."
  ]},
  'entacmaea-quadricolor': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A identifies Bubble Tip Anemone as a host for several clownfish. It needs a mature, stable reef, strong appropriate lighting and moderate flow; it can move and sting corals, so guard pump intakes and leave space."
  ]},
  'heteractis-magnifica': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A describes Magnificent Anemone as a demanding species needing intense lighting and strong, varied flow. It grows large, can move and sting corals, and is not suitable for new or unstable aquariums."
  ]},
  'heteractis-crispa': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A describes Sebae Anemone as a demanding host anemone that needs a mature system, stable chemistry and appropriate lighting. It can move and sting corals; do not add to a new tank."
  ]},
  'macrodactyla-doreensis': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A notes Long Tentacle Anemone needs a deep sand bed to anchor its foot and a mature stable aquarium. It may move and sting neighbouring corals; protect pump intakes."
  ]},
  'stichodactyla-gigantea': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A identifies Giant Carpet Anemone as a large, demanding host anemone with potent stinging tentacles. It can capture fish and requires a mature, spacious system with strong light and flow; expert-only."
  ]},
  'stichodactyla-haddoni': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A identifies Haddon's Carpet Anemone as a large sand-dwelling predator that can capture fish. Provide a deep sand bed, mature stable water and a protected pump intake; expert-only."
  ]},
  'briareum-violaceum': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A lists Green Star Polyps as a fast-growing soft coral. Keep it isolated on a separate rock island to prevent it spreading over neighbouring corals; use moderate-to-strong indirect flow."
  ]},
  'duncanopsammia-axifuga': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A lists Duncan Coral as a beginner LPS when water chemistry is stable. Use moderate light and gentle-to-moderate flow, leave space around the colony and offer occasional small meaty foods."
  ]},
  'fimbriaphyllia-ancora': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A lists Hammer Coral as an LPS coral needing stable alkalinity/calcium, moderate light and gentle indirect flow. Sweeper tentacles can sting neighbouring corals; leave generous spacing."
  ]},
  'caulastrea-furcata': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A lists Candy Cane Coral as a relatively forgiving LPS coral. Maintain stable alkalinity/calcium, moderate light and low-to-moderate indirect flow; occasional small meaty foods may be accepted."
  ]},
  'ophiarachna-incrassata': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A warns Green Brittle Star is a large nocturnal opportunist that may capture small fish or shrimp. Do not treat it as a harmless detritivore; target-feed meaty foods and avoid small tankmates."
  ]},
  'protoreaster-nodosus': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A warns Chocolate Chip Starfish is not reef safe and may consume corals and anemones. It needs a large fish-only system and should not be placed on live coral."
  ]},
  'fromia-milleporella': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A notes Red Fromia Starfish depends on mature live-rock biofilm and is vulnerable to starvation. Add only to a mature, stable aquarium and acclimate slowly."
  ]},
  'astropecten-polyacanthus': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A warns Sand Sifting Starfish can deplete sand-bed microfauna and starve. It is not a routine clean-up animal and should not be added to new or shallow sand beds."
  ]},
  'oreaster-reticulatus': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A describes Bahama Starfish as a large benthic feeder requiring a mature food supply and substantial space. It is not a general-purpose reef clean-up animal."
  ]},
  'linckia-laevigata': { url: 'https://tropicalfishandaquariums.com/saltwater/', notes: [
    "TF&A notes Blue Linckia Starfish is highly sensitive to acclimation and often starves in home aquariums. Only consider a healthy specimen in a mature reef with abundant live rock and stable salinity."
  ]},
};
export const CATALOGUE_RESEARCH_CANDIDATES: CatalogueResearchCandidate[] = (CATALOGUE_RESEARCH_CANDIDATES_BASE.map<CatalogueResearchCandidate>(candidate => ({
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
  caution: candidate.caution && !/(permit|NEMBA|ordinance|nature conservation act|section|schedule|import|export|possess|possession|release live|prohibited|legal status)/i.test(candidate.caution) ? candidate.caution : '',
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
    summary: "An Indo-West Pacific top shell reaching about 7 cm that grazes green, brown and red algae and diatoms from rock and other hard surfaces.",
    caution: "Use a mature marine aquarium with ample natural algae and stable rockwork. Check overturned individuals because some may struggle to right themselves. Retailer minimum-volume and reef-safe labels are not universal guarantees.",
    sourceUrl: 'https://www.gbif.org/taxon/5987T',
    batch: 75,
    references: ["https://www.marinespecies.org/aphia.php?p=taxlist&tName=Trochus+maculatus","https://www.sealifebase.org/summary/Trochus-maculatus.html","https://www.liveaquaria.com/products/maculated-top-shell-snail","https://www.reefcleaners.org/red-sea-trochus"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["WoRMS/SeaLifeBase support an Indo-West Pacific species associated with rocky shores and shallow reefs; SeaLifeBase reports a maximum shell height around 7 cm and common length around 5 cm.","LiveAquaria reports grazing on green, brown and red algae plus diatoms, and notes broadcast spawning. It lists a 10 US gallon minimum and 23–26°C, pH 8.1–8.4, SG 1.020–1.025 and dKH 8–12; these are trade recommendations, not experimentally validated limits.","Reef Cleaners warns that some East African/Red Sea Trochus forms can struggle to right themselves; check an overturned snail and assist if needed. Do not assume this behaviour is identical in every population.","No reliable species-specific fixed feeding frequency, portion size or repeatable home-larval-rearing protocol was found."],
    researchUpdateBatch: 104,
    profile: {"identification":"A robust conical top shell with a thick, sculptured shell and variable brown, green, purple, red or white patterning; aquarium sources report up to about 7–7.5 cm.","origin":"Indo-West Pacific.","habitat":"Rocky shores and shallow reef-associated hard surfaces; grazes algae attached to rock and décor.","aquariumRequirements":"Mature marine aquarium with abundant grazing surfaces and secure rockwork. Do not adopt the retailer's 10 US gallon minimum as a universal adult-size recommendation; plan for a snail that may reach around 7 cm.","substrate":"Rock, live rock and crevices; check overturned animals because some individuals may struggle to right themselves.","filtration":"Maintain stable marine water and mature biological filtration.","lighting":"No species-specific intensity is established; maintain a normal marine day-night cycle and adequate algal growth.","waterParameters":"LiveAquaria lists pH 8.1–8.4, SG 1.020–1.025 and dKH 8–12; these are retailer targets rather than validated tolerance limits.","temperature":"LiveAquaria lists 23–26°C (73–79°F); treat as aquarium guidance, not a physiological tolerance study.","feeding":"Herbivorous grazer of green, brown and red algae and diatoms. Supplement with herbivore foods when natural growth is insufficient. No fixed ration or frequency is established.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid pufferfish, triggerfish and shell-crushing crabs; secure loose coral frags.","commonProblems":"Starvation in clean tanks; failure to right after overturning; possible disturbance of loose coral frags by larger individuals.","communitySuitability":{"verdict":"Conditional","reason":"A grazing option for mature marine aquaria with adequate algae and stable rockwork; adult size and unverified feeding frequency argue against generic cleanup-crew stocking ratios."},"reproduction":{"breedingConditions":"LiveAquaria reports broadcast spawning; no repeatable home larval-rearing protocol was found.","eggsOrYoung":"Broadcast-spawned larvae are expected to have a planktonic phase; detailed species-specific rearing diet and settlement schedule are unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific aquarium trade observations and natural-history records. Tank-size and water values remain retailer guidance rather than controlled limits."},
    reviewedOn: "2027-01-01",
    status: 'Researched profile — care guidance available'
  },
  {
    id: 'za-marine-pictocolumbella-ocellata',
    commonName: 'Lightning Dove Snail',
    scientificName: 'Pictocolumbella ocellata',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Lightning dove-shell', 'Dove snail', 'Pictocollumbella ocellata'],
    summary: 'Small Indo-Pacific lightning dove snail, about 13–25 mm; grazes film algae, diatoms, hair algae, algal detritus and some cyanobacteria on rock, glass and substrate.',
    caution: 'Retailer lists easy care and a small minimum volume, but long-term captive performance and breeding claims are not independently established.',
    sourceUrl: 'https://www.cmar.csiro.au/data/caab/taxon_report.cfm?caab_code=24203049',
    batch: 98,
    references: ["https://www.liveaquaria.com/products/dove-snail","https://www.cmar.csiro.au/data/caab/taxon_report.cfm?caab_code=24203049","https://marinebiodiversity.org.bd/species/pictocolumbella-ocellata/"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["LiveAquaria reports film algae, diatoms, hair algae, algal detritus and some cyanobacteria; animals use hard surfaces and substrate.","Retailer size, temperature and salinity figures are aquarium guidance, not controlled tolerance limits; no verified home breeding protocol found."],
    reviewedOn: '2027-01-01',
    researchUpdateBatch: 105,
    profile: {"identification":"Small Indo-Pacific dove snail; shell reported around 13–25 mm.","origin":"Indo-Pacific; regional biodiversity sources include South African waters.","habitat":"Rock and reef surfaces where film algae, diatoms and algal detritus accumulate; may move through substrate.","aquariumRequirements":"Mature marine aquarium with established biofilm and algae on rock and glass. Retailer claims of easy breeding or small minimum volume are not guarantees.","substrate":"Hard surfaces with some sand or fine substrate.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"No species-specific intensity is established; provide a normal marine day-night cycle.","waterParameters":"LiveAquaria lists SG 1.023–1.025 and pH 8.1–8.4; retailer targets.","temperature":"LiveAquaria lists 22–27°C; no controlled tolerance study found.","feeding":"Grazes film algae, diatoms, hair algae, algal detritus and some cyanobacteria. Supplement only if natural growth is insufficient.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid pufferfish, triggerfish and small-snail predators; monitor around sessile invertebrates.","commonProblems":"Starvation in overly clean aquaria, acclimation stress and predation by snail-eating tankmates.","communitySuitability":{"verdict":"Conditional","reason":"Species-specific aquarium observations are promising, but important long-term care and breeding details remain unverified."},"reproduction":{"breedingConditions":"No repeatable home-aquarium breeding protocol was established.","eggsOrYoung":"Species-specific larval and juvenile rearing details remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific natural-history and aquarium sources. No universal minimum volume or fixed feeding ration is invented."},
    status: 'Researched profile — care guidance available'},
  {
    id: 'za-marine-turbo-sarmaticus',
    commonName: 'Alikreukel (Giant Periwinkle)',
    scientificName: 'Turbo sarmaticus',
    aliases: ['South African Turban Snail', 'Giant Pearlwinkle'],
    category: 'Snails and molluscs',
    subcategory: 'Grazing snails',
    waterTypes: ['Marine'],
    summary: "A large South African marine turban snail and active macroalgae grazer. It can reach about 110 mm shell length and consumes several native red, green and brown macroalgae.",
    caution: "A spacious, mature marine system is required. Feeding studies support a broad macroalgae diet and compare feeding at 15, 20 and 25°C, but do not establish a complete preferred temperature range or home-aquarium feeding ration. Reeflex suggests 160 L, but this is not a validated universal minimum. No guaranteed reef-safety or home-breeding claim is made.",
    sourceUrl: 'https://www.aquarium.co.za/animals/alikreukel-giant-turban',
    batch: 99,
    researchUpdateBatch: 103,
    references: ["https://www.aquarium.co.za/animals/alikreukel-giant-turban","https://www.sciencedirect.com/science/article/pii/S0044848698003159","https://wiredspace.wits.ac.za/server/api/core/bitstreams/516f00c4-ee58-4f71-be9a-14ed4993e5b6/content","https://eng.reeflex.net/tiere/12509_Turbo_sarmaticus.htm","https://www.sanparks.org/wp-content/uploads/2023/04/TMNP_MPA-State-of-Knowledge-Report_2022.pdf#page=26","https://www.nisc.com/products/abstracts/3758/population-dynamics-and-potential-yield-of-three-species-of-giant-winkles-in-the-western-cape-south-africa"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Two Oceans Aquarium identifies Turbo sarmaticus as the South African alikreukel, a slow-growing herbivorous marine snail found in intertidal pools to about 8 m and feeding mainly on seaweed and algae.","Foster and Hodgson (1998) experimentally demonstrated consumption of six local macroalgae: Gelidium pristoides, Corallina spp., Ulva rigida, Codium extricatum, Ecklonia radiata and Iyengaria stellata. At 20°C, juvenile consumption ranged 1.45–9.5% dry body weight/day and adult consumption 1.06–6.08%, depending on algal species. These are experimental intake rates, not ready-made home-aquarium rations.","The 1998 feeding experiment compared 15, 20 and 25°C; consumption of Gelidium, Ulva and Corallina was higher at 20 and 25°C than at 15°C. It does not establish a complete preferred temperature range or upper/lower tolerance limits. The species occurs in both warm and cool South African coastal waters.","A Wits coastal-foraging thesis reports occurrence from the lower intertidal through shallow subtidal zones, commonly to 8–12 m and with records to about 30 m.","The species reaches about 110 mm shell length. It is slow-growing; adult size and grazing demand make a small aquarium inappropriate. Reeflex's 160 L suggestion is a single-source starting reference, not a validated minimum.","Feeding should be based on the experimental algae list and continuous access to suitable macroalgal growth. The wide experimental intake range varies by age and algal species and must not be converted into a fixed app ration. Observe body condition, replenish suitable algae and remove decaying leftovers.","South African reproductive and population studies exist, but no repeatable home-aquarium spawning and larval-rearing protocol was found. Do not imply that commercial captive breeding is established.","Rock lobsters prey on T. sarmaticus in natural ecosystems; avoid predatory crustaceans and fish in captivity. Exact compatibility with ornamental reef corals has not been adequately established."],
    profile: {"identification":"A large, heavy South African turban snail with a thick rounded shell; adults can reach about 110 mm shell length.","origin":"South African coast, from the Western Cape eastwards along the south and east coasts.","habitat":"Rocky shores from the lower intertidal into shallow subtidal reefs, commonly to 8–12 m and recorded to about 30 m. It grazes seaweed on rocky surfaces and around submerged rocks.","aquariumRequirements":"Marine only. Use a mature, spacious and stable system with extensive grazing surfaces and a dependable supply of suitable macroalgae. Reeflex suggests 160 L, but this is a single-source recommendation, not a validated minimum. Plan for a large, slow-growing grazer rather than a small cleanup snail.","substrate":"Stable rock and hard surfaces for grazing; secure rockwork and avoid structures that could trap or crush the animal.","filtration":"Maintain stable marine water quality and mature biological filtration. No species-specific filtration rate is established.","lighting":"No species-specific lighting intensity is established. Provide normal marine lighting that supports healthy macroalgae growth.","waterParameters":"No reliable species-specific aquarium pH, salinity, GH or KH target was established. Maintain stable marine salinity and avoid abrupt changes.","temperature":"Laboratory feeding studies compared 15, 20 and 25°C. Consumption of several tested algae was higher at 20 and 25°C than at 15°C, but this does not establish a full preferred range or tolerance limits.","feeding":"A herbivore that consumes red, green and brown macroalgae, including Gelidium pristoides, Corallina spp., Ulva rigida, Codium extricatum, Ecklonia radiata and Iyengaria stellata. Provide suitable macroalgae regularly and maintain access to grazing surfaces. Experimental intake at 20°C ranged from 1.06–6.08% dry body weight/day in adults and 1.45–9.5% in juveniles depending on algae; these values are research observations, not a fixed home-aquarium ration. Observe body condition, replenish suitable algae and remove decaying leftovers.","suitableTankmates":"Only peaceful marine animals that do not prey on large grazing snails. Assess reef-invertebrate compatibility individually.","incompatibleSpecies":"Avoid predatory crabs, lobsters and snail-eating fish. Rock lobsters are natural predators. No blanket reef-safe guarantee is supported.","commonProblems":"Starvation when suitable macroalgae is unavailable; poor health from unstable marine conditions; injury in unstable rockwork; and predation by large crustaceans or snail-eating fish.","communitySuitability":{"verdict":"Conditional","reason":"Potentially maintainable in a spacious, mature marine aquarium with a reliable macroalgae supply and non-predatory tankmates. Its large adult size, slow growth and uncertain reef compatibility make it unsuitable as a routine small cleanup snail."},"reproduction":{"breedingConditions":"South African reproductive research exists, but a repeatable species-specific home-aquarium spawning and larval-rearing protocol was not established.","eggsOrYoung":"Likely planktonic larval development is consistent with South African trochid research, but a verified species-specific larval timeline and rearing diet were not found.","parentalCare":"No parental care is expected; eggs and larvae develop externally. Species-specific captive observations remain limited."},"southAfricaStatus":"","researchStatus":"Profile upgraded using species-specific feeding experiments, South African habitat research and aquarium references. Remaining gaps: validated home-aquarium temperature range, pH/salinity targets, minimum tank volume, practical feeding ration, captive lifespan and a repeatable breeding protocol."},
    reviewedOn: '2027-01-01',
    status: 'Researched profile — care guidance available'
  },
  {
    id: 'za-marine-cerithium-egenum',
    commonName: 'Needle Snail',
    scientificName: 'Cerithium egenum',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Needle cerith', 'Cerithium (Cerithium) egenum', 'Cerithium bavayi', 'Cerithium bavayi var. denticulata', 'Cerithium rarimaculatum', 'Cerithium strictum'],
    summary: 'Small Indo-Pacific cerith, usually about 5–12 mm in shell collections, found under intertidal rocks and on shallow sand near rock and coral.',
    caution: 'Field sources establish identity, size and habitat but not species-specific aquarium diet, water range or long-term captive care. Do not copy values from other Cerithium species.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=180921',
    batch: 76,
    references: ["https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Cerithium&SpeciesName=egenum&print=&sps=","https://www.conchology.be/?family=CERITHIIDAE&fullspecies=Cerithium+egenum&shellID=6859&t=263"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["SeaLifeBase records intertidal under-rock habitat and shallow sandy bottoms near rock and coral; shell references report about 5–12 mm.","No species-specific aquarium feeding or survival evidence found; retain as a research candidate rather than assuming generic cerith care."],
    researchUpdateBatch: 105,
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'},
  {
    id: 'za-marine-cerithium-echinatum',
    commonName: 'Spinose Cerith',
    scientificName: 'Cerithium echinatum',
    category: 'Snails and molluscs',
    subcategory: 'Sand and detritus snails',
    waterTypes: ['Marine'],
    aliases: ['Prickly Horn Snail', 'Spiny Cerith', 'Tower Cerith', 'Cerithium mutatum', 'Cerithium rubus', 'Cerithium tuberculiferum', 'Cerithium album', 'Murex serratus', 'Cerithium adansonii'],
    summary: 'Large spiny Indo-Pacific cerith reaching up to about 8 cm in SeaLifeBase; grazes diatoms, detritus, cyanobacteria and algae on sand, rock and glass.',
    caution: 'Can remain inactive for a period after introduction. Do not assume the 72-hour retailer observation is a guaranteed acclimation period; verify that the animal is alive before intervening.',
    sourceUrl: 'https://www.gbif.org/taxon/SZ6D',
    batch: 77,
    references: ["https://www.reefcleaners.org/prickly-cerith?Itemid=336","https://www.sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Cerithium&SpeciesName=echinatum&print=&sps="], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["SeaLifeBase reports up to 8 cm and natural habitat on algae-covered rock, reef flats and tide pools, including records at 10–30 m.","Reef Cleaners reports aquarium grazing on diatoms, detritus, cyanobacteria and algae across sand, rock and glass; mostly active at night and sometimes dormant after introduction."],
    researchUpdateBatch: 105,
    reviewedOn: '2027-01-01',
    profile: {"identification":"Relatively large, spiny Indo-West Pacific cerith; Reef Cleaners reports up to about 48 mm.","origin":"Indo-West Pacific, including East African records.","habitat":"Shallow reef and intertidal areas; aquarium observations place it on sand, rock and glass.","aquariumRequirements":"Established marine aquarium with sand and hard surfaces. Mostly nocturnal; may remain withdrawn after introduction. Retailer's 72-hour note is not a guaranteed acclimation time.","substrate":"Sand, rock and glass.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"No species-specific intensity is established; provide a normal marine day-night cycle.","waterParameters":"No validated species-specific pH or salinity consensus.","temperature":"The often-cited Saltcorner range is borrowed from another Cerithium species and is not assigned here.","feeding":"Grazes diatoms, detritus, cyanobacteria and algae, mainly on substrate. No fixed ration or frequency established.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid pufferfish, triggerfish and shell-crushing crabs.","commonProblems":"Starvation in overly clean aquaria, acclimation stress and predation by snail-eating tankmates.","communitySuitability":{"verdict":"Conditional","reason":"Species-specific aquarium observations are promising, but important long-term care and breeding details remain unverified."},"reproduction":{"breedingConditions":"No repeatable home-aquarium breeding protocol was established.","eggsOrYoung":"Species-specific larval and juvenile rearing details remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific natural-history and aquarium sources. No universal minimum volume or fixed feeding ration is invented."},
    status: 'Researched profile — care guidance available'},
  {
    id: 'za-marine-nerita-funiculata',
    commonName: 'Funiculate Nerite',
    scientificName: 'Nerita funiculata',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Nerita bernhardi', 'Nerita cerostoma', 'Nerita excavata', 'Nerita genuana', 'Nerita granulata', 'Nerita regalis'],
    summary: "A small eastern Pacific nerite, about 2.5 cm, that grazes filamentous algae, cyanobacteria, diatoms and film algae on shallow rocky intertidal surfaces.",
    caution: "Keep only in a stable marine aquarium with a secure lid and gradual acclimation. It can crawl above the waterline and is sensitive to salinity changes. No fixed minimum volume or feeding frequency is established by the available evidence.",
    sourceUrl: 'https://www.gbif.org/taxon/7494Q',
    batch: 78,
    references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2758","https://www.conchology.be/?CODsp=5088000080&Genus=Nerita&species=funiculata&t=2204&variety=","https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nerita+funiculata"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Saltcorner reports Nerita funiculata from the eastern Pacific, about 2.5 cm long, inhabiting shallow rocky middle and upper intertidal zones.","Saltcorner describes it as a useful grazer of filamentous algae, cyanobacteria, diatoms and film algae, and notes that it can crawl above the waterline.","The same aquarium source warns of sensitivity to salinity changes; acclimate gradually and use a secure cover. Its 20 US gallon and 20–26°C suggestions are single-source guidance, not a multi-source consensus.","No species-specific captive breeding protocol or fixed feeding schedule was established."],
    researchUpdateBatch: 104,
    profile: {"identification":"A small eastern Pacific nerite with a thick shell, reaching about 2.5 cm.","origin":"Eastern Pacific from Baja California and the Gulf of California south toward Peru.","habitat":"Shallow rocky middle and upper intertidal surfaces covered with algae; may crawl above the waterline.","aquariumRequirements":"Mature marine aquarium with algae-bearing rock and a secure lid. Saltcorner reports occasional aquarium use but also warns that the species is sensitive to salinity changes; acclimate gradually.","substrate":"Rock and other hard surfaces for grazing; allow safe access to the waterline without an escape route.","filtration":"Maintain stable marine water and mature biological filtration.","lighting":"No species-specific lighting intensity is established.","waterParameters":"No multi-source numeric salinity or pH consensus established; avoid abrupt salinity changes.","temperature":"Saltcorner suggests 20–26°C; single-source aquarium guidance, not proven physiological limits.","feeding":"Grazes filamentous algae, cyanobacteria, diatoms and film algae. Supplement with dried seaweed/nori or algae-based food if natural growth is inadequate. No fixed feeding frequency is established.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on nerites.","incompatibleSpecies":"Avoid pufferfish, triggerfish, large wrasses and shell-crushing crabs; use a secure lid.","commonProblems":"Starvation in clean tanks; salinity shock; climbing out of uncovered aquaria.","communitySuitability":{"verdict":"Conditional","reason":"Potentially maintainable in stable marine systems with natural algal growth, careful acclimation and an escape-proof lid; exact captive performance evidence is limited."},"reproduction":{"breedingConditions":"No species-specific captive spawning and larval-rearing protocol was found.","eggsOrYoung":"Nerite larval development is generally planktonic, but species-specific captive details remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile based mainly on Saltcorner aquarium observations and taxonomy references. Published minimum volume and temperature are single-source suggestions, not universal limits."},
    reviewedOn: "2027-01-01",
    status: 'Researched profile — care guidance available'
  },
  {
    id: 'za-marine-nerita-tessellata',
    commonName: 'Checkered Nerite',
    scientificName: 'Nerita tessellata',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Nerita tesselata', 'Nerita angulata', 'Nerita exarata', 'Nerita varia'],
    summary: 'Small western Atlantic intertidal nerite, about 2–2.5 cm, grazing filamentous algae, cyanobacteria, diatoms and film algae on rocky shores and tidepools.',
    caution: 'Sources conflict: Saltcorner reports useful aquarium grazing and long-lasting specimens, while another aquarium reference questions reliable long-term maintenance. Sensitive to salinity change and may climb above the waterline; not approved as a dependable cleanup snail.',
    sourceUrl: 'https://www.gbif.org/taxon/475MG',
    batch: 79,
    references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=3856&filter=0","https://www.reefcleaners.org/checkered-nerite?Itemid=286","https://meerwasser-lexikon.de/tiere/6059_Nerita_tessellata.htm"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Saltcorner describes algae grazing, occasional aquarium use and salinity sensitivity; it may crawl above the waterline.","Because captive longevity evidence conflicts, keep research-candidate status and avoid routine stocking advice."],
    reviewedOn: '2027-01-01',
    researchUpdateBatch: 105,
    status: 'Research candidate — not verified for stocking advice'},
  {
    id: 'za-marine-engina-mendicaria',
    commonName: 'Bumblebee Snail',
    scientificName: 'Engina mendicaria',
    category: 'Snails and molluscs',
    subcategory: 'Other marine gastropods',
    waterTypes: ['Marine'],
    aliases: ['Columbella mendicaria', 'Pusiostoma mendicaria', 'Voluta mendicaria', 'Striped Engina', 'Bumble bee snail'],
    summary: 'Small Indo-West Pacific predatory whelk, usually about 2.5 cm; scavenges meaty leftovers and may prey on worms, vermetids, clams, small snails and some corals.',
    caution: 'Not an algae grazer and not reliably reef-safe. It may consume desirable sessile invertebrates; do not place it with ornamental worms, small molluscs or vulnerable corals.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=212164&p=taxdetails',
    batch: 80,
    references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2795","https://www.reefcleaners.org/bumble-bee-snails?Itemid=286","https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23"], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: ["Saltcorner describes a carnivorous nocturnal scavenger, sensitive to salinity change, with potential predation on snails, clams, worms and some corals.","Reef Cleaners reports consumption of vermetid snails, detritus and leftover fish food, and warns it may consume microfauna and polychaete worms."],
    reviewedOn: '2027-01-01',
    researchUpdateBatch: 105,
    profile: {"identification":"Small Indo-West Pacific whelk, usually about 2.5 cm, with a dark shell and yellow/pale spiral bands.","origin":"Indo-West Pacific, Red Sea and East Africa through the central Pacific to Australia.","habitat":"Shallow rocky shorelines and reef-associated hard bottoms; mainly nocturnal.","aquariumRequirements":"Mature marine aquarium with stable salinity and dependable meaty food. Predator/scavenger, not an algae-cleaning snail; unsuitable with ornamental worms and small molluscs.","substrate":"Rockwork and crevices, with sand or rubble for shelter.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"No species-specific intensity is established; provide a normal marine day-night cycle.","waterParameters":"Saltcorner lists SG 1.023–1.025 and pH 8.0–8.4; aquarium guidance only.","temperature":"Saltcorner lists 20–28°C; not a controlled tolerance study.","feeding":"Carnivorous scavenger of detritus and uneaten meaty foods. May prey on small snails, clams, tube worms, feather dusters and some corals. Supplement with mysis or other marine meaty food if needed.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid small ornamental snails, clams, feather dusters, tube worms and vulnerable coral polyps.","commonProblems":"Starvation in overly clean aquaria, acclimation stress and predation by snail-eating tankmates.","communitySuitability":{"verdict":"Conditional","reason":"Species-specific aquarium observations are promising, but important long-term care and breeding details remain unverified."},"reproduction":{"breedingConditions":"No repeatable home-aquarium breeding protocol was established.","eggsOrYoung":"Species-specific larval and juvenile rearing details remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific natural-history and aquarium sources. No universal minimum volume or fixed feeding ration is invented."},
    status: 'Researched profile — care guidance available'},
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
      summary: 'Large Indo-Pacific tapestry turban snail reaching about 9 cm; consumes hair algae, film algae and some turf algae but is less hardy than many other Turbo snails.',
      caution: 'Needs a mature, stable marine aquarium with substantial algae. Its size and strength can dislodge loose rock and coral frags; avoid unstable aquascaping.',
      sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=216382',
      batch: 90,
      references: ["https://www.reefcleaners.org/tank-cleaners/tapestry-turbo","https://www.marinespecies.org/aphia.php?p=taxdetails&id=216382"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchNotes: ["Reef Cleaners reports up to 90 mm and grazing on hair algae, film algae and some turf algae; it warns this species is less hardy and more sensitive to tank swings than other Turbo snails.","Supplement with edible filamentous macroalgae or seaweed sheets if natural algae is inadequate."],
      reviewedOn: '2027-01-01',
      researchUpdateBatch: 105,
    profile: {"identification":"Large colourful Indo-Pacific turban snail, often 6–9 cm; Reef Cleaners compares adults to a tennis ball.","origin":"Indo-Pacific.","habitat":"Rocky reef surfaces with hair, film and turf algae.","aquariumRequirements":"Mature, stable marine aquarium with substantial grazing surfaces. Less hardy than some Turbo snails; secure loose rocks and coral frags.","substrate":"Stable rockwork and hard surfaces.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"No species-specific intensity is established; provide a normal marine day-night cycle.","waterParameters":"No multi-source species-specific numeric consensus; maintain stable marine conditions.","temperature":"No reliable species-specific range reconciled.","feeding":"Consumes hair algae, film algae and some turf algae. If natural food is insufficient, provide edible filamentous macroalgae or seaweed sheets.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid pufferfish, triggerfish and shell-crushing crabs; secure loose aquascaping.","commonProblems":"Starvation in overly clean aquaria, acclimation stress and predation by snail-eating tankmates.","communitySuitability":{"verdict":"Conditional","reason":"Species-specific aquarium observations are promising, but important long-term care and breeding details remain unverified."},"reproduction":{"breedingConditions":"No repeatable home-aquarium breeding protocol was established.","eggsOrYoung":"Species-specific larval and juvenile rearing details remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific natural-history and aquarium sources. No universal minimum volume or fixed feeding ration is invented."},
    status: 'Researched profile — care guidance available'},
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
      summary: 'Small Indo-Pacific dove shell, usually about 12–19 mm, associated with seagrasses and large seaweeds in intertidal and shallow subtidal habitats.',
      caution: 'Field observations suggest grazing on fine algae, diatoms, sponges and tiny animals on seagrass blades, but do not establish a dependable aquarium diet or long-term captive suitability.',
      sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=511780',
      batch: 91,
      references: ["https://www.wildsingapore.com/wildfacts/mollusca/gastropoda/columbellidae/dotted.htm","https://www.marinespecies.org/aphia.php?p=taxdetails&id=511780"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchNotes: ["WildSingapore reports it among seagrass and Sargassum, grazing fine algae; likely diet includes diatoms, sponges and tiny animals on plant surfaces.","No species-specific captive feeding schedule, water range or long-term aquarium evidence found."],
      reviewedOn: '2027-01-01',
      researchUpdateBatch: 105,
    status: 'Research candidate — not verified for stocking advice'},

    {
      id: 'za-marine-nassarius-arcularia',
      commonName: 'Mud Snail',
      scientificName: 'Nassarius arcularia',
      category: 'Snails and molluscs',
      subcategory: 'Sand and detritus snails',
      waterTypes: ['Marine'],
      aliases: ["Nassarius arcularius","Nassarius arcularia plicatus","Nassarius arcularius plicatus","Nassa arcularia","Arcularia Mud Snail","Nassarius Mud Snail"],
      summary: "A small Indo-Pacific sand-burrowing scavenger, usually reported at 18–40 mm. It emerges when food enters the water and consumes detritus and uneaten meaty foods; it is not an algae eater.",
      caution: "Use a suitable sand bed and provide controlled portions of marine meaty foods when normal tank feeding does not leave enough. Remove leftovers. Do not rely on it to replace substrate cleaning or routine maintenance; hermit crabs may prey on it.",
      sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=140491',
      batch: 93,
      references: ["https://www.tfhmagazine.com/articles/saltwater/nassarius-arcularius","https://www.marinespecies.org/aphia.php?p=taxdetails&id=140491","https://www.ciesm.org/atlas_preview/Nassariusarculariapli.html","https://conchology.be/?family=NASSARIIDAE+NASSARIINAE&fullspecies=Nassarius+%28Nassarius%29++arcularius+plicatus&genus=Nassarius&shellID=1158&species=arcularius+plicatus&t=263"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchNotes: ["Tropical Fish Hobbyist reports 18–40 mm, buried in sand and emerging rapidly when food enters the water.","TFH lists 23–28°C, specific gravity 1.024–1.026 and pH 8.1–8.2. These are aquarium reference values, not narrow physiological limits.","Its captive diet is detritus and uneaten meaty food; it is not an algae grazer. Offer small controlled portions when natural leftovers are insufficient and remove uneaten food.","Hermit crabs may attack Nassarius snails for their shells. No fixed daily feeding frequency, measured portion size or universal minimum tank volume was established.","The Indian Ocean form called Nassarius arcularia plicatus is described by CIESM as a sand-dwelling subspecies, about 20 mm, from the intertidal zone to 24 m. CIESM marks its ecology as unknown and only notes that nassariids generally scavenge carrion or detritus; do not transfer more detailed captive claims to the subspecies without evidence."],
      profile: {"identification":"A small Indo-Pacific Nassarius snail with an elongated shell and a broad foot adapted for moving quickly over sand.","origin":"Tropical Indo-Pacific.","habitat":"Shallow intertidal mud and sand where organic matter accumulates.","aquariumRequirements":"A mature marine aquarium with a suitable sand bed for burrowing. Provide enough food for a scavenger rather than expecting it to live on algae.","substrate":"Fine to medium marine sand deep enough for the snail to bury itself and move through the surface layer.","filtration":"Stable marine water quality; remove uneaten food so scavenging does not become a source of excess waste.","lighting":"No special lighting requirement; it is often buried or more active when food is detected.","waterParameters":"Tropical Fish Hobbyist lists specific gravity 1.024–1.026 and pH 8.1–8.2.","temperature":"Tropical Fish Hobbyist lists 23–28°C.","feeding":"Scavenges detritus and uneaten meaty foods. Offer small controlled portions of suitable marine meaty food when normal tank feeding leaves too little; remove leftovers. It does not eat algae.","suitableTankmates":"Peaceful marine fish and invertebrates that will not prey on Nassarius snails.","incompatibleSpecies":"Hermit crabs may attack Nassarius snails for their shells; avoid known snail-eating predators.","commonProblems":"Starvation in an overly clean aquarium; predation by hermit crabs; and poor health if the sand bed or food supply is unsuitable.","communitySuitability":{"verdict":"Conditional","reason":"Useful as a sand-burrowing scavenger in a mature marine aquarium, provided it receives enough meaty food. It is not an algae cleaner and does not replace maintenance."},"reproduction":{"breedingConditions":"Species-specific aquarium breeding conditions were not established.","eggsOrYoung":"No dependable species-specific captive egg or larval-rearing information established.","parentalCare":"No parental care information established."},"southAfricaStatus":"","researchStatus":"Species-specific aquarium feeding, sand-burrowing behaviour, size and water-reference values are available. A fixed feeding schedule, measured portion or captive breeding protocol is not established."},
      researchUpdateBatch: 106,
      reviewedOn: "2027-01-01",
      status: 'Researched profile — care guidance available'
    },
    {
      id: 'za-marine-monetaria-moneta',
      commonName: 'Money Cowrie',
      scientificName: 'Monetaria moneta',
      category: 'Snails and molluscs',
      subcategory: 'Other marine gastropods',
      waterTypes: ['Marine'],
      aliases: ['Cypraea moneta', 'Money Cowrie Snail', 'Money Cowry', 'Cowrie Money Snail'],
      summary: 'Small Indo-Pacific money cowrie, commonly around 2–3 cm; aquarium sources describe algae, biofilm and detritus grazing, while natural-history sources also report sponge feeding.',
      caution: 'Diet may include sponges and other sessile organisms. Do not assume exclusive herbivory or universal reef safety; monitor around sponges, clams and attached invertebrates.',
      sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Monetaria+moneta',
      batch: 93,
      references: ["https://www.marinespecies.org/aphia.php?p=taxlist&tName=Monetaria+moneta","https://charterhouse-aquatics.com/products/money-cowries","https://www.abyssaquatics.co.uk/product/cowrie-money/"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchNotes: ["Aquarium references report algae/biofilm/detritus grazing, while natural-history sources also list sponge feeding.","No robust species-specific captive feeding schedule or reliable reef-safety guarantee was established."],
      researchUpdateBatch: 105,
    reviewedOn: '2027-01-01',
      profile: {"identification":"Small Indo-Pacific cowrie, commonly about 2–3 cm in aquarium references, with a smooth glossy shell.","origin":"Indo-Pacific.","habitat":"Shallow reef flats and rocky/coral-associated habitats.","aquariumRequirements":"Mature stable marine aquarium with natural grazing. Monitor around clams, sponges and sessile invertebrates because natural diet reports extend beyond algae.","substrate":"Live rock and hard surfaces with biofilm and crevices.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"No species-specific intensity is established; provide a normal marine day-night cycle.","waterParameters":"No multi-source numeric consensus; maintain stable marine salinity and alkalinity.","temperature":"No controlled species-specific range identified.","feeding":"Aquarium accounts report algae, biofilm and detritus; natural-history sources also report sponge feeding. Do not assume it is exclusively herbivorous.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid pufferfish and other shell predators; monitor around sponges, clams and coral polyps.","commonProblems":"Starvation in overly clean aquaria, acclimation stress and predation by snail-eating tankmates.","communitySuitability":{"verdict":"Conditional","reason":"Species-specific aquarium observations are promising, but important long-term care and breeding details remain unverified."},"reproduction":{"breedingConditions":"No repeatable home-aquarium breeding protocol was established.","eggsOrYoung":"Species-specific larval and juvenile rearing details remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific natural-history and aquarium sources. No universal minimum volume or fixed feeding ration is invented."},
    status: 'Research candidate — not verified for stocking advice'},
    {
      id: 'za-marine-monetaria-annulus',
      commonName: 'Ringed Money Cowrie',
      scientificName: 'Monetaria annulus',
      category: 'Snails and molluscs',
      subcategory: 'Other marine gastropods',
      waterTypes: ['Marine'],
      aliases: ['Cypraea annulus', 'Erosaria annulus', 'Gold Ring Cowrie', 'Ring Cowrie', 'Ringed Cowry'],
      summary: 'Small Indo-Pacific ring cowrie, commonly reported around 2.5–5 cm, from shallow intertidal reef areas.',
      caution: 'Aquarium sources conflict about diet and reef safety: some describe algae grazing, while Saltcorner reports feeding on small invertebrates and algae and says it is not normally collected for home aquaria. Do not assume it is reef-safe.',
      sourceUrl: 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Monetaria+annulus',
      batch: 93,
      references: ["https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2781","https://www.liveaquaria.com/products/ring-cowrie","https://www.faunamarincorals.de/en/Monetaria-annulus-Ringed-Money-Cowry/FMC-3253"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchNotes: ["Saltcorner identifies small-invertebrate and algae feeding and cautions against routine home-aquarium use; retailers variously describe herbivory and reef compatibility.","No reliable captive long-term care consensus or repeatable breeding protocol was established."],
      researchUpdateBatch: 105,
    reviewedOn: '2027-01-01',
      status: 'Research candidate — not verified for stocking advice'},
    {
      id: 'za-marine-turbo-setosus',
      commonName: 'Rough Turban Snail',
      scientificName: 'Turbo setosus',
      category: 'Snails and molluscs',
      subcategory: 'Grazing snails',
      waterTypes: ['Marine'],
      aliases: ['Rough Turban', 'Turbo Algae Snail', 'Lunatica vericulum', 'Turbo maoa'],
      summary: 'Indo-Pacific rough turban snail reaching about 8.5 cm; herbivorous and detritus-feeding on shallow reef surfaces from the intertidal zone to about 5 m.',
      caution: 'Adult size is larger than some aquarium trade listings. Do not treat a 50 L retailer suggestion as a universal minimum; plan for adult size and adequate grazing area.',
      sourceUrl: 'https://www.marinespecies.org/aphia.php?id=413432&p=taxdetails',
      batch: 93,
      references: ["https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Turbo&SpeciesName=setosus&print=&sps=","https://www.faunamarincorals.de/en/Turbo-setosus/FMC-2900"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchNotes: ["SeaLifeBase reports maximum shell length about 8.5 cm, shallow reef habitat and herbivorous/detritus-feeding ecology.","Fauna Marin lists 22–27°C and a 50 L suggestion, but those are trade recommendations and conflict with the larger SeaLifeBase adult size."],
      researchUpdateBatch: 105,
    reviewedOn: '2027-01-01',
      profile: {"identification":"Indo-Pacific rough turban snail; SeaLifeBase reports maximum shell length around 8.5 cm, larger than some trade listings.","origin":"Indo-Pacific.","habitat":"Shallow reef-associated habitat from intertidal to about 5 m.","aquariumRequirements":"Mature marine aquarium with substantial algae-covered rock. Fauna Marin suggests 50 L for offered specimens, not a universal adult minimum.","substrate":"Rock and hard reef surfaces.","filtration":"Maintain stable, well-oxygenated marine water and mature biological filtration.","lighting":"No species-specific intensity is established; provide a normal marine day-night cycle.","waterParameters":"No multi-source pH or salinity consensus; maintain stable marine conditions.","temperature":"Fauna Marin lists 22–27°C; trade guidance, not physiological tolerance.","feeding":"Herbivorous grazer and detritus feeder; Fauna Marin reports short filamentous algae. Supplement with marine algae foods if needed.","suitableTankmates":"Peaceful marine fish and invertebrates that do not prey on snails.","incompatibleSpecies":"Avoid pufferfish, triggerfish and shell-crushing crabs.","commonProblems":"Starvation in overly clean aquaria, acclimation stress and predation by snail-eating tankmates.","communitySuitability":{"verdict":"Conditional","reason":"Species-specific aquarium observations are promising, but important long-term care and breeding details remain unverified."},"reproduction":{"breedingConditions":"No repeatable home-aquarium breeding protocol was established.","eggsOrYoung":"Species-specific larval and juvenile rearing details remain unverified.","parentalCare":"No parental care is reported."},"southAfricaStatus":"","researchStatus":"Profile uses species-specific natural-history and aquarium sources. No universal minimum volume or fixed feeding ration is invented."},
    status: 'Researched profile — care guidance available'},
    {
      id: 'za-marine-astralium-calcar',
      commonName: 'Spurred Turban Snail',
      scientificName: 'Astralium calcar',
      category: 'Snails and molluscs',
      subcategory: 'Grazing snails',
      waterTypes: ['Marine'],
      aliases: ['Astraea calcar', 'Spurred Turban', 'Spiny Star Astraea'],
      summary: "An Indo-West Pacific turban snail found on rocky shores and shallow subtidal reef habitat. SeaLifeBase reports a maximum shell length around 6 cm; aquarium retailers describe it as an algae grazer.",
      caution: "A mature marine aquarium with stable conditions and established grazing surfaces is the only plausible setting. Available aquarium care is retailer-level; no validated minimum volume, fixed feeding schedule or guaranteed reef-safety claim is supported.",
      sourceUrl: 'https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4114632/',
      batch: 93,
      references: ["https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4114632/","https://sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Astralium&SpeciesName=calcar&print=&sps=","https://www.saltwaterfish.com/product-spurred-turban-snail"], 'https://tropicalfishandaquariums.com/shrimp/'],
      researchNotes: ["COPEPEDIA/WoRMS-linked records accept Astralium calcar; Astraea calcar is retained as a former combination/search alias.","SeaLifeBase reports a maximum shell length around 6 cm and shallow marine benthic habitat around 3–12 m in the Indo-West Pacific.","A specialist aquarium retailer describes it as a peaceful herbivorous grazer. Retailer claims do not establish a universal tank minimum, feeding schedule or guaranteed reef compatibility.","No reliable exact-species captive breeding, lifespan or measured feeding-rate evidence was found."],
      researchUpdateBatch: 102,
    reviewedOn: '2027-01-01',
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
      'https://www.fishi-pedia.com/molluscs/type/escargot',
      'https://commons.wikimedia.org/wiki/File:Neritina_pulligera.jpg',
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'The species is recorded from shallow coastal streams along Mozambique and KwaZulu-Natal as far south as Durban. Its shell is dark with a usually orange inner aperture band; reported size reaches about 22.5 × 29.9 mm.',
      'Fishipedia lists N. pulligera at about 2.3 cm and describes it as a freshwater grazer living alone or in groups. Its habitat page gives natural-environment values of 18–30°C and pH 7–8.5; these are habitat context, not a validated captive-care consensus. The page also describes vegetation, roots, rocks and shallow water.',
      'A secondary aquarium account describes a peaceful algae-grazing nerite and gives broad captive ranges of 18–30°C and pH 6.8–7.2. These values are single-source guidance, not a multi-source consensus.',
      'A South African retailer lists Military Helmet Nerite Snail under the exact scientific name Neritina pulligera. This supports local trade presence, not captive breeding or current stock availability.',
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
    ,
      'https://tropicalfishandaquariums.com/snails/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'The former combination Neritina natalensis is recorded from coastal lowlands of Mozambique and KwaZulu-Natal southwards to the Umzimkulu River. Current taxonomic usage is Vittina natalensis; Neritina natalensis is retained as a searchable former combination.',
      'Cautious aquarium guidance gives approximately 2–3 cm, 22–26°C and pH 7–8, but reliable species-specific long-term care and breeding information is limited and some guidance is extrapolated from related nerites.',
      'A South African shop lists Zebra Nerite under the former name Neritina natalensis, matching the accepted combination Vittina natalensis. Separate assorted nerite products remain mixed-species listings and must not be used as proof of a particular taxon.',
      'The 2020 NEMBA List 9 of invasive freshwater invertebrates was checked by accepted name and former combination; neither is listed. This is not blanket legal clearance.',
      'Tropical Fish & Aquariums lists Zebra Nerite (Vittina natalensis) at 1.3–2.5 cm, 22–26°C and pH 7.0–8.2, with a 5 US gallon editorial starting estimate. Its guide says nerite eggs do not hatch in freshwater. Treat the size and adult-water values as a useful cross-check; the larval salinity claim is group-level and does not by itself establish a species-specific breeding protocol for V. natalensis.',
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
    ,
      'https://tropicalfishandaquariums.com/snails/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'A South African shop lists Assorted Apple Snails under Pomacea diffusa and reports an adult size of 5–7 cm, temperature 18–28°C, pH 7–8 and egg laying above the waterline. The page was out of stock when checked; it is evidence of a South African shop listing, not current stock.',
      'South African freshwater mollusc research says Pomacea and Marisa were imported through the aquarium trade. It notes that the genera were then confined to artificial environments but had potential to invade natural waters in southern Africa.',
      'A 2025 ecological risk screening summary cites Appleton and Miranda (2015) for Pomacea diffusa as introduced but not invasive in South Africa. This species-specific report is not a legal clearance and does not negate the genus-level warning.',
      'The official NEMBA 2020 List 9 of invasive freshwater invertebrates was checked; Pomacea diffusa is not among the 12 listed taxa. The absence of a listing does not prove that import, trade or home keeping is permitted.',
      'Do not confuse Pomacea diffusa with other apple snails, including invasive Pomacea species. Shop stock must be identified at species level; generic Golden Apple Snail labels are not sufficient.',
      'Tropical Fish & Aquariums lists Mystery Snail (Pomacea diffusa) at 4–5 cm, 20–26°C and pH 7.0–8.0, with separate sexes and egg clutches laid above the waterline. These are useful species-level comparison values. The same page also has a separate generic Pomacea Apple Snail row; do not merge that genus-level entry or its larger plant-eating species into P. diffusa.',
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
    ,
      'https://tropicalfishandaquariums.com/snails/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'South African freshwater records show the species across much of the eastern side of the country, with records extending from Limpopo through KwaZulu-Natal toward the Eastern Cape. It is indigenous in parts of South Africa, although some isolated records may represent movement beyond its usual range.',
      'The species reaches about 45 mm shell height. It is predominantly parthenogenetic and ovoviviparous; females carry developing young and release small live juveniles. Population growth can be rapid when food is abundant.',
      'It spends much of the day buried in loose substrate and emerges to feed, especially at night. Aquarium husbandry accounts describe detritus, biofilm and leftover food as the main food sources. Its burrowing can disturb compacted substrate, but it should not be sold as a dedicated algae eater.',
      'A South African hobbyist breeder lists the exact scientific name Melanoides tuberculata and showed 290 available on the review date; collection-only terms were displayed. This confirms a local breeder listing, not the origin of broodstock or a permanent stock guarantee.',
      'Pre-add legal screen: the AA legal-exclusion register and NEMBA 2020 List 9 were checked. Melanoides tuberculata is not among the 12 List 9 taxa; Quilted Melania, Tarebia granifera, is listed separately and must not be confused with this species. Absence from List 9 is not blanket legal clearance.',
      'The current CITES Appendices (valid from 5 March 2026) and the official CITES Checklist were searched for Melanoides tuberculata, the older spelling Melanoides tuberculatus and the family Thiaridae. No exact species or applicable higher-taxon listing was identified. CITES is an international-trade screen, not South African home-keeping permission.',
      'Tropical Fish & Aquariums lists Malaysian Trumpet Snail (Melanoides tuberculata) at 2–3 cm, 21–28°C and pH 7.0–8.0, and confirms its burrowing and livebearing habits. This is a typical aquarium-size estimate; the WRC record reports shells can reach about 45 mm. Keep its freshwater primary category and brackish compatibility note distinct; do not create a duplicate brackish entry.',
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
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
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
    caution: 'Research-only candidate, not a stocking approval. South African shops list this species by name. Adults are usually around 2–3 cm; one South African listing gives 1–2 cm sale size. Aquarium guidance commonly falls around 20–28°C and pH 6.5–8.0, but these are broad retailer ranges, not a verified multi-source optimum. It eats soft algae, biofilm, leftover food and decaying plant matter; excess feeding can drive population growth. It lays egg masses. Although cross-fertilisation is the usual reproductive route, self-fertilisation has been observed and can produce viable offspring in some strains; success varies, so do not assume a lone snail cannot reproduce. It is an introduced North American species recorded in South Africa through the aquarium trade. Prevent escape and never release aquarium snails, eggs, plants or water into natural waters.',
    sourceUrl: 'https://nathab.co.za/product/ramshorn-snail/',
    batch: 99,
    references: [
      'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=129831',
      'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-182-02.pdf#page=105',
      'https://www.scielo.br/j/mioc/a/BWyvX7nGR8w8NZD8hfFhn6k/?lang=en',
      'https://bioone.org/journals/African-Invertebrates/volume-56/issue-1/afin.056.0102/Two-Asian-Freshwater-Snails-Newly-Introduced-into-South-Africa-and/10.5733/afin.056.0102.pdf',
      'https://onlinelibrary.wiley.com/doi/10.1111/aje.70146',
      'https://nathab.co.za/product/ramshorn-snail/',
      'https://valleyaquariums.co.za/product/ramshorn-snail/',
      'https://www.iucngisd.org/gisd/pdf.php?sc=1920#page=1'
    ,
      'https://tropicalfishandaquariums.com/snails/'], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'NCBI Taxonomy lists Planorbella duryi as the current species name and Helisoma duryi as a homotypic synonym. The Water Research Commission Freshwater Invertebrate Guide 6 treats Helisoma duryi as an alien species introduced into southern Africa via the aquarium industry; the former name is therefore retained as a searchable alias.',
      'Nathab identifies its Ramshorn Snail as Planorbella duryi and showed stock during this review. Valley Aquariums separately lists Ramshorn Snails but only identifies them as freshwater Planorbidae, so that second listing supports the general trade presence, not species identity.',
      'The Water Research Commission describes Helisoma duryi as rare in natural wetland systems despite being common in aquaria and ornamental ponds. A 1988 experimental study found self-fertilisation in isolated Helisoma duryi, with viable egg production varying markedly between strains and individuals. Therefore, do not state that a single snail is incapable of reproducing; the likelihood and success are variable.',
      'A 2015 South African study of introduced freshwater snails classifies Helisoma duryi as established but not invasive in South Africa. A 2025 KwaZulu-Natal natural-history collections study also identifies Planorbella duryi as non-invasive in its KZN records. These findings do not remove the need to prevent escape or release.',
      'The IUCN Global Invasive Species Database records alien-range information for Planorbella duryi in southern Africa, while its entry does not provide a detailed risk assessment. This is treated as an additional alien-range signal, not proof that the species is invasive in South Africa.',
      'Tropical Fish & Aquariums lists Ramshorn Snail (Planorbella duryi) at 1.2–2.5 cm, 21–26°C and pH 7.0–8.0. It describes red, pink and blue shell forms as colour variants and reports free breeding. Keep these colour forms under one species profile; the 5 US gallon figure is an editorial starting estimate, not a universal stocking minimum.',
    ],
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice'
  },

  ).map(candidate => candidate).filter(candidate => candidate.id !== 'cambarellus-diminutus').concat(FRESHWATER_FISH_RESEARCH_CANDIDATES_84, FRESHWATER_FISH_RESEARCH_CANDIDATES_90, FRESHWATER_FISH_RESEARCH_CANDIDATES_91, FRESHWATER_FISH_RESEARCH_CANDIDATES_92, FRESHWATER_FISH_RESEARCH_CANDIDATES_93, FRESHWATER_FISH_RESEARCH_CANDIDATES_95, FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_97, FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_101, FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_102, FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_103, FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_104, FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_105, FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_106, FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_107, ...MARINE_MOLLUSC_RESEARCH_CANDIDATES_94, ...MARINE_ANEMONE_RESEARCH_CANDIDATES_106, ...MARINE_CORAL_RESEARCH_CANDIDATES_107,
  ...MARINE_CRUSTACEAN_RESEARCH_CANDIDATES_110,
  ...MARINE_ECHINODERM_RESEARCH_CANDIDATES_110,
  ...MARINE_CORAL_RESEARCH_CANDIDATES_108,
  {
    id: 'za-marine-rochia-nilotica',
    commonName: 'Nile topsnail (Commercial Trochus)',
    scientificName: 'Rochia nilotica',
    category: 'Snails and molluscs',
    subcategory: 'Reef-associated snails',
    waterTypes: ['Marine'],
    aliases: ['Trochus niloticus', 'Tectus niloticus', 'Nile trochus', 'Commercial trochus', 'Pearly top shell', 'Trochus flammeus', 'Trochus montebelloensis', 'Trochus zebra'],
    summary: 'A large Indo-Pacific marine topshell that grazes algal films, turf algae and diatoms from rock and glass. Captive-raised specimens are produced commercially.',
    caution: 'Plan for the adult, not the small shop size: the shell can reach about 10–15 cm. It needs a mature aquarium with ample natural grazing and securely fixed rockwork and coral frags. Avoid nano tanks and do not apply small Trochus-snail stocking ratios.',
    sourceUrl: 'https://www.marinespecies.org/aphia.php?id=1251282&p=taxdetails',
    batch: 101,
    references: [
      'https://www.marinespecies.org/aphia.php?id=1251282&p=taxdetails',
      'https://www.cmar.csiro.au/data/caab/taxon_report.cfm?caab_code=24046001',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2766',
      'https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23',
      'https://www.reefcleaners.org/bad-snails',
      'https://www.aquariumarcanum.com/species/trochus-snail/',
      'https://www.fishi-pedia.com/molluscs/rochia-nilotica',
      'https://www.fishi-pedia.com/molluscs',
      'https://www.orafarm.com/product/trochus-snail/',
      'https://en.reeflex.net/tiere/13066_Rochia_nilotica.htm',
      'https://www.sealifebase.org/summary/Rochia-nilotica',
      'https://www.interaquaristik.de/Riesen-Kreiselschnecke-Rochia-nilotica/AKI02179',
      'https://www.communitycorals.net/product/tectus-niloticus-rochia-nilotica-large-cone-snail/',
      'https://lifg.australian.museum/Group.html?groupId=eRfbHYfn&hierarchyId=PVWrQCLG'
    ], 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'WoRMS accepts Rochia nilotica (Linnaeus, 1767), AphiaID 1251282. Trochus niloticus and Tectus niloticus are former combinations; Rochia niloticus is an incorrect gender agreement. These names are aliases under one record, not separate species.',
      'CSIRO CAAB and SeaLifeBase support the Indo-West Pacific marine identity and report a large adult shell, with maximum size around 15 cm. Australian Museum field-guide material records specimens up to 15 cm and reef-crest habitat.',
      'Fishipedia reports a saltwater mollusc, 11–15 cm, algae-eating, and occurring in shallow tropical waters. Its page states that the sheet is still being prepared, so it is supporting identity, habitat, size and broad diet rather than detailed aquarium parameters.',
      'Natural habitat includes shallow reef flats, reef crests and slopes, rocky or coral-rubble surfaces and algal zones, generally from the intertidal to about 20 m. The animal grazes algal films, turf algae, diatoms and other surface growth; SeaLifeBase and Reeflex also mention detritus.',
      'Aquarium temperature evidence is not identical across sources. Saltcorner gives 22–28°C, Interaquaristik gives about 24–27°C, Reeflex gives 26.3–29.3°C, and Fishipedia lists 26–29°C as natural habitat temperature. A practical 26–28°C range is the overlap of the warmer species-specific sources, not a measured physiological limit.',
      'Saltcorner gives pH 8.0–8.4 and specific gravity 1.023–1.025. Interaquaristik independently gives pH 8.0–8.4 and specific gravity about 1.023–1.026. Keep salinity stable and acclimatise slowly because Saltcorner specifically warns that this shallow-water species is sensitive to salinity changes.',
      'Saltcorner reports a 30 US gallon minimum, while CommunityCorals recommends about 500 L for a large adult. These are trade recommendations rather than a controlled minimum-volume study. The profile therefore does not publish a universal minimum: use a mature, spacious marine aquarium with abundant grazing surfaces and stable, secured rockwork.',
      'Feeding: allow continuous access to natural film algae, diatoms and turf growth on hard surfaces. If grazing is insufficient, supplement with dried seaweed/nori or an algae-based vegetable tablet food. No reliable species-specific fixed feeding frequency or portion size was found; check body condition and grazing availability rather than adding food on an arbitrary schedule.',
      'Saltcorner and Reef Cleaners warn that large adults can act as bulldozers and dislodge small coral frags or unsecured rockwork. Reef Cleaners describes adults as suitable only for very large aquariums with stable structures. It is a grazer, not a predator of healthy corals, but its size and weight create a physical disturbance risk.',
      'Tankmates should be peaceful marine species that do not prey on snails. Avoid triggerfish, pufferfish, snail-eating wrasses and shell-crushing crabs; monitor hermit crabs because they may attack snails for shells. Its reef suitability is conditional on secure aquascaping and appropriate tankmates.',
      'ORA directly confirms captive-raised Rochia nilotica at its Marshall Islands mariculture facility. Reeflex has conflicting wording: its summary says no successful captive-keeping reports, while its later breeding section says offspring are possible. The direct hatchery statement from ORA confirms commercial captive production; a detailed home-aquarium spawning and larval-rearing protocol remains unverified.',
      'Aquarium Arcanum provides useful general trochus care, but its page combines several species and trade forms and gives a 38 L minimum that cannot safely be applied to the 10–15 cm commercial top shell. Its small-tank value and broad 22–26°C range are therefore not used as species-specific recommendations.',
      'No exact live-animal photograph with independently cleared reuse rights was attached. Image discovery remains separate from the completed husbandry profile.'
    ],
    profile: {
      identification: 'A large, heavy, top-shaped marine snail with a thick conical shell, commonly marked with irregular reddish-brown bands or mottling. The shell can reach about 10–15 cm. It is sold under the trade name Commercial Trochus and older names including Trochus niloticus and Tectus niloticus.',
      origin: 'Tropical Indo-West Pacific, from the western Indian Ocean through the tropical Pacific. It has also been introduced to some Pacific island locations for shell culture.',
      habitat: 'Shallow tropical reef flats, exposed reef crests, reef slopes and rocky or coral-rubble surfaces with algal growth. Records are mainly from the intertidal and shallow subtidal to about 20 m.',
      aquariumRequirements: 'Marine only. Keep in a mature, stable aquarium with abundant algae-covered rock and glass, open grazing surfaces and firmly secured rockwork and coral frags. Its adult size and weight make it unsuitable for nano aquariums. No universal minimum volume is published because trade recommendations differ substantially; choose a spacious system that can accommodate a 10–15 cm animal and its movement.',
      substrate: 'Provide stable rock and hard surfaces for grazing. It occurs naturally on rocky reef and coral rubble and may also be found over sandy reef areas; a special sand depth is not required by the available aquarium sources.',
      filtration: 'Maintain stable, well-filtered marine water with good circulation and mature biological filtration. No unique filtration specification for this species was established.',
      lighting: 'No species-specific lighting requirement was verified. Provide normal lighting appropriate to the reef or marine system and maintain sufficient algal growth on grazing surfaces.',
      waterParameters: 'Specific gravity about 1.023–1.025; pH 8.0–8.4. Keep salinity stable and avoid abrupt changes. No dependable species-specific GH or KH target was found.',
      temperature: '26–28°C is a practical warm-water target based on the warmer overlapping species-specific habitat and aquarium references. Published values vary; do not treat this as a narrow physiological limit.',
      feeding: 'A continuous grazer of film algae, diatoms and turf algae on rock and glass. If natural grazing is limited, offer dried seaweed/nori or an algae-based vegetable tablet. Keep grazing surfaces available; supplement when natural growth is insufficient and remove uneaten food. No fixed daily frequency or measured portion size is established for this species.',
      suitableTankmates: 'Peaceful marine fish and reef invertebrates that do not eat snails. Other non-predatory grazing snails may coexist if the aquarium has enough food and space.',
      incompatibleSpecies: 'Avoid triggerfish, pufferfish, snail-eating wrasses and shell-crushing crabs. Watch hermit crabs that may kill snails for their shells. Large individuals can knock over loose coral frags or disturb unsecured rockwork.',
      commonProblems: 'Starvation in a new or overly clean aquarium with too little algae; stress from rapid salinity changes; injury or entrapment if heavy rockwork is unstable; and damage caused by overturning loose coral frags. Although it can right itself when overturned, do not rely on this to compensate for poor aquascaping.',
      communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a mature, spacious marine aquarium with enough natural grazing, stable salinity, secure rockwork and non-predatory tankmates. Not suitable for nano tanks or unstable aquascapes. It is generally a grazer, but its large heavy shell can physically disturb corals and rockwork.' },
      reproduction: {
        breedingConditions: 'Separate sexes release eggs and sperm into the water during spawning. Commercial captive production is confirmed by ORA, but a complete, repeatable home-aquarium spawning and larval-rearing protocol was not verified.',
        eggsOrYoung: 'Eggs develop into free-swimming marine larvae before settling and becoming small snails. Larval stages are planktonic and vulnerable to filtration and predation.',
        parentalCare: 'No parental care is reported; development is external and planktonic.'
      },
      southAfricaStatus: '',
      researchStatus: 'Husbandry profile completed from species-specific aquarium, hatchery and natural-history sources. Main unresolved points: no controlled universal minimum tank volume, no fixed feeding frequency/portion, and no complete home-breeding protocol. Do not apply small banded-Trochus care values to this large species.'
    },
    reviewedOn: '2027-01-01',
    status: 'Researched profile — care guidance available'
  }) as CatalogueResearchCandidate[]).filter(candidate => !!candidate && !['hyphessobrycon-flammeus', 'hyphessobrycon-erythrostigma', 'pareutropius-buffei', 'ambastaia-sidthimunki', 'sewellia-lineolata', 'yaoshania-pachychilus'].includes(candidate.id))
  .map(candidate => {
    const crossCheck = TFA_INVERTEBRATE_CROSSCHECKS[candidate.id];
    const categoryText = `${candidate.category ?? ''} ${candidate.subcategory ?? ''}`;
    const isInvertebrateCandidate = /shrimp|snail|mollusc|mollusk|crab|crayfish|clam|invertebrate|crustacean/i.test(categoryText);
    if (!crossCheck && !isInvertebrateCandidate) return candidate;
    const references = candidate.references ?? [];
    const researchNotes = candidate.researchNotes ?? [];
    const hasSpeciesGroupNote = researchNotes.some(note => note.startsWith('TFA group cross-check:'));
    const hasBaselineNote = researchNotes.some(note => note.startsWith('TFA invertebrate baseline:'));
    const baselineUrl = 'https://tropicalfishandaquariums.com/invertebrates/';
    const baselineNotes = [
      'Cycle the aquarium fully before adding invertebrates; ammonia and nitrite must remain at zero. Stability matters more than chasing a single pH value, and new arrivals should be drip-acclimated gradually to reduce osmotic shock.',
      'Check GH and KH for the species. Shrimp and crabs need calcium and magnesium for successful moulting, while snails need sufficient calcium for shell growth; very soft water can contribute to failed moults and shell erosion.',
      'Avoid copper-based fish medications, algaecides and plant treatments in invertebrate systems. Check active ingredients before dosing and treat fish separately when the treatment is not invert-safe.',
      'Match feeding to the animal: grazers need established biofilm and algae; filter-feeders need fine suspended foods and suitable current; scavengers and predators need species-appropriate sinking foods. Feed small measured amounts and remove leftovers.',
      'Compatibility is not guaranteed by adult size alone. Fish may eat shrimplets, puffers and many loaches or cichlids may eat snails, and crabs or crayfish can catch slow bottom-dwelling fish. Keep secure lids and species-appropriate refuges.'
    ];
    const additions = [
      ...(crossCheck && !hasSpeciesGroupNote ? crossCheck.notes.map(note => 'TFA group cross-check: ' + note) : []),
      ...(isInvertebrateCandidate && !hasBaselineNote ? baselineNotes.map(note => 'TFA invertebrate baseline: ' + note) : [])
    ];
    const nextReferences = [...references];
    if (crossCheck && !nextReferences.includes(crossCheck.url)) nextReferences.push(crossCheck.url);
    if (isInvertebrateCandidate && !nextReferences.includes(baselineUrl)) nextReferences.push(baselineUrl);
    return {
      ...candidate,
      references: nextReferences,
      researchNotes: [...researchNotes, ...additions]
    };
  });

// Promoted into the canonical fish register and full research profiles; do not show duplicate research-candidate cards.
export const PROMOTED_FISH_CANDIDATE_IDS = ['hyphessobrycon-flammeus', 'hyphessobrycon-erythrostigma'] as const;
