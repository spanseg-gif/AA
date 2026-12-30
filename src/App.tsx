import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { GENERATED_CATALOGUE_IMAGES } from './data/generated-catalogue-images';
import { FISH_RESEARCH_PROFILES } from './data/fish-research-profiles';
import researchImageCandidates from './data/research-image-candidates.json';
import FishPhotoUploadPanel from './components/FishPhotoUploadPanel';
import FishAdditionalPhotoGallery from './components/FishAdditionalPhotoGallery';
import {
  Fish, Leaf, Search, Shell, Waves, ChevronRight, Droplets,
  Menu, X, Sparkles, FlaskConical, AlertCircle, ArrowLeft, HeartPulse,
  Utensils, BookOpen, Layers3,
} from 'lucide-react';
import {
  CHEMISTRY_TOPICS, CHEMISTRY_DIRECTORY, WATER_TYPE_LABELS,
  WATER_TYPE_CATEGORIES, type WaterType, FISH_PREVIEW_RECORDS,
  CATALOGUE_RESEARCH_CANDIDATES,
  type AquariumProductPreview, type CanonicalCatalogueRecord, TREATMENT_GUIDES, FOOD_GUIDES, FEEDING_GUILDS,
  LEARNING_SOURCES, getCatalogueRecords, AQUARIUM_CATALOG as BASE_AQUARIUM_CATALOG, FISH_CATALOGUE_RECORDS as BASE_FISH_CATALOGUE_RECORDS, PLANT_PREVIEW_RECORDS, PLANT_LEGAL_REVIEW_RECORDS,
} from './data/aquarium-catalog';
import MyAquarium from './components/MyAquarium';
import CompatibilityAssessment from './components/CompatibilityAssessment';
import AquaticPlantHealth from './components/AquaticPlantHealth';
import FaultFinding from './components/FaultFinding';
import { useAuth } from './auth/AuthContext';
import { FISH_APPEARANCE_PROFILES, type FishAppearancePhoto } from './data/fish-appearance-profiles';
import AuthPanel from './components/AuthPanel';
import ImageSearchPanel from './components/ImageSearchPanel';
import { supabase } from './auth/supabase';
import batch001Markdown from '../research/catalogue/master-intake/batch-001-organism-information.md?raw';
import batch002Markdown from '../research/catalogue/master-intake/batch-002-organism-information.md?raw';

type TankFish = { id: string; name: string; quantity: number; group?: string; catalogueId?: string; scientificName?: string; catalogueStatus?: string };
type Tank = { id: string; name: string; waterType: string; volume: string; length?: string; width?: string; height?: string; fish: TankFish[]; plants?: string; plantEntries?: {id:string;name:string;scientificName?:string;catalogueId?:string;catalogueStatus?:string;quantity?:number;notes?:string}[]; equipment?: string; readings?: string; treatments?: string; history?: string; parameters?:Record<string,string> };
const agassizDwarfCichlidImage = researchImageCandidates['apistogramma-agassizii'];
const agassizDwarfCichlidAddition = {
  id: 'apistogramma-agassizii',
  domain: 'Organisms',
  kind: 'species',
  mainCategory: 'Fish',
  categoryId: 'fish',
  subcategory: 'Cichlids',
  commonName: "Agassiz's dwarf cichlid",
  scientificName: 'Apistogramma agassizii',
  aliases: ['Agassiz dwarf cichlid', 'Geophagus agassizii', 'Apistogramma parva'],
  waterTypes: ['Freshwater'],
  waterTypeAssignmentPending: false,
  imageUrl: agassizDwarfCichlidImage.imageUrl,
  imageSourceUrl: agassizDwarfCichlidImage.imageSourceUrl,
  imageCredit: agassizDwarfCichlidImage.imageCredit,
  imageLicense: agassizDwarfCichlidImage.imageLicense,
  imageStatus: agassizDwarfCichlidImage.imageStatus,
  imageMatchType: agassizDwarfCichlidImage.imageMatchType,
  imageTargetScientificName: agassizDwarfCichlidImage.imageTargetScientificName,
  imageReviewedAt: agassizDwarfCichlidImage.imageReviewedAt,
  imageNotes: agassizDwarfCichlidImage.imageNotes,
  summary: 'Amazon-basin dwarf cichlid associated with slow tributaries, creeks and leaf-litter habitats. Locality forms vary and should retain their provenance.',
  caution: 'Adult-size references differ by measurement and source. Captive-bred and wild locality forms can have different water requirements; confirm origin before applying a narrow water target.',
  status: 'researched-draft',
  researchProfile: FISH_RESEARCH_PROFILES['apistogramma-agassizii'],
} as unknown as CanonicalCatalogueRecord;
const AQUARIUM_CATALOG: CanonicalCatalogueRecord[] = [
  ...BASE_AQUARIUM_CATALOG.filter(record => record.id !== 'apistogramma-agassizii'),
  agassizDwarfCichlidAddition,
];
const FISH_CATALOGUE_RECORDS: CanonicalCatalogueRecord[] = [
  ...BASE_FISH_CATALOGUE_RECORDS.filter(record => record.id !== 'apistogramma-agassizii'),
  agassizDwarfCichlidAddition,
];
const SELECTABLE_CATALOGUE_ORGANISMS = AQUARIUM_CATALOG.filter(record => record.status !== 'legal-review' && (record.mainCategory !== 'Fish' || record.status === 'published') && (record.kind === 'species' || record.kind === 'research-candidate' || record.kind === 'plant')).sort((a,b) => a.commonName.localeCompare(b.commonName));
type Page = 'Home' | 'Project Progress' | 'Research Library' | 'Fresh Water' | 'Marine Water' | 'Brackish Water' | 'Chemistry' | 'Food' | 'AI Search' | 'My Aquarium' | 'Beginner Tank' | 'Fault Finding' | 'Plant Health' | 'Compatibility Checker';
const primaryPages: { name: Page; icon: typeof Fish; description: string }[] = [
  { name: 'Fresh Water', icon: Waves, description: 'Explore freshwater fish, crustaceans, snails, plants and other life.' },
  { name: 'Marine Water', icon: Fish, description: 'Explore marine fish, reef life, corals, anemones and invertebrates.' },
  { name: 'Brackish Water', icon: Droplets, description: 'Explore organisms verified for brackish environments.' },
  { name: 'Chemistry', icon: FlaskConical, description: 'Understand water parameters, testing and aquarium chemistry.' },
  { name: 'Food', icon: Utensils, description: 'Explore food types and species-specific feeding guidance.' },
];
const pageWater: Partial<Record<Page, WaterType>> = {
  'Fresh Water': 'Freshwater',
  'Marine Water': 'Marine',
  'Brackish Water': 'Brackish',
};




function ProductPreviewCard({ product }: { product: AquariumProductPreview }) {
  return (
    <article className="product-preview-card">
      <div className="product-preview-image" aria-label={`${product.name} image reference`}>
        {product.imageUrl && <img src={product.imageUrl} alt={`${product.brand} ${product.name} product packaging reference`} loading="lazy" onError={event => { event.currentTarget.style.display = 'none'; const fallback = event.currentTarget.parentElement?.querySelector('.product-brand-fallback') as HTMLElement | null; if (fallback) fallback.style.display = 'block'; }} />}<span className="product-brand-fallback" style={{ display: product.imageUrl ? 'none' : 'block' }}>{product.brand}</span>
      </div>
      <div className="product-preview-copy">
        <span className="product-brand-label">{product.brand} · Educational product reference</span>
        <strong>{product.name}</strong>
        <p>{product.purpose}</p>
        <small><b>For:</b> {product.suitableFor}</small>
        {product.dosingNote && <small className="product-dose-note"><b>Label guidance:</b> {product.dosingNote}</small>}
        <small className="product-evidence-note">Reference checked {product.lastChecked}. No retailer link or sales relationship is provided.</small>
        <small className="product-image-rights">{product.imageRights}</small>
      </div>
    </article>
  );
}


function displayOriginalResearch(value: string) {
  return value
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1')
    .replace(/https?:\/\/[^\s)]+/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function CandidateSpeciesPhoto({ candidate }: { candidate: (typeof CATALOGUE_RESEARCH_CANDIDATES)[number] }) {
  const [failed, setFailed] = useState(false);
  const hasImageDetails = Boolean(candidate.imageUrl && candidate.imageSourceUrl && candidate.imageCredit && candidate.imageLicense);
  const cleared = candidate.imageStatus === 'cleared' && hasImageDetails;
  const licenceRecorded = /^(CC0 1\.0|CC BY(?:-SA)?(?: \d+(?:\.\d+)?)?|Creative Commons Attribution|Public domain(?:\s|$)|No rights reserved(?:\s|$))/i.test(candidate.imageLicense || '')
    && !/not established|not yet|pending|to confirm|permission/i.test(candidate.imageLicense || '');
  const reviewCandidate = candidate.imageStatus === 'needs_review' && hasImageDetails && licenceRecorded;
  const aiGeneratedPending = candidate.imageStatus === 'generated_ai_pending_visual_review' && Boolean(candidate.imageUrl);
  const aiGeneratedConfirmed = candidate.imageStatus === 'generated_ai_user_confirmed_exact' && Boolean(candidate.imageUrl);
  const ownerConfirmedExact = candidate.imageStatus === 'user_confirmed_exact' && Boolean(candidate.imageUrl);
  const showImage = cleared || reviewCandidate || aiGeneratedPending || aiGeneratedConfirmed || ownerConfirmedExact;
  const hasHttpSource = (candidate.imageSourceUrl || '').startsWith('http://') || (candidate.imageSourceUrl || '').startsWith('https://');

  return (
    <div className="candidate-research-photo" id={'species-photo-' + candidate.id}>
      {showImage && !failed
        ? <><img src={candidate.imageUrl} alt={candidate.commonName + ' (' + candidate.scientificName + ')'} loading="lazy" onError={() => setFailed(true)} /><small>{cleared ? 'Image' : aiGeneratedConfirmed ? 'AI-generated image · exact fish match confirmed by AA owner' : ownerConfirmedExact ? 'Exact fish match confirmed by AA owner' : aiGeneratedPending ? 'AI-generated image · visual review pending' : 'Image candidate · visual identity review pending'}: {candidate.imageCredit}{candidate.imageLicense ? ' · ' + candidate.imageLicense : ''}{hasHttpSource && <> · <a href={candidate.imageSourceUrl} target="_blank" rel="noreferrer">Source and licence</a></>}</small></>
        : <div className="candidate-photo-pending" role="img" aria-label={'No cleared photograph currently available for ' + candidate.commonName}>{failed ? 'Image unavailable' : 'Photo coming soon'}</div>}
    </div>
  );
}

function isCatalogueRecordVisibleInWaterType(record: CanonicalCatalogueRecord, waterType: WaterType | null) {
  if (!waterType) return false;
  // A fish may have secondary habitat records, but it should have one clear
  // primary browsing home unless a future reviewed mapping says otherwise.
  if (record.primaryWaterType) return record.primaryWaterType === waterType;
  if (record.waterTypes.includes(waterType)) return true;
  return record.mainCategory === 'Fish' && record.waterTypeAssignmentPending === true && waterType === 'Freshwater';
}

function fishDirectoryCountLabel(records: CanonicalCatalogueRecord[]) {
  const pending = records.filter(record => record.mainCategory === 'Fish' && record.waterTypeAssignmentPending === true).length;
  const assigned = records.length - pending;
  return pending > 0
    ? `${records.length} visible · ${assigned} assigned · ${pending} to confirm`
    : `${records.length} fish listings`;
}

const CatalogueImageOverridesContext = createContext<Record<string, CatalogueImageOverride>>({});

type CatalogueImageOverride = {
  fish_id: string;
  common_name: string;
  public_url: string;
  attribution: string;
  source_url: string | null;
  licence_name: string;
  licence_url: string | null;
  image_kind: 'ai_generated' | 'photograph';
  match_type: 'exact' | 'lookalike';
  notes: string | null;
  sync_status: 'pending' | 'synced' | 'failed';
};

function withImageOverride(record: CanonicalCatalogueRecord, override?: CatalogueImageOverride): CanonicalCatalogueRecord & { imageNotes?: string; imageStatus?: string } {
  if (override) {
    const imageStatus = override.match_type === 'exact'
      ? override.image_kind === 'ai_generated' ? 'generated_ai_user_confirmed_exact' : 'user_confirmed_exact'
      : override.image_kind === 'ai_generated' ? 'generated_ai_pending_visual_review' : 'lookalike_pending_authorisation';
    return {
      ...record,
      imageUrl: override.public_url,
      imageSourceUrl: override.source_url || '',
      imageCredit: override.attribution,
      imageLicense: override.licence_name,
      imageStatus,
      imageNotes: override.notes || '',
    } as CanonicalCatalogueRecord & { imageNotes?: string; imageStatus?: string };
  }

  const generatedImage = GENERATED_CATALOGUE_IMAGES[record.id]
    || (/^farlowella(?:\s|$)/i.test(record.scientificName || '') ? GENERATED_CATALOGUE_IMAGES['farlowella-genus'] : undefined);
  if (generatedImage) {
    return { ...record, ...generatedImage } as CanonicalCatalogueRecord & { imageNotes?: string; imageStatus?: string };
  }
  return record as CanonicalCatalogueRecord & { imageNotes?: string; imageStatus?: string };
}

function FishPhotoSlot({ record, compact = false, caption }: { record: CanonicalCatalogueRecord & { imageNotes?: string; imageStatus?: string }; compact?: boolean; caption?: string }) {
  const imageOverrides = useContext(CatalogueImageOverridesContext);
  const displayRecord = withImageOverride(record, imageOverrides[record.id]);
  const { user } = useAuth();
  const isAdmin = (user?.email || '').toLowerCase() === 'spanseg@gmail.com';
  const [failed, setFailed] = useState(false);
  const [actionsOpen, setActionsOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  useEffect(() => setFailed(false), [displayRecord.imageUrl]);
  const aiGeneratedPending = displayRecord.imageStatus === 'generated_ai_pending_visual_review';
  const aiGeneratedConfirmed = displayRecord.imageStatus === 'generated_ai_user_confirmed_exact';
  const ownerConfirmedExact = displayRecord.imageStatus === 'user_confirmed_exact';
  const hasAttribution = Boolean(displayRecord.imageUrl && displayRecord.imageCredit && displayRecord.imageLicense && (displayRecord.imageSourceUrl || aiGeneratedPending || aiGeneratedConfirmed || ownerConfirmedExact));
  const cleared = displayRecord.imageStatus === 'cleared' && hasAttribution;
  const licenceRecorded = /^(CC0 1\.0|CC BY(?:-SA)?(?: \d+(?:\.\d+)?)?|Creative Commons Attribution|Public domain(?:\s|$)|No rights reserved(?:\s|$))/i.test(displayRecord.imageLicense || '')
    && !/not established|not yet|pending|to confirm|permission/i.test(displayRecord.imageLicense || '');
  const reviewCandidate = (displayRecord.imageStatus === 'needs_review' || displayRecord.imageStatus === 'lookalike_pending_authorisation') && hasAttribution && licenceRecorded;
  const lookalikeCandidate = displayRecord.imageStatus === 'lookalike_pending_authorisation';
  const lookalikeAuthorised = displayRecord.imageStatus === 'lookalike_authorised' && displayRecord.imageMatchType === 'lookalike';
  const showImage = cleared || reviewCandidate || lookalikeAuthorised || ((aiGeneratedPending || aiGeneratedConfirmed || ownerConfirmedExact) && hasAttribution);
  const notes = displayRecord.imageNotes || '';
  const lookalikeDetail = notes.split(/[.!?]/)[0].replace(/^(Lookalike only|Close lookalike|Historical illustration lookalike):\s*/i, '').trim();
  const reviewLabel = aiGeneratedConfirmed
    ? 'AI-generated illustration · exact fish match confirmed by Aquarium Adventures owner'
    : ownerConfirmedExact
      ? 'Exact fish match confirmed by Aquarium Adventures owner'
      : aiGeneratedPending
        ? 'AI-generated illustration · visual review pending (not a documentary photograph)'
        : lookalikeAuthorised
          ? 'Lookalike image · not an exact species photograph' + (compact ? '' : (lookalikeDetail ? ' — ' + lookalikeDetail : ''))
          : lookalikeCandidate
            ? 'Lookalike candidate · compare and authorise before confirmation' + (compact ? '' : (lookalikeDetail ? ' — ' + lookalikeDetail : ''))
            : reviewCandidate
              ? 'Image candidate · species identity and photo quality not yet confirmed'
              : '';
  const photoAvailable = showImage && !failed && Boolean(displayRecord.imageUrl);
  const canManage = isAdmin && !compact;
  const closeDialogs = () => { setActionsOpen(false); setUploadOpen(false); };
  const photoContent = photoAvailable ? (
    <>
      <img src={displayRecord.imageUrl} alt={displayRecord.commonName + (caption ? ' — ' + caption : '') + (reviewLabel ? ' — ' + reviewLabel : '')} loading="lazy" onError={() => setFailed(true)} />
      {!compact && reviewLabel && <small className="fish-photo-review-note">{reviewLabel}</small>}
      {!compact && caption && <small className="fish-photo-caption">{caption}</small>}
    </>
  ) : null;

  if (compact) {
    if (!photoAvailable) return null;
    return <span className="fish-photo-slot fish-photo-slot-compact" aria-label={'Photo of ' + displayRecord.commonName}>{photoContent}</span>;
  }

  if (!photoAvailable && !canManage) return <div className="fish-photo-composite"><FishAdditionalPhotoGallery record={record} hasPrimary={false} /></div>;

  return (
    <div className="fish-photo-composite">
    <div className="fish-photo-manager">
      {photoAvailable ? (
        canManage
          ? <button type="button" className="fish-photo-manage-trigger" onClick={() => setActionsOpen(true)} aria-label={'Manage photograph for ' + displayRecord.commonName}>
              {photoContent}
              <span className="fish-photo-tap-hint">Tap photo to manage</span>
            </button>
          : <div className="fish-photo-slot" aria-label={'Photo of ' + displayRecord.commonName}>{photoContent}</div>
      ) : (
        <button type="button" className="fish-photo-add-slot" onClick={() => setActionsOpen(true)}>＋ Add photo</button>
      )}

      {actionsOpen && (
        <div className="fish-photo-dialog-backdrop" role="presentation" onClick={() => setActionsOpen(false)}>
          <section className="fish-photo-action-dialog" role="dialog" aria-modal="true" aria-label={'Photo actions for ' + displayRecord.commonName} onClick={event => event.stopPropagation()}>
            <button type="button" className="fish-photo-dialog-close" onClick={() => setActionsOpen(false)} aria-label="Close">×</button>
            <h4>{displayRecord.commonName}</h4>
            <p>{photoAvailable ? 'What would you like to do with this photo?' : 'Add a photograph to this slot.'}</p>
            <button type="button" className="primary-button" onClick={() => { setActionsOpen(false); setUploadOpen(true); }}>
              {photoAvailable ? 'Replace photo' : 'Add photo'}
            </button>
            {photoAvailable && <button type="button" className="secondary-button" onClick={() => { setActionsOpen(false); window.dispatchEvent(new CustomEvent('aa-additional-photo-open', { detail: record.id })); }}>Add another photo</button>}
            <button type="button" className="secondary-button" onClick={() => setActionsOpen(false)}>Cancel</button>
          </section>
        </div>
      )}

      {uploadOpen && (
        <div className="fish-photo-dialog-backdrop" role="presentation" onClick={closeDialogs}>
          <section className="fish-photo-upload-dialog" role="dialog" aria-modal="true" aria-label={'Upload photograph for ' + displayRecord.commonName} onClick={event => event.stopPropagation()}>
            <div className="fish-photo-upload-dialog-heading">
              <strong>{photoAvailable ? 'Replace photograph' : 'Add photograph'}</strong>
              <button type="button" className="fish-photo-dialog-close" onClick={closeDialogs} aria-label="Close">×</button>
            </div>
            <FishPhotoUploadPanel record={displayRecord} />
          </section>
        </div>
      )}
    </div>
    <FishAdditionalPhotoGallery record={record} hasPrimary={photoAvailable} />
    </div>
  );
}

function FishAppearancePhotoCard({ photo }: { photo: FishAppearancePhoto }) {
  const [failed, setFailed] = useState(false);
  if (failed || !photo.url || !photo.sourceUrl || !photo.credit || !photo.license) return null;
  return (
    <figure className="fish-appearance-photo">
      <img src={photo.url} alt={photo.label} loading="lazy" onError={() => setFailed(true)} />
      <figcaption>{photo.label} · {photo.credit} · {photo.license} · <a href={photo.sourceUrl} target="_blank" rel="noreferrer">Image source</a></figcaption>
    </figure>
  );
}

function FishAppearanceDetails({ recordId }: { recordId: string }) {
  const profile = FISH_APPEARANCE_PROFILES[recordId];
  if (!profile) return null;
  const displayablePhotos = (profile.photos || []).filter(photo =>
    Boolean(photo.url && photo.sourceUrl && photo.credit && photo.license)
    && ['cleared', 'user_confirmed_exact', 'generated_ai_user_confirmed_exact', 'lookalike_authorised'].includes(photo.status)
  );
  const hasDetails = Boolean(profile.sexDifferences || profile.lifeStageNotes || profile.varietyGroups?.length || profile.specialForms?.length || profile.notes?.length || displayablePhotos.length);
  if (!hasDetails) return null;
  return (
    <section className="fish-appearance-panel">
      <h4>Appearance, sex and varieties</h4>
      {profile.sexDifferences && <div className="fish-appearance-fact"><strong>Male and female differences</strong><p>{profile.sexDifferences}</p></div>}
      {profile.lifeStageNotes && <div className="fish-appearance-fact"><strong>Life-stage identification</strong><p>{profile.lifeStageNotes}</p></div>}
      {profile.varietyGroups?.map(group => (
        <div className="fish-appearance-fact" key={group.label}>
          <strong>{group.label}</strong>
          <p>{group.examples.join(' · ')}</p>
          {group.note && <small>{group.note}</small>}
        </div>
      ))}
      {profile.specialForms?.map(form => (
        <div className="fish-appearance-fact" key={form.label}>
          <strong>{form.label}</strong>
          <p>{form.description}</p>
        </div>
      ))}
      {profile.notes?.length ? <ul className="fish-appearance-notes">{profile.notes.map((note, index) => <li key={index}>{note}</li>)}</ul> : null}
      {displayablePhotos.length > 0 && (
        <div className="fish-appearance-gallery" aria-label="Available additional photographs">
          {displayablePhotos.map(photo => <FishAppearancePhotoCard key={photo.id} photo={photo} />)}
        </div>
      )}
      {profile.sources.length > 0 && <div className="fish-appearance-sources"><strong>Appearance references</strong>{profile.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>)}</div>}
    </section>
  );
}

function candidateReferenceLabel(reference: string) {
  try { return new URL(reference).hostname.replace(/^www\./, ''); }
  catch { return reference; }
}

function CandidateResearchCard({ candidate, compact = false, onOpen }: { candidate: (typeof CATALOGUE_RESEARCH_CANDIDATES)[number]; compact?: boolean; onOpen?: () => void }) {
  if (compact) return (
    <button type="button" className="organism-card-open organism-list-row" onClick={onOpen} aria-label={`Open ${candidate.commonName} individual entry`}>
      <span><strong>{candidate.commonName}</strong></span><ChevronRight size={18}/>
    </button>
  );
  const referenceLabels = Array.from(new Set((candidate.references || []).map(candidateReferenceLabel)));
  if (candidate.category === 'Fish') return <div className="fish-detail-blank" style={{ minHeight: '65vh', background: '#fff', width: '100%' }} aria-label={'Fish profile for ' + candidate.commonName}><FishPhotoSlot record={candidate as unknown as CanonicalCatalogueRecord & { imageNotes?: string; imageStatus?: string }} /></div>;
  return (
    <article className="candidate-research-card organism-directory-card">
      <span className="candidate-status">{candidate.status || "Research candidate — review status not recorded"}</span>
      <CandidateSpeciesPhoto candidate={candidate} />
      <h3>{candidate.commonName}</h3>
      <p>{candidate.summary}</p>
      <details className="fish-dossier-details"><summary>Research and identification</summary><p><strong>Scientific name:</strong> <em>{candidate.scientificName}</em></p><small><b>Important:</b> {candidate.caution}</small>
      {candidate.category === 'Crustaceans' && candidate.waterTypes?.includes('Marine') && <small><b>South African legal status:</b> Home keeping: NOT CHECKED YET pending written DFFE clarification of Marine Living Resources Act Regulation 55(1). Importing marine ornamentals for aquarium display, including hobbyist aquaria, requires a DFFE Fisheries Management import permit. <a href="https://www.dffe.gov.za/fim_rightspermit_importsexports" target="_blank" rel="noreferrer">DFFE import guidance</a>.</small>}
      {candidate.category === 'Crustaceans' && candidate.waterTypes?.includes('Freshwater') && <small><b>South African legal status:</b> Home keeping: NOT CHECKED YET. No exact match for the accepted name was found in NEMBA List 9 (2020), but that is not a blanket permission. Import, provincial and municipal requirements remain to be checked. Do not release the crayfish or aquarium water into natural waterways.</small>}
      {candidate.profile && <section className="organism-requirements"><h4>Care and compatibility</h4><div className="organism-requirement-list">
        {[
          ['Identification', candidate.profile.identification], ['Origin', candidate.profile.origin], ['Natural habitat', candidate.profile.habitat],
          ['Aquarium requirements', candidate.profile.aquariumRequirements], ['Suitable tankmates', candidate.profile.suitableTankmates],
          ['Incompatible species', candidate.profile.incompatibleSpecies], ['Common problems', candidate.profile.commonProblems],
          ['Community suitability', candidate.profile.communitySuitability ? candidate.profile.communitySuitability.verdict + ': ' + candidate.profile.communitySuitability.reason : undefined],
          ['Breeding conditions', candidate.profile.reproduction?.breedingConditions], ['Eggs or young', candidate.profile.reproduction?.eggsOrYoung],
          ['Parental care', candidate.profile.reproduction?.parentalCare], ['Can you keep it at home?', candidate.profile.southAfricaStatus],
        ].map(([label, value]) => <div className="organism-requirement-row" key={label}><strong>{label}</strong><span>{value || 'Not yet verified — no confirmed species-specific information recorded.'}</span></div>)}
      </div></section>}
      {candidate.originalResearch && <div className="candidate-original-research">{displayOriginalResearch(candidate.originalResearch)}</div>}
      {(candidate.researchNotes?.length ?? 0) > 0 && <ul>{candidate.researchNotes?.map((note, index) => <li key={index}>{note}</li>)}</ul>}{referenceLabels.length > 0 && <p className="candidate-references"><strong>References:</strong> {referenceLabels.join(' · ')}</p>}</details>
    </article>
  );
}

type BatchResearchSection = { number: string; commonName: string; scientificName: string; body: string };
const BATCH_001_SECTIONS: BatchResearchSection[] = batch001Markdown
  .split(/(?=^## \d{2}\. )/m)
  .map(section => {
    const match = section.match(/^## (\d{2})\. (.+?) — (.+)$/m);
    if (!match) return null;
    const body = section.slice(match.index! + match[0].length).split(/^## /m)[0].trim();
    return { number: match[1], commonName: match[2], scientificName: match[3], body };
  })
  .filter((section): section is BatchResearchSection => section !== null);

const BATCH_002_SECTIONS: BatchResearchSection[] = batch002Markdown
  .split(/(?=^## \d{2}\. )/m)
  .map(section => {
    const match = section.match(/^## (\d{2})\. (.+?) — \*(.+?)\*$/m);
    if (!match) return null;
    const body = section.slice(match.index! + match[0].length).split(/^## /m)[0].trim();
    return { number: match[1], commonName: match[2], scientificName: match[3], body };
  })
  .filter((section): section is BatchResearchSection => section !== null);

function renderBatch002Line(line: string, index: number) {
  const clean = line.replace(/^- /, '').replace(/\*\*/g, '').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1').replace(/https?:\/\/[^\s)]+/g, '').trim();
  const separator = clean.indexOf(':');
  return separator > 0
    ? <p key={index}><strong>{clean.slice(0, separator + 1)}</strong>{clean.slice(separator + 1)}</p>
    : <p key={index}>{clean}</p>;
}

function ResearchBatch002() {
  const [selectedNumber, setSelectedNumber] = useState<string | null>(null);
  const selectedRecord = BATCH_002_SECTIONS.find(record => record.number === selectedNumber);
  return (
    <section className="batch-research-library">
      <div className="batch-library-summary">
        <span className="candidate-status">RESEARCH BATCH 002 · WORK IN PROGRESS</span>
        <h2>Organism information records</h2>
        <p>Source labels 21–70 from the existing Aqua Marindo/QPS research sequence. Common names are shown first; accepted scientific names and supplier aliases are retained. Identity, conservation and welfare holds are not stocking recommendations.</p>
        <strong>{BATCH_002_SECTIONS.length} organism records</strong>
      </div>
      {selectedRecord ? (
        <article className="batch-record-detail">
          <button type="button" className="back-button" onClick={() => setSelectedNumber(null)}><ArrowLeft size={15}/> Back to Batch 002 entries</button>
          <span className="candidate-status">RESEARCH BATCH 002 · INDIVIDUAL ENTRY</span>
          <h3>{selectedRecord.commonName}</h3>
          <div className="batch-record-fields"><h4>Research</h4><p><strong>Scientific name:</strong> <em>{selectedRecord.scientificName}</em></p>
            {selectedRecord.body.split("\n").filter(line => line.trim() && !line.startsWith('- **Evidence:**')).map((line, index) => renderBatch002Line(line, index))}
          </div>
        </article>
      ) : (
        <div className="batch-research-list" aria-label="Batch 002 organism entries">
          {BATCH_002_SECTIONS.map(record => (
            <button type="button" className="organism-card-open organism-list-row" key={record.number} onClick={() => setSelectedNumber(record.number)}>
              <span><strong>{record.commonName}</strong></span><ChevronRight size={18}/>
            </button>
          ))}
        </div>
      )}
      <p className="batch-library-footnote">Batch 002 is a preliminary research transfer. Fields explicitly marked as unconfirmed require further source verification before profiles can be approved or used for automated stocking advice.</p>
    </section>
  );
}

function ResearchBatch001() {
  const [selectedNumber, setSelectedNumber] = useState<string | null>(null);
  const selectedRecord = BATCH_001_SECTIONS.find(record => record.number === selectedNumber);
  return (
    <section className="batch-research-library">
      <div className="batch-library-summary">
        <span className="candidate-status">RESEARCH BATCH 001 · WORK IN PROGRESS</span>
        <h2>Organism information records</h2>
        <p>These are researched information records, not just source links. Unknown or conflicting details remain clearly marked. They are not yet approved as complete care profiles or stocking advice.</p>
        <strong>{BATCH_001_SECTIONS.length} organism records</strong>
      </div>
      {selectedRecord ? (
        <article className="batch-record-detail">
          <button type="button" className="back-button" onClick={() => setSelectedNumber(null)}><ArrowLeft size={15}/> Back to Batch 001 entries</button>
          <span className="candidate-status">RESEARCH BATCH 001 · INDIVIDUAL ENTRY</span>
          <h3>{selectedRecord.commonName}</h3>
          <div className="batch-record-fields"><h4>Research</h4><p><strong>Scientific name:</strong> <em>{selectedRecord.scientificName}</em></p>
            {selectedRecord.body.split("\n").filter(line => line.trim() && !line.startsWith('- **Evidence:**')).map((line, index) => {
              const clean = line.replace(/^- /, '').replace(/\*\*/g, '').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1').replace(/https?:\/\/[^\s)]+/g, '').trim();
              const separator = clean.indexOf(':');
              return separator > 0
                ? <p key={index}><strong>{clean.slice(0, separator + 1)}</strong>{clean.slice(separator + 1)}</p>
                : <p key={index}>{clean}</p>;
            })}
          </div>
        </article>
      ) : (
        <div className="batch-research-list" aria-label="Batch 001 organism entries">
          {BATCH_001_SECTIONS.map(record => (
            <button type="button" className="organism-card-open organism-list-row" key={record.number} onClick={() => setSelectedNumber(record.number)}>
              <span><strong>{record.commonName}</strong></span><ChevronRight size={18}/>
            </button>
          ))}
        </div>
      )}
      <p className="batch-library-footnote">Research evidence and source URLs are retained in the internal Batch 001 research file for verification. This screen prioritises the actual information collected for each organism.</p>
    </section>
  );
}


function App() {
  const { user, signOut } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [aiAnswer, setAiAnswer] = useState('');
  const [aiSources, setAiSources] = useState<{label:string;url:string}[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const runAiSearch = async () => {
    if (!user) { setAuthOpen(true); return; }
    if (!search.trim() || aiLoading) return;
    setAiLoading(true); setAiError(''); setAiAnswer(''); setAiSources([]);
    const { data, error } = await supabase.functions.invoke('aa-ai', { body: { task: 'aquarium_ai_search', query: search.trim() } });
    setAiLoading(false);
    if (error || data?.error) { setAiError(data?.error || error?.message || 'AI search could not be completed.'); return; }
    setAiAnswer(data?.answer || 'No answer was returned.');
    setAiSources(Array.isArray(data?.sources) ? data.sources : []);
  };
  const [active, setActive] = useState<Page>('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [directorySearch, setDirectorySearch] = useState('');
  const [waterType, setWaterType] = useState<WaterType | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedOrganism, setSelectedOrganism] = useState<{ kind: 'catalogue' | 'plant'; id: string } | null>(null);
  const [selectedResearchCandidate, setSelectedResearchCandidate] = useState<string | null>(null);
  const [compatibilitySpecies, setCompatibilitySpecies] = useState(['', '']);
  const [compatibilityMessage, setCompatibilityMessage] = useState('');
  const [compatibilityCandidate, setCompatibilityCandidate] = useState('');
  const [compatibilityCandidateId, setCompatibilityCandidateId] = useState('');
  const [compatibilityWaterType, setCompatibilityWaterType] = useState<WaterType | ''>('');
  const [tanks, setTanks] = useState<Tank[]>([]);
  const [selectedTankId, setSelectedTankId] = useState('');
  const [chemistryTopic, setChemistryTopic] = useState('start');
  const [chemistryTreatmentTab, setChemistryTreatmentTab] = useState('Water');
  const [chemistryDirectoryCategory, setChemistryDirectoryCategory] = useState('');
  const [chemistryDirectorySubcategory, setChemistryDirectorySubcategory] = useState('');
  const [chemistryDirectorySearch, setChemistryDirectorySearch] = useState('');
  const [treatmentTopic, setTreatmentTopic] = useState('white-spots');
  const [foodTopic, setFoodTopic] = useState('spirulina');
  const [foodSpeciesId, setFoodSpeciesId] = useState('poecilia-reticulata');
  const [imageOverrides, setImageOverrides] = useState<Record<string, CatalogueImageOverride>>({});
  useEffect(() => {
    let active = true;
    const refresh = async () => {
      const { data, error } = await supabase.from('catalogue_image_overrides')
        .select('fish_id,common_name,public_url,attribution,source_url,licence_name,licence_url,image_kind,match_type,notes,sync_status');
      if (!active || error) return;
      const rows = (data || []) as CatalogueImageOverride[];
      setImageOverrides(Object.fromEntries(rows.map(row => [row.fish_id, row])) as Record<string, CatalogueImageOverride>);
    };
    const onVisibility = () => { if (document.visibilityState === 'visible') void refresh(); };
    void refresh();
    window.addEventListener('aa-image-overrides-changed', refresh);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      active = false;
      window.removeEventListener('aa-image-overrides-changed', refresh);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('aa-preview-tanks-v1');
      if (saved) setTanks(JSON.parse(saved) as Tank[]);
    } catch {
      // Preserve the existing saved records if local data cannot be parsed.
    }
  }, []);

  const navigate = (page: Page) => {
    setActive(page);
    setWaterType(pageWater[page] ?? null);
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setSelectedGroup(null);
    setSelectedOrganism(null);
    setSelectedResearchCandidate(null);
    setCompatibilityCandidate('');
    setCompatibilityCandidateId('');
    setCompatibilityWaterType('');
    setSelectedTankId('');
    setCompatibilitySpecies(['', '']);
    setCompatibilityMessage('');
    setSearch('');
    setDirectorySearch('');
    setMenuOpen(false);
  };
  const currentWaterType = pageWater[active] ?? waterType;
  const categories = currentWaterType ? WATER_TYPE_CATEGORIES[currentWaterType] : [];
  const currentCategory = categories.find(item => item.label === selectedCategory);
  const filteredCategories = useMemo(
    () => categories.filter(item => item.label.toLowerCase().includes(search.toLowerCase())),
    [categories, search],
  );
  // Catalogue search is local, instant and independent of the currently open
  // water-type page. It searches every canonical fish record and its aliases.
  const catalogueSearchResults = useMemo(() => {
    const query = search.trim().toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (!query) return [];
    const tokens = query.split(/\s+/).filter(Boolean);
    return FISH_CATALOGUE_RECORDS.filter(record => {
      const haystack = [record.commonName, record.scientificName || '', ...record.aliases, record.subcategory]
        .join(' ').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return tokens.every(token => haystack.includes(token));
    }).slice(0, 30);
  }, [search]);
  const openCatalogueSearchResult = (record: CanonicalCatalogueRecord) => {
    const targetWaterType = (record.primaryWaterType || record.waterTypes[0] || 'Freshwater') as WaterType;
    const targetPage: Page = targetWaterType === 'Marine' ? 'Marine Water' : targetWaterType === 'Brackish' ? 'Brackish Water' : 'Fresh Water';
    setActive(targetPage);
    setWaterType(null);
    setSelectedCategory('Fish');
    setSelectedSubcategory(record.parentSubcategory || record.subcategory);
    setSelectedGroup(record.parentSubcategory ? record.subcategory : null);
    setSelectedOrganism({ kind: 'catalogue', id: record.id });
    setSelectedResearchCandidate(null);
    setDirectorySearch('');
    setSearch('');
    setMenuOpen(false);
  };
  const plantWaterType = currentWaterType === 'Brackish' ? 'Brackish' : 'Freshwater';
  const visiblePlantPreviewRecords = useMemo(() => PLANT_PREVIEW_RECORDS.filter(record => !PLANT_LEGAL_REVIEW_RECORDS.some(flagged => flagged.id === record.id) && record.waterTypes.includes(plantWaterType)), [plantWaterType]);
  const visiblePlantLegalReviewRecords = useMemo(() => PLANT_LEGAL_REVIEW_RECORDS.filter(record => record.waterTypes.includes(plantWaterType)), [plantWaterType]);
  const filteredSubcategories = useMemo(() => {
    if (!currentCategory) return [];
    const dynamicMainCategory = currentCategory.id === 'fish'
      ? 'Fish'
      : currentCategory.id === 'snails-molluscs' || currentCategory.id === 'molluscs'
        ? 'Snails and molluscs'
        : ['shrimp', 'crustaceans', 'shrimp-crustaceans'].includes(currentCategory.id)
          ? 'Crustaceans'
          : currentCategory.id === 'invertebrates'
            ? (currentWaterType === 'Marine' ? 'Other marine invertebrates' : 'Other freshwater invertebrates')
            : null;
    const normaliseGroupLabel = (value: string) => value.trim().toLocaleLowerCase().replace(/[’']/g, "'");
    const nestedLabels = new Set(Object.values(currentCategory.nestedSubcategories || {}).flat().map(normaliseGroupLabel));
    const discoveredGroups = dynamicMainCategory
      ? (currentCategory.id === 'fish' ? FISH_CATALOGUE_RECORDS : AQUARIUM_CATALOG)
          .filter(record => record.domain === 'Organisms' && record.mainCategory === dynamicMainCategory && !record.parentSubcategoryId && record.status !== 'legal-review' && (isCatalogueRecordVisibleInWaterType(record, currentWaterType) || (record.waterTypes.length === 0 && record.mainCategory !== 'Fish')))
          .map(record => record.subcategory)
          .filter(item => !nestedLabels.has(normaliseGroupLabel(item)))
      : [];
    const fishPreviewGroups = currentCategory.id === 'fish' && currentWaterType === 'Freshwater'
      ? FISH_PREVIEW_RECORDS.map(record => record.subcategory).filter(item => !nestedLabels.has(normaliseGroupLabel(item)))
      : [];
    const labels = currentCategory.id === 'plants'
      ? [...new Set([...currentCategory.subcategories, ...visiblePlantPreviewRecords.map(record => record.subcategory), ...visiblePlantLegalReviewRecords.map(record => record.subcategory)])]
      : currentCategory.id === 'fish'
        ? [...new Set([...currentCategory.subcategories, ...discoveredGroups, ...fishPreviewGroups])]
        : [...new Set([...currentCategory.subcategories, ...discoveredGroups, ...fishPreviewGroups])];
    const populatedFishGroups = currentCategory.id === 'fish' && dynamicMainCategory === 'Fish'
      ? new Set(FISH_CATALOGUE_RECORDS
          .filter(record => record.categoryId === currentCategory.id && record.mainCategory === 'Fish' && isCatalogueRecordVisibleInWaterType(record, currentWaterType))
          .flatMap(record => [record.subcategory, record.parentSubcategory || ''])
          .map(normaliseGroupLabel))
      : null;
    return labels.filter(item =>
      (!populatedFishGroups || populatedFishGroups.has(normaliseGroupLabel(item))) &&
      item.toLowerCase().includes(directorySearch.toLowerCase())
    );
  }, [currentCategory, currentWaterType, directorySearch, visiblePlantPreviewRecords, visiblePlantLegalReviewRecords]);
  const nestedGroups = selectedSubcategory ? currentCategory?.nestedSubcategories?.[selectedSubcategory] ?? [] : [];
  const filteredNestedGroups = useMemo(() => nestedGroups.filter(item => item.toLowerCase().includes(directorySearch.toLowerCase())), [nestedGroups, directorySearch]);
  const activeDirectoryGroup = selectedGroup ?? selectedSubcategory ?? '';
  const activeResearchCandidateCategory =
    currentCategory?.id === 'crustaceans' || currentCategory?.id === 'shrimp-crustaceans' || currentCategory?.id === 'shrimp'
      ? 'Crustaceans'
      : 'Snails and molluscs';
  const visibleWaterTypeFishRecords = FISH_CATALOGUE_RECORDS.filter(record =>
    isCatalogueRecordVisibleInWaterType(record, currentWaterType)
  );
  const visibleFishGroupRecords = FISH_CATALOGUE_RECORDS.filter(record =>
    record.categoryId === 'fish' &&
    record.subcategory === activeDirectoryGroup &&
    isCatalogueRecordVisibleInWaterType(record, currentWaterType)
  );
  const filteredFishGroupRecords = visibleFishGroupRecords.filter(record => [record.commonName, record.scientificName || '', ...record.aliases].join(' ').toLowerCase().includes(directorySearch.toLowerCase()));
  const displayedFishGroupRecords = selectedOrganism?.kind === 'catalogue' ? filteredFishGroupRecords.filter(record => record.id === selectedOrganism.id) : filteredFishGroupRecords;
  const selectedTreatmentGuide = TREATMENT_GUIDES.find(item => item.id === treatmentTopic) ?? TREATMENT_GUIDES[0];
  const selectedFoodGuide = FOOD_GUIDES.find(item => item.id === foodTopic) ?? FOOD_GUIDES[0];
  const selectedFoodFish = FISH_PREVIEW_RECORDS.find(item => item.id === foodSpeciesId) ?? FISH_PREVIEW_RECORDS[0];
  const selectedCompatibilityTank = tanks.find(t => t.id === selectedTankId);
  const compatibilitySubjects = compatibilityCandidate
    ? [{name:compatibilityCandidate,group:SELECTABLE_CATALOGUE_ORGANISMS.find(item=>item.id===compatibilityCandidateId)?.mainCategory || 'Proposed addition',quantity:1,catalogueId:compatibilityCandidateId || undefined}, ...(selectedCompatibilityTank?.fish || []).map(f => ({name:f.name,group:f.group,quantity:f.quantity,catalogueId:f.catalogueId})), ...(selectedCompatibilityTank?.plantEntries || []).map(p => ({name:p.name,group:'Plant',quantity:p.quantity || 1,catalogueId:p.catalogueId}))]
    : compatibilitySpecies.slice(0,2).filter(id=>id.trim()).map(id=>{const record=SELECTABLE_CATALOGUE_ORGANISMS.find(item=>item.id===id);return {name:record?.commonName || id,group:record?.mainCategory,catalogueId:id,quantity:1};});
  const effectiveCompatibilityWaterType = compatibilityWaterType || (compatibilityCandidate ? selectedCompatibilityTank?.waterType as WaterType || '' : '');
  const compatibilityTankContext = compatibilityCandidate && selectedCompatibilityTank ? {
    name:selectedCompatibilityTank.name,waterType:effectiveCompatibilityWaterType,volume:selectedCompatibilityTank.volume,
    length:selectedCompatibilityTank.length,width:selectedCompatibilityTank.width,height:selectedCompatibilityTank.height,
    parameters:selectedCompatibilityTank.parameters
  } : effectiveCompatibilityWaterType ? { waterType: effectiveCompatibilityWaterType } : undefined;

  const descriptions: Partial<Record<Page, string>> = {
    'Research Library': 'Browse the researched organism information records in Batch 001 and Batch 002.',
    'Project Progress': 'Internal development tracker showing outstanding Aquarium Adventures work and what still needs verification.',
    'Fresh Water': 'Choose an organism group, then explore its subcategories. Species appear here only when freshwater suitability has been researched and verified.',
    'Marine Water': 'Explore marine life by organism group. Corals and anemones are separate groups; species-level care and suitability require evidence review.',
    'Brackish Water': 'Choose an organism group, then explore organisms with evidence-supported brackish tolerance. Salinity and life-stage needs matter.',
    Chemistry: 'Learn how water chemistry works across freshwater, brackish and marine systems. Interpret readings in context.',
    Food: 'Learn how to choose suitable food for aquarium animals and understand feeding habits. Educational information only; no shop or sales links.',
    'AI Search': 'Search by common name, scientific name, synonym, trade name or natural-language question.',
    'My Aquarium': 'Create tanks and test adding demo inhabitants. Preview data is stored locally in this browser only.',
    'Beginner Tank': 'A guided, step-by-step route from choosing a tank and preparing water to cycling, testing and safely introducing the first inhabitants.',
    'Fault Finding': 'Describe symptoms and a timeline. Fault Finding connects plant, fish health, chemistry and equipment guidance as relevant.',
    'Plant Health': 'Investigate aquatic plant melt, nutrient symptoms, rot, algae, pests and growing conditions. Save observations locally.',
    'Compatibility Checker': 'Review the inhabitants recorded in a tank or compare selected organisms using the connected local evidence. Missing species evidence remains clearly unresolved.',
  };

  return (
    <CatalogueImageOverridesContext.Provider value={imageOverrides}>
    <div className="app-shell">
      <header className="topbar">
        <button className="icon-button mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <button className="brand" onClick={() => navigate('Home')} aria-label="Aquarium Adventures home">
          <span className="brand-mark"><img src="/AA/brand/aquarium-adventure-icon.svg" alt="" /></span>
          <span className="brand-copy"><strong>Aquarium Adventure</strong><small>Your addiction. Our solution.</small></span>
        </button>
        <span className="topbar-note">DEVELOPMENT PREVIEW · Work in progress</span>
        <button className="topbar-search" onClick={() => navigate('AI Search')}><Search size={16} /> AI Search</button>
        {user ? <button className="auth-topbar-button" onClick={() => void signOut()} title={user.email || 'Signed in'}>Sign out</button> : <button className="auth-topbar-button" onClick={() => setAuthOpen(true)}>Sign in</button>}
      </header>

      <div className="layout">
        <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
          <div className="nav-label">EXPLORE</div>
          <button className={`nav-item ${active === 'Home' ? 'selected' : ''}`} onClick={() => navigate('Home')}><Waves size={18} /><span>Home</span></button>
          {primaryPages.map(({ name, icon: Icon }) => (
            <button key={name} className={`nav-item ${active === name ? 'selected' : ''}`} onClick={() => navigate(name)}>
              <Icon size={18} /><span>{name}</span>
            </button>
          ))}
          <button className={`nav-item ${active === 'AI Search' ? 'selected' : ''}`} onClick={() => navigate('AI Search')}><Search size={18} /><span>AI Search</span></button>
          <button className={`nav-item ${active === 'Research Library' ? 'selected' : ''}`} onClick={() => navigate('Research Library')}><BookOpen size={18}/><span>Research Library</span></button>
          <div className="nav-divider" />
          <div className="nav-label">PROJECT</div>
          <button className={`nav-item ${active === 'Project Progress' ? 'selected' : ''}`} onClick={() => navigate('Project Progress')}><Layers3 size={18}/><span>Outstanding Work</span></button>
          <div className="nav-divider" />
          <div className="nav-label">MY TANK</div>
          <button className={`nav-item ${active === 'My Aquarium' ? 'selected' : ''}`} onClick={() => navigate('My Aquarium')}><Waves size={18} /><span>My Aquarium</span></button>
          <button className={`nav-item ${active === 'Beginner Tank' ? 'selected' : ''}`} onClick={() => navigate('Beginner Tank')}><BookOpen size={18} /><span>Beginner Tank</span></button>
          <button className={`nav-item ${active === 'Fault Finding' ? 'selected' : ''}`} onClick={() => navigate('Fault Finding')}><AlertCircle size={18} /><span>Fault Finding</span></button>
          <button className={`nav-item ${active === 'Plant Health' ? 'selected' : ''}`} onClick={() => navigate('Plant Health')}><Leaf size={18} /><span>Plant Health</span></button>
          <button className={`nav-item ${active === 'Compatibility Checker' ? 'selected' : ''}`} onClick={() => navigate('Compatibility Checker')}><HeartPulse size={18} /><span>Compatibility Checker</span></button>
          <div className="sidebar-foot"><span className="status-dot" /> GitHub development preview</div>
        </aside>

        <main className="main-content">
          {active === 'Home' ? (
            <>
              <section className="welcome">
                <div className="welcome-copy">
                  <span className="eyebrow"><Sparkles size={14} /> A HEALTHIER AQUARIUM STARTS HERE</span>
                  <h1>Make every tank<br /><em>a thriving world.</em></h1>
                  <p>Explore aquatic life, understand its needs, and make more confident choices for your aquarium.</p>
                  <span className="welcome-slogan">Your addiction. Our solution.</span>
                  <button className="primary-button" onClick={() => document.getElementById('home-water-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>Explore the catalogue <ChevronRight size={17} /></button>
                </div>
              </section>
              <section id="home-water-section" className="section-block home-water-section" aria-label="Choose a catalogue water type">
                <div className="section-heading"><div><span className="eyebrow">DIVE IN</span><h2>Explore aquatic worlds</h2></div><span className="subtle">Choose your aquarium environment</span></div>
                <div className="home-world-grid">
                  <button className="home-world-card freshwater-world" onClick={() => navigate('Fresh Water')}>
                    <img src="https://images.unsplash.com/photo-1781695125669-b21426a2bdf3?auto=format&fit=crop&w=1100&q=80" alt="A planted freshwater aquascape" loading="lazy" />
                    <span className="home-world-shade" />
                    <span className="home-world-copy"><small>PLANTED TANKS · FISH · INVERTEBRATES</small><strong>Fresh Water</strong><span>Explore planted aquariums and freshwater life.</span></span>
                    <ChevronRight className="home-world-arrow" size={20} />
                  </button>
                  <button className="home-world-card marine-world" onClick={() => navigate('Marine Water')}>
                    <img src="https://images.unsplash.com/photo-1687230586055-328a7beb2f23?auto=format&fit=crop&w=1100&q=80" alt="Colourful corals and sea anemones in a marine aquarium" loading="lazy" />
                    <span className="home-world-shade" />
                    <span className="home-world-copy"><small>REEFS · CORALS · MARINE LIFE</small><strong>Marine Water</strong><span>Discover the colour and variety of marine life.</span></span>
                    <ChevronRight className="home-world-arrow" size={20} />
                  </button>
                  <button className="home-world-card brackish-world" onClick={() => navigate('Brackish Water')}>
                    <img src="https://images.unsplash.com/photo-1713754364889-cfefe05aaf28?auto=format&fit=crop&w=1100&q=80" alt="A close-up of a pufferfish in an aquarium" loading="lazy" />
                    <span className="home-world-shade" />
                    <span className="home-world-copy"><small>ESTUARIES · MANGROVES · MIXED SALINITY</small><strong>Brackish Water</strong><span>Explore life adapted to changing salinity.</span></span>
                    <ChevronRight className="home-world-arrow" size={20} />
                  </button>
                </div>
              </section>
              <section className="section-block home-tools-section">
                <div className="section-heading"><div><span className="eyebrow">LEARN & CARE</span><h2>Keep your aquarium thriving</h2></div></div>
                <div className="home-tools-grid">
                  <button className="home-tool-card chemistry-tool" onClick={() => navigate('Chemistry')}>
                    <span className="home-tool-icon"><FlaskConical size={23}/></span><span><strong>Water chemistry</strong><small>Understand water quality, testing and treatment.</small></span><ChevronRight size={18}/>
                  </button>
                  <button className="home-tool-card food-tool" onClick={() => navigate('Food')}>
                    <span className="home-tool-icon"><Utensils size={23}/></span><span><strong>Food & nutrition</strong><small>Explore feeding habits, food types and products.</small></span><ChevronRight size={18}/>
                  </button>
                </div>
              </section>
              <section className="aquarium-promo home-aquarium-promo">
                <div className="promo-icon"><Droplets size={23} /></div>
                <div><span className="eyebrow">YOUR AQUARIUM</span><h3>Bring your tanks together</h3><p>Manage inhabitants, water readings and maintenance for each tank.</p></div>
                <button className="secondary-button" onClick={() => navigate('My Aquarium')}>Open My Aquarium <ChevronRight size={16} /></button>
              </section>
              <p className="home-photo-credit">Aquarium photography: Unsplash contributors Huy Phan and David Clode. Images are used under the Unsplash License.</p>
            </>
          ) : (
            <section className="section-page">
              <button className="back-button" onClick={() => navigate('Home')}><ArrowLeft size={15} /> Home</button>
              <span className="eyebrow">AQUARIUM ADVENTURES / {active.toUpperCase()}</span>
              <h1>{active}</h1>
              <p className="page-intro">{descriptions[active]}</p>

              {active === 'Research Library' && <><ResearchBatch001 /><ResearchBatch002 /></>}
              {active === 'Project Progress' && (
                <div className="project-progress-page">
                  <div className="project-progress-banner">
                    <span className="candidate-status">PROJECT OWNER VIEW · DEVELOPMENT PREVIEW</span>
                    <h2>What still needs to be done</h2>
                    <p>This is the working checklist for Aquarium Adventures. “Code complete” does not mean manually tested or ready for public release. Statuses are based on the GitHub project registers, not live automatic monitoring.</p>
                    <div className="project-progress-meta"><span><strong>Last register review:</strong> 20 December 2026</span><span><strong>Batch 002 verified build/deploy:</strong> 93e6837</span></div>
                  </div>
                  <div className="project-progress-legend">
                    <span><i className="progress-dot progress-high"/> High priority</span>
                    <span><i className="progress-dot progress-medium"/> Medium priority</span>
                    <span><i className="progress-dot progress-open"/> Open / ongoing</span>
                  </div>
                  <section className="progress-group">
                    <div className="progress-group-heading"><h3>1. App checks and navigation</h3><span>Retest required</span></div>
                    <article className="progress-task"><div><strong>Whole-app mobile and desktop testing</strong><span className="progress-status retest-status">Retest required</span></div><p>Check the three water-type homepage entry points, separate Food and Chemistry areas, navigation, direct links, browser back/forward, cards, forms, image fallbacks and small-screen layouts.</p><small>Next: run the acceptance checklist on an actual phone and desktop browser and record evidence.</small></article>
                    <article className="progress-task"><div><strong>My Aquarium desktop layout and text clipping</strong><span className="progress-status open-status">Not completed</span></div><p>Library screenshots dated 23 December 2026 show the desktop workspace compressed into a narrow column with extensive unused space. Labels and words are clipped or broken, form fields are too narrow, and the “Check against this tank” action is partly cut off.</p><small>Next: redesign the desktop workspace to use available width, give forms and action buttons adequate space, and verify the complete tank-editing flow at desktop widths. Preserve and retest the mobile layout.</small></article>
                    <article className="progress-task"><div><strong>Fault Finding, Action Plan and Tank Progress Log</strong><span className="progress-status open-status">Not completed</span></div><p><strong>Required user journey:</strong> 1. Fault Finding — investigate the reported symptoms with relevant follow-up questions and checks. 2. Action Plan — provide an evidence-based, step-by-step response explaining what to test, what to do first, what to avoid and when to seek specialist help. 3. Tank Progress Log — after following the Action Plan, let the user record actions taken, water readings, changes and whether the problem improved, worsened or returned. The Tank Progress Log must be accessible under My Aquarium within the relevant tank. It is a follow-up record, not a replacement for the Action Plan and not a request for the user to diagnose the fault alone. The current observation report is stored locally but is not yet linked to the selected tank's My Aquarium record. Fault Finding mobile alignment also needs correction; desktop layout was reported as good.</p><small>Next: correct the mobile Fault Finding alignment; build the guided investigation and Action Plan; move the follow-up record into the relevant My Aquarium tank as “Tank Progress Log”; remove the duplicate inactive “Describe the problem” prompt; and verify the full journey on mobile and desktop. Preserve device-local privacy unless account sync is separately approved. Clearly distinguish possible causes from confirmed findings and never present an unverified diagnosis as fact.</small></article>
                  </section>
                  <section className="progress-group">
                    <div className="progress-group-heading"><h3>2. Catalogue visibility and coverage</h3><span>High priority</span></div>
                    <article className="progress-task"><div><strong>Plants and water-type placement</strong><span className="progress-status open-status">In progress</span></div><p>Plant previews exist, but water-type suitability and category placement still need evidence review. Marine algae and seagrass content is not populated.</p><small>Next: audit freshwater, brackish and marine plant records and their directory routes.</small></article>
                    <article className="progress-task"><div><strong>Snails and molluscs</strong><span className="progress-status open-status">In progress</span></div><p>Freshwater directory coverage is sparse. The current research audit found 23 mollusc candidates without verified water-type assignments; only a small number are linked into freshwater browsing.</p><small>Next: classify each candidate from evidence and expand freshwater, brackish and marine coverage without misplacing species.</small></article>
                    <article className="progress-task"><div><strong>Crustaceans, marine life and other organisms</strong><span className="progress-status open-status">Not complete</span></div><p>Broader coverage is still needed for shrimp, crayfish, crabs, marine fish, corals, anemones and other aquatic invertebrates.</p><small>Next: continue research intake and map validated records to the correct directories.</small></article>
                  </section>
                  <section className="progress-group">
                    <div className="progress-group-heading"><h3>3. Research and species profiles</h3><span>Ongoing</span></div>
                    <article className="progress-task"><div><strong>Catalogue research integration and reconciliation</strong><span className="progress-status open-status">In progress</span></div><p>The GitHub-only canonical fish inventory now contains 871 unique listings across 47 populated groups. Freshwater has 815 assignments, Brackish has 126 habitat tags but 41 Brackish-primary fish across 13 populated groups, and Marine has 88 assignments; these water-type totals overlap and must not be added together. There are zero water-type-pending fish. L062 remains correctly listed as Amapá Grande Whiptail / Loricaria sp. in Whiptails &amp; twig catfish. The Plecos &amp; suckermouth catfish group contains 525 canonical listings after LDA003 and L187a alias consolidation. Current source-map audit finds 266 connected Pleco research profiles and 259 canonical Pleco IDs without a connected profile key; this is profile presence, not full research completion. Brackish Batches 17–18 add 29 active estuarine fish identities with research-incomplete profiles after legal exclusions. Batch 18 now has 14 active profiles: 12 are Freshwater-primary with brackish compatibility and two are Brackish-primary. The deployment workflow must reopen all 14 active Batch 18 detail pages in Chromium and check scientific identity, Feeding content and the Freshwater compatibility note where applicable. Sandelia bainsii (Eastern Cape rocky) remains in the active catalogue with an Eastern Cape permit-to-catch/possess warning; the 2013 national TOPS notice was a draft for comment, the 2023 replacement was withdrawn, and the operative 2007 national TOPS list does not name it. Amatolacypris trevelyani, Galaxias zebratus and Sandelia capensis also carry individual Eastern Cape permit notes; Amatolacypris and Sandelia capensis carry Western Cape Schedule 1 permit notes. Northern Cape section 43 requires a permit to possess, import, export or transport live fish unless the exact species is in Schedule 6. Section 55 separately prohibits invasive Schedule 6 fish; Common Carp is the only active AA Schedule 6 match and is not permit-only. Koi has an unresolved Schedule 5 pet-listing conflict. Banded Tilapia also needs a section 44 buy/sell permit. Bluefin notho (*Nothobranchius rachovii*) remains excluded because it is nationally TOPS-listed. White Steenbras (*Lithognathus lithognathus*) was incorrectly removed during the first screening and has been restored: the 14 December 2007 amendment deleted it from national TOPS. It remains subject to applicable provincial and fisheries rules. Western Cape live-trade restrictions are recorded for Common Carp and Banded tilapia without treating those clauses as possession bans. Deployment and automated live checks are tracked against the latest GitHub commit. No images were assigned or replaced. All water tags follow documented natural habitat and life stage, not salt tolerance alone.</p><small>Next: continue with the next brackish research allocation; preserve all user-approved images.</small></article>
                    <article className="progress-task"><div><strong>Complete evidence-backed organism profiles</strong><span className="progress-status open-status">Not complete</span></div><p>Research care, habitat, identification, reproduction, breeding conditions, eggs or young, parental care, compatibility, common problems, conservation, South African legal/biosecurity status and image rights as applicable.</p><small>Next: enrich candidates into reviewed profiles. Candidate records are not completed or published profiles.</small></article>
                  </section>
                  <section className="progress-group">
                    <div className="progress-group-heading"><h3>4. Core app features</h3><span>Major work outstanding</span></div>
                    <article className="progress-task"><div><strong>My Aquarium data and accounts</strong><span className="progress-status open-status">Preview / incomplete</span></div><p>Tank data currently uses browser-local preview storage. Secure account-linked persistence, recovery, backups and data separation still need implementation and testing.</p><small>Next: implement and test secure per-user, per-tank storage and recovery.</small></article>
                    <article className="progress-task"><div><strong>AI Search and Fault Finding</strong><span className="progress-status open-status">Partially implemented</span></div><p>AI search has a working UI path that depends on authentication and a configured backend. Fault Finding currently records observations; it does not yet provide a validated diagnostic engine.</p><small>Next: verify backend availability, evidence handling, uncertainty and safe triage behaviour.</small></article>
                    <article className="progress-task"><div><strong>Compatibility Checker and Chemistry</strong><span className="progress-status open-status">Partially implemented</span></div><p>Some local evidence and educational content exist, but complete species-specific compatibility reasoning and comprehensive chemistry guidance are still outstanding.</p><small>Next: complete evidence coverage, context-dependent explanations, safety rules and acceptance tests.</small></article>
                  </section>
                  <section className="progress-group">
                    <div className="progress-group-heading"><h3>5. Security and release readiness</h3><span>Not ready for public launch</span></div>
                    <article className="progress-task"><div><strong>Admin permissions and privacy</strong><span className="progress-status high-status">Not implemented / verify</span></div><p>This progress page is currently visible in the app to anyone who can access the preview URL. There is no verified admin-role restriction yet.</p><small>Next: before wider sharing, add real role-based access control enforced server-side and protect internal project information.</small></article>
                    <article className="progress-task"><div><strong>Marketplace stays disabled</strong><span className="progress-status retest-status">Must verify</span></div><p>Marketplace must remain absent and inaccessible to ordinary users until deliberately activated, including direct routes and backend actions.</p><small>Next: complete route/API denial and security acceptance tests.</small></article>
                    <article className="progress-task"><div><strong>Outstanding product requirement P-037</strong><span className="progress-status blocked-status">Blocked — detail missing</span></div><p>The exact separately requested page requirement has not yet been recovered. Its purpose must not be guessed.</p><small>Next: recover the original request and then scope, build and test the page.</small></article>
                  </section>
                  <div className="project-progress-links">
                    <h3>Project records</h3>
                    <a href="https://github.com/spanseg-gif/AA/blob/main/docs/MASTER_REGISTER.md" target="_blank" rel="noreferrer">Master Register ↗</a>
                    <a href="https://github.com/spanseg-gif/AA/blob/main/docs/DEFECT_REGISTER.md" target="_blank" rel="noreferrer">Defect Register ↗</a>
                    <a href="https://github.com/spanseg-gif/AA/blob/main/docs/ACCEPTANCE_TESTS.md" target="_blank" rel="noreferrer">Acceptance Tests ↗</a>
                    <a href="https://github.com/spanseg-gif/AA/blob/main/docs/IMPLEMENTATION_STATUS.md" target="_blank" rel="noreferrer">Implementation Status ↗</a>
                  </div>
                  <p className="project-progress-warning"><AlertCircle size={16}/> Temporary visibility note: this page is not private. Anyone with access to the app can currently see it. Add administrator permissions before sharing the app more widely.</p>
                </div>
              )}


              {currentWaterType && (
                <div className="selection-block">
                  {!currentCategory ? (
                    <>
                      <div className="selection-title"><div><h2>{WATER_TYPE_LABELS[currentWaterType]}</h2><p>Choose an organism category</p></div></div>
                      <div className="category-grid">
                        {filteredCategories.map((category, index) => (
                          <button className="category-card" key={category.id} onClick={() => { setSelectedCategory(category.label); setSelectedSubcategory(null); setSelectedGroup(null); setDirectorySearch(''); }}>
                            <span className={`category-icon tone-${index % 5}`}>{category.id.includes('plant') ? <Leaf size={21} /> : category.id.includes('snail') || category.id.includes('mollusc') ? <Shell size={21} /> : category.id.includes('crust') || category.id.includes('shrimp') ? <Droplets size={21} /> : <Fish size={21} />}</span>
                            <strong>{category.label}</strong><span>{category.description}</span><ChevronRight className="card-arrow" size={17} />
                          </button>
                        ))}
                      </div>
                    </>
                  ) : !selectedSubcategory ? (
                    <>
                      <button className="back-button" onClick={() => { setSelectedCategory(null); setSelectedSubcategory(null); setDirectorySearch(''); }}><ArrowLeft size={15} /> All {WATER_TYPE_LABELS[currentWaterType]} categories</button>
                      <div className="selection-title"><div><h2>{currentCategory.label}</h2><p>Find a group directly — no long scrolling list.</p></div>{currentCategory.id === 'fish' && <span className="catalogue-total-count">{fishDirectoryCountLabel(visibleWaterTypeFishRecords)}</span>}</div>
                      <label className="directory-search" aria-label="Search organism groups"><Search size={17}/><input value={directorySearch} onChange={event => setDirectorySearch(event.target.value)} placeholder={`Search ${currentCategory.label.toLowerCase()} groups…`} /></label>
                      <div className="group-dashboard">
                        {filteredSubcategories.map((item, index) => (
                          <button className="dashboard-tile" key={item} onClick={() => { setSelectedSubcategory(item); setSelectedGroup(null); setSelectedResearchCandidate(null); setDirectorySearch(''); }}>
                            <span className="dashboard-number">{String(index + 1).padStart(2, '0')}</span><span><strong>{item}</strong><small>{currentCategory.id === 'fish' ? fishDirectoryCountLabel(FISH_CATALOGUE_RECORDS.filter(record => (record.subcategory === item || record.parentSubcategory === item) && isCatalogueRecordVisibleInWaterType(record, currentWaterType))) : currentCategory.id === 'plants' ? `${visiblePlantPreviewRecords.filter(record => record.subcategory === item).length} plants` : (currentCategory.id === 'snails-molluscs' || currentCategory.id === 'molluscs' || currentCategory.id === 'crustaceans' || currentCategory.id === 'shrimp-crustaceans' || currentCategory.id === 'shrimp') ? `${CATALOGUE_RESEARCH_CANDIDATES.filter(record => record.category === activeResearchCandidateCategory && record.subcategory === item).length} research candidates` : 'Open this group'}</small></span><ChevronRight size={17} />
                          </button>
                        ))}
                      </div>
                      {filteredSubcategories.length === 0 && <div className="directory-next-level"><h3>No matching group</h3><p>Try another common group name.</p></div>}
                    </>
                  ) : (
                    <>
                      <button className="back-button" onClick={() => { if (selectedGroup) setSelectedGroup(null); else setSelectedSubcategory(null); setDirectorySearch(''); }}><ArrowLeft size={15} /> {selectedGroup ? `Back to ${selectedSubcategory} groups` : `Back to ${currentCategory.label}`}</button>
                      {!selectedOrganism && <div className="selection-title"><div><h2>{selectedOrganism ? 'Individual profile' : activeDirectoryGroup}</h2><p>{currentCategory.label} · {WATER_TYPE_LABELS[currentWaterType]}</p></div></div>}
                      {!selectedOrganism && <label className="directory-search" aria-label="Search species in this group"><Search size={17}/><input value={directorySearch} onChange={event => setDirectorySearch(event.target.value)} placeholder={`Search ${selectedSubcategory.toLowerCase()} by common or scientific name…`} /></label>}
                      {selectedOrganism && <button className="back-button" onClick={() => setSelectedOrganism(null)}><ArrowLeft size={15}/> Back to {activeDirectoryGroup}</button>}
                      {currentCategory.id === 'fish' && nestedGroups.length > 0 && !selectedGroup ? (
                        <div className="group-dashboard">
                          <div className="fish-directory-heading"><div><h3>{selectedSubcategory === 'Livebearers' ? 'Guppy and livebearer groups' : selectedSubcategory === 'Catfish' ? 'Catfish groups' : selectedSubcategory === 'Cichlids' ? 'Cichlid groups' : selectedSubcategory === 'Loaches' ? 'Loach groups' : `${selectedSubcategory} groups`}</h3><p>{selectedSubcategory === 'Livebearers' ? 'Guppies and Endler Guppies belong in this livebearer directory. Keep the common guppy (Poecilia reticulata) and Endler Guppy (Poecilia wingei) distinct; varieties and hybrids are labelled separately.' : selectedSubcategory === 'Catfish' ? 'Other catfish groups are listed here. Corydoras and Aspidoras are grouped here; plecos have their own separate group in Fish. Whiptails are separate from plecos; bristlenose are a pleco subgroup. Whiptails are separate from plecos; bristlenose are a pleco subgroup.' : selectedSubcategory === 'Cichlids' ? 'African and Central American cichlids are organised within Cichlids.' : selectedSubcategory === 'Loaches' ? 'Hillstream and river loaches are grouped within Loaches.' : 'Choose a group below.'}</p></div><span>{selectedSubcategory === 'Livebearers' ? 'Livebearer directory' : `${selectedSubcategory} directory`}</span></div>
                          <label className="directory-search" aria-label={`Search ${selectedSubcategory.toLowerCase()} groups`}><Search size={17}/><input value={directorySearch} onChange={event => setDirectorySearch(event.target.value)} placeholder={selectedSubcategory === 'Livebearers' ? 'Find a guppy or livebearer group…' : `Find a ${selectedSubcategory.toLowerCase()} group…`} /></label>
                          {filteredNestedGroups.map((item, index) => (
                            <button className="dashboard-tile" key={item} onClick={() => { setSelectedGroup(item); setDirectorySearch(''); }}>
                              <span className="dashboard-number">{String(index + 1).padStart(2, '0')}</span><span><strong>{item}</strong><small>{currentCategory.id === 'fish' ? fishDirectoryCountLabel(FISH_CATALOGUE_RECORDS.filter(record => record.subcategory === item && isCatalogueRecordVisibleInWaterType(record, currentWaterType))) : 'Open species list'}</small></span><ChevronRight size={17} />
                            </button>
                          ))}
                          {filteredNestedGroups.length === 0 && <div className="directory-next-level"><h3>No matching {selectedSubcategory.toLowerCase()} group</h3><p>Try another group name.</p></div>}
                        </div>
                      ) : false ? (
                        <div className="livebearer-directory">
                          <div className="fish-directory-heading"><div><h3>Livebearers</h3><p>Each livebearer is listed separately so species and trade groups are easy to find.</p></div><span>Group directory</span></div>
                          <div className="species-card-grid">
                            {FISH_PREVIEW_RECORDS.filter(fish => fish.group === 'Livebearers' && (fish.commonName + ' ' + fish.scientificName + ' ' + (fish.formerNames || []).join(' ')).toLowerCase().includes(directorySearch.toLowerCase())).map(fish => (
                              <article className="species-visual-card" key={fish.id}>
                                <div className="species-visual-photo"><img src={fish.imageUrl} alt={fish.commonName} loading="lazy" onError={event => { event.currentTarget.style.display='none'; }}/></div>
                                <div className="species-visual-copy"><span className="candidate-status">RESEARCH PREVIEW</span><h3>{fish.commonName}</h3><p>{fish.adultSize} · {fish.difficulty}</p></div>
                              </article>
                            ))}
                            {('common molly poecilia sphenops molly'.includes(directorySearch.toLowerCase()) || !directorySearch) && (
                              <article className="species-visual-card">
                                <div className="species-visual-photo"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Yellow_molly_(Poecilia_sphenops)_in_Lucknow_Zoo_Aquarium.jpg?width=900" alt="Common molly, Poecilia sphenops" loading="lazy" /></div>
                                <div className="species-visual-copy"><span className="candidate-status">IDENTITY TO CONFIRM</span><h3>Common Molly</h3><em>Poecilia sphenops</em><p>One recognised molly species. Aquarium trade mollies also include other species and hybrids, so the name “Molly” alone does not identify every fish.</p><a href="https://commons.wikimedia.org/wiki/File:Yellow_molly_(Poecilia_sphenops)_in_Lucknow_Zoo_Aquarium.jpg" target="_blank" rel="noreferrer">Photo: Gkm563 · CC0 1.0 ↗</a></div>
                              </article>
                            )}
                          </div>
                          {directorySearch && !FISH_PREVIEW_RECORDS.some(fish => fish.group === 'Livebearers' && (fish.commonName + ' ' + fish.scientificName + ' ' + (fish.formerNames || []).join(' ')).toLowerCase().includes(directorySearch.toLowerCase())) && !'common molly poecilia sphenops molly'.includes(directorySearch.toLowerCase()) && <div className="directory-next-level"><h3>No matching livebearer in this preview</h3><p>Try a common name or scientific name.</p></div>}
                        </div>
                      ) : (currentCategory.id === 'shrimp' || currentCategory.id === 'crustaceans' || currentCategory.id === 'shrimp-crustaceans' || currentCategory.id === 'snails-molluscs' || currentCategory.id === 'molluscs' || currentCategory.id === 'invertebrates') ? (
                        <section className="candidate-research-section">
                          <div className="fish-directory-heading"><div><h3>{activeDirectoryGroup}</h3><p>{activeResearchCandidateCategory === 'Crustaceans' ? 'Marine crustacean' : 'Snail and mollusc'} catalogue candidates. Each entry is individually listed; uncertain taxonomy, water type or husbandry remains flagged for review.</p></div><span>{CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true)).length} entries</span></div>
                          <div className="candidate-research-grid">
                            {selectedResearchCandidate ? <><button type="button" className="back-button" onClick={() => setSelectedResearchCandidate(null)}><ArrowLeft size={15}/> Back to {activeDirectoryGroup}</button><CandidateResearchCard candidate={CATALOGUE_RESEARCH_CANDIDATES.find(candidate => candidate.id === selectedResearchCandidate)!} /></> : CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true) && (candidate.commonName + ' ' + candidate.scientificName + ' ' + (candidate.aliases || []).join(' ')).toLowerCase().includes(directorySearch.toLowerCase())).map(candidate => <button type="button" className="organism-card-open organism-list-row" key={candidate.id} aria-label={`Open ${candidate.commonName} individual entry`} onClick={() => setSelectedResearchCandidate(candidate.id)}><span><strong>{candidate.commonName}</strong></span><ChevronRight size={18}/></button>)}
                          </div>
                          {CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true)).length === 0 && <div className="directory-next-level"><h3>No entries assigned to this group yet</h3><p>Other candidates remain under their researched subcategories.</p></div>}
                        </section>
                      ) : currentCategory.id === 'plants' ? (
                         <div className="candidate-research-section">
                           <div className="fish-directory-heading"><div><h3>{selectedOrganism ? visiblePlantPreviewRecords.find(plant => plant.id === selectedOrganism.id)?.commonName || "Plant profile" : activeDirectoryGroup}</h3><p>{selectedOrganism ? "Individual plant research profile and recorded care requirements." : "All plants in this group that are not under an active legal or biosecurity hold. Research entries may be incomplete and are not automatically care recommendations."}</p></div>{!selectedOrganism && <span>{visiblePlantPreviewRecords.filter(plant => plant.subcategory === activeDirectoryGroup).length} plants</span>}</div>
                           <div className="candidate-research-grid">
                             {visiblePlantPreviewRecords.filter(plant => plant.subcategory === activeDirectoryGroup && (!selectedOrganism || (selectedOrganism.kind === 'plant' && selectedOrganism.id === plant.id)) && (plant.commonName + ' ' + plant.scientificName + ' ' + plant.aliases.join(' ')).toLowerCase().includes(directorySearch.toLowerCase())).map(plant => !selectedOrganism ? (
                               <button type="button" className="organism-card-open organism-list-row" key={plant.id} onClick={() => setSelectedOrganism({ kind: 'plant', id: plant.id })}><span><strong>{plant.commonName}</strong></span><ChevronRight size={18}/></button>
                             ) : (
                               <article className="candidate-research-card organism-directory-card" key={plant.id}>
                                 
                                 {plant.imageUrl ? <figure className="plant-catalogue-photo"><img src={plant.imageUrl} alt={`${plant.commonName} (${plant.scientificName})`} loading="lazy" /><figcaption>Photo: {plant.imageCredit}. {plant.imageLicenseUrl ? <a href={plant.imageLicenseUrl} target="_blank" rel="noreferrer">{plant.imageLicense}</a> : plant.imageLicense}{plant.imageNote ? ` · ${plant.imageNote}` : ''}</figcaption></figure> : <div className="plant-photo-pending">Species-specific photo not yet cleared for reuse.</div>}
                                 <h3>{plant.commonName}</h3>
                                 <details className="fish-dossier-details"><summary>Research and identification</summary><p><strong>Scientific name:</strong> <em>{plant.scientificName}</em></p></details>
                                 <p>{plant.summary}</p>
                                 <small><b>Growth form:</b> {plant.care.growthForm} · <b>Placement:</b> {plant.care.placement}</small>
                                 <small><b>Evidence:</b> {plant.evidenceLevel}. {plant.southAfricaRegulatoryReview}</small>
                                 {selectedOrganism?.kind === 'plant' && selectedOrganism.id === plant.id && <section className="organism-requirements"><h4>Plant care requirements</h4><p>These are the recorded care details for this plant. Unrecorded requirements are identified rather than guessed.</p><div className="organism-requirement-list">{[['Growth form',plant.care.growthForm],['Aquarium placement',plant.care.placement],['Growth rate',plant.care.growthRate],['Lighting',plant.care.lightDemand],['CO₂ requirement',plant.care.co2Demand],['Typical height',plant.care.typicalHeight],['Planting or attachment',plant.care.plantingOrAttachment],['Propagation',plant.care.propagation],['Care notes',plant.care.notes.join(' ')],['Can you keep it at home?',plant.southAfricaRegulatoryReview]].map(([label,value])=><div className="organism-requirement-row" key={label}><strong>{label}</strong><span>{value || 'Not yet verified — no confirmed requirement recorded.'}</span></div>)}</div></section>}
                               </article>
                             ))}
                           </div>
                           {visiblePlantPreviewRecords.filter(plant => plant.subcategory === activeDirectoryGroup).length === 0 && <div className="directory-next-level"><h3>No entries yet: {activeDirectoryGroup}</h3><p>No plant catalogue entries are currently assigned to this group.</p></div>}
                           
                           <div className="cross-note"><AlertCircle size={16}/> Plant names and growth-form notes are research leads only. Confirm accepted taxonomy, fully aquatic growth, aquarium husbandry, provenance and South African legal status before publication or use.</div>
                         </div>
                       ) : currentCategory.id === 'plants-algae' ? (
                         <div className="candidate-research-section">
                           <div className="fish-directory-heading"><div><h3>{selectedOrganism ? AQUARIUM_CATALOG.find(record => record.id === selectedOrganism.id)?.commonName || 'Marine plant profile' : activeDirectoryGroup}</h3><p>{selectedOrganism ? 'Marine plant or macroalgae research profile and recorded care requirements.' : 'Marine macroalgae and seagrasses are listed separately from freshwater plants. Each entry includes its own image and source information where verified.'}</p></div>{!selectedOrganism && <span>{AQUARIUM_CATALOG.filter(record => record.domain === 'Organisms' && record.kind === 'plant' && record.categoryId === 'plants-algae' && record.status !== 'legal-review' && record.subcategory === activeDirectoryGroup && record.waterTypes.includes('Marine')).length} entries</span>}</div>
                           <div className="candidate-research-grid">
                             {AQUARIUM_CATALOG.filter(record => record.domain === 'Organisms' && record.kind === 'plant' && record.categoryId === 'plants-algae' && record.status !== 'legal-review' && record.subcategory === activeDirectoryGroup && record.waterTypes.includes('Marine') && (!selectedOrganism || selectedOrganism.id === record.id) && [record.commonName, record.scientificName || '', ...record.aliases].join(' ').toLowerCase().includes(directorySearch.toLowerCase())).map(record => !selectedOrganism ? (
                               <button type="button" className="organism-card-open organism-list-row" key={record.id} onClick={() => setSelectedOrganism({ kind: 'catalogue', id: record.id })}><span><strong>{record.commonName}</strong></span><ChevronRight size={18}/></button>
                             ) : (
                               <article className="candidate-research-card organism-directory-card" key={record.id}>
                                 {record.imageUrl ? <figure className="plant-catalogue-photo"><img src={record.imageUrl} alt={record.commonName} loading="lazy" onError={event => { event.currentTarget.style.display = 'none'; }} /><figcaption>Photo: {record.imageCredit || 'Credit not recorded'} · {record.imageLicense || 'Licence not recorded'} {record.imageSourceUrl && <>· <a href={record.imageSourceUrl} target="_blank" rel="noreferrer">Source and licence</a></>}</figcaption></figure> : <div className="plant-photo-pending">Species-specific photo not yet cleared for reuse.</div>}
                                 <h3>{record.commonName}</h3>
                                 <details className="fish-dossier-details"><summary>Research and identification</summary>{record.scientificName && <p><strong>Scientific name:</strong> <em>{record.scientificName}</em></p>}</details>
                                 <p>{record.summary}</p>
                                 {(() => { const plant = record.sourceRecord as any; const care = plant?.care; return care ? <><small><b>Growth form:</b> {care.growthForm} · <b>Placement:</b> {care.placement}</small><small><b>Evidence:</b> {plant.evidenceLevel || 'Not yet rated'}. {plant.southAfricaRegulatoryReview || 'South African regulatory review pending.'}</small><section className="organism-requirements"><h4>Marine plant care requirements</h4><p>These are the recorded care details for this entry. Unverified requirements are not guessed.</p><div className="organism-requirement-list">{[['Growth form',care.growthForm],['Aquarium placement',care.placement],['Growth rate',care.growthRate],['Lighting',care.lightDemand],['CO₂ requirement',care.co2Demand],['Typical height',care.typicalHeight],['Planting or attachment',care.plantingOrAttachment],['Propagation',care.propagation],['Care notes',(care.notes || []).join(' ')],['Can you keep it at home?',plant.southAfricaRegulatoryReview]].map(([label,value])=><div className="organism-requirement-row" key={label}><strong>{label}</strong><span>{value || 'Not yet verified — no confirmed requirement recorded.'}</span></div>)}</div></section></> : <><small>Detailed species-specific care research is still required.</small>{plant?.southAfricaRegulatoryReview && <small><b>South African legal status:</b> {plant.southAfricaRegulatoryReview}</small>}</>; })()}
                               </article>
                             ))}
                           </div>
                           {AQUARIUM_CATALOG.filter(record => record.domain === 'Organisms' && record.kind === 'plant' && record.categoryId === 'plants-algae' && record.status !== 'legal-review' && record.subcategory === activeDirectoryGroup && record.waterTypes.includes('Marine')).length === 0 && <div className="directory-next-level"><h3>No entries yet: {activeDirectoryGroup}</h3><p>This group remains available for future verified marine plant and algae research.</p></div>}
                         </div>
                        ) : currentCategory.id === 'fish' ? (
                        <div className="fish-preview-directory">
                          <div className="fish-directory-heading">
                            <div><h3>{activeDirectoryGroup}</h3><p>Every fish assigned to this group and water type is listed here. Freshwater entries awaiting water-type confirmation are shown separately and marked in each listing.</p></div>
                            <span>{fishDirectoryCountLabel(visibleFishGroupRecords)}</span>
                          </div>
                          <div className={`fish-preview-grid ${selectedOrganism?.kind === "catalogue" ? "fish-preview-grid-detail" : ""}`}>
                            {displayedFishGroupRecords.map(record => selectedOrganism?.kind === 'catalogue' ? (
                              <article className="candidate-research-card organism-directory-card fish-research-profile" key={record.id}>
                                <button type="button" className="back-button" onClick={() => setSelectedOrganism(null)}><ArrowLeft size={15}/> Back to {activeDirectoryGroup}</button>
                                <FishPhotoSlot record={record} caption={FISH_APPEARANCE_PROFILES[record.id]?.primaryImageCaption} />
                                <h3>{record.commonName}</h3>
                                {record.scientificName && <em className="fish-detail-scientific-name">{record.scientificName}</em>}
                                <FishAppearanceDetails recordId={record.id} />
                                <section className="organism-requirements">
                                  <h4>South African regional legal requirements</h4>
                                  <p>NORTHERN CAPE: Section 43(1) of the Nature Conservation Act 9 of 2009 requires a permit to possess, import, export or transport live fish or spawn unless the exact species is listed in Schedule 6. In the 871 active AA fish, only Common Carp (Cyprinus carpio) matches Schedule 6. That is not a permit exemption for ordinary keeping: section 55 separately prohibits possession, import, export, transport and trade in invasive species, and prohibits breeding or keeping invasive animal specimens. Common Carp therefore has a NO ordinary home-possession warning. Schedule 5 separately lists domesticated ornamental koi as a pet species but does not expressly override section 55; koi status remains NOT YET CHECKED pending written Northern Cape guidance. The other 870 active fish require a section 43 permit for possession, import, export or transport in the Province. Section 44 separately requires a permit to buy or sell live carp, bluegill, trout, black bass and banded tilapia; active Banded Tilapia has that additional warning. Section 41 requires a permit to release live fish into an aquatic system, except for immediate return of an indigenous fish to the same system. GAUTENG: Sections 79–81 of Ordinance 12 of 1983 do not create a general permit requirement to keep a lawfully sourced aquarium fish at home. Section 83 is a sourcing rule: do not receive or possess fish knowing or reasonably suspecting it was caught unlawfully, and keep proof of lawful source. Section 81 requires a permit to import live fish into Gauteng; section 80 requires a permit for the seller of live freshwater fish; section 79 requires a permit to release live fish into waters except for returning it alive to the same waters where it was caught. No general within-Gauteng movement permit is stated in sections 79–83. MPUMALANGA: Sections 62–64 of Act 10 of 1998 similarly regulate release, sale of live freshwater fish and import; possession provisions address fish suspected of unlawful capture. NORTH WEST: Sections 79–81 of Ordinance 12 of 1983 regulate release, sale of live freshwater fish and import; these are not a blanket possession ban. FREE STATE: Section 28 of Ordinance 8 of 1969 requires a permit to import live fish, sell live freshwater fish or release fish into waters. Regulation 12 also requires a permit to keep in captivity any prohibited fish on the Department of Agriculture’s Consolidated List for Freshwater Fish. The exact list was not located and has not been confirmed to be the same as current national NEMBA List 7, so Free State home-keeping status remains NOT YET CHECKED until the exact list is matched. The accessible 1983 Free State Regulations' Regulation 14 says a permit is required to import into the Province, sell alive, or place/release in waters any aquatic animal other than fish. Its broad wording may include aquarium invertebrates such as shrimp, crabs and snails, but “aquatic animal” is not defined in the regulation; the current application of this provision also needs Free State confirmation. It does not expressly name buying or private home possession as restricted activities. LIMPOPO: Section 1 of Act 7 of 2003 defines aquatic biota broadly as organisms that depend on an aquatic environment for survival, including fish, aquatic invertebrates and aquatic plants. Section 57(1)(c) requires a permit to import live aquatic biota into the Province, convey it within the Province, buy or sell it, donate it or receive it as a gift unless the exact species is on the MEC’s Gazette exemption list. Section 57(2) separately controls carrying live aquatic biota through Limpopo. Section 57(1)(b) requires a permit to release live aquatic biota into an aquatic system, except for returning it alive to the same system where it was caught. Section 57(1)(c) does not list simple home possession as a restricted activity. Section 57(1)(d) separately controls possession, cultivation, sale, purchase, donation, receipt as a gift, import, conveyance and placement in water of Schedule 9 aquatic growths. Section 57(1)(a) requires a permit to establish or operate an aquaculture process; managed breeding or production may fall within the Act’s broad definition, so obtain provincial guidance before breeding or producing aquatic biota. The section 57(1)(c) species list published by the MEC has not been located in the accessible sources checked. Section 102 annual Gazette notices concern exemptions granted to specific people; they are separate and do not replace the section 57 species list. Buying, selling, gifting, importing or moving status therefore remains NOT YET CHECKED for each species. KWAZULU-NATAL: Section 139 of Ordinance 15 of 1974 requires approval before stocking waters; section 151 requires a permit to import or export live fish, and trout sales are separately controlled. Section 213C and Schedule 12A require permits to import/export named fauna and flora. WESTERN CAPE: Section 52(a) of Ordinance 19 of 1974 requires a permit to catch or possess fish listed as endangered wild animals in Schedule 1; active AA examples include Amatolacypris trevelyani and Sandelia capensis. Section 57 controls buying/selling and section 58 import/export/transport of specified fish. Check the exact taxon against the schedule. EASTERN CAPE: Section 103 of Act 13 of 2003 requires a permit to catch or possess fish listed as endangered wild animals; sections 108–109 regulate buying/selling and import/export/transport of specified fish. These are province-specific activity rules, not a claim that every fish is prohibited everywhere. MUNICIPALITY: local by-laws can add conditions; confirm the rule for the town or metro where the aquarium is kept. BUFFALO CITY / GREATER EAST LONDON: the official municipal index lists a dedicated Aquarium By-law, PN 93/2000, dated 3 April 2000, for Greater East London and marks a copy available, but the text has not yet been recovered. The 2010 Environmental Health By-law defines animals to include indigenous and other wild or exotic animals, but does not expressly name fish or aquatic invertebrates; section 24 requires written permission for an animal other than an approved pet in a proclaimed township or designated area. Section 86 repeals older by-laws only where they concern a matter regulated by the 2010 by-law and does not name PN 93/2000. Whether the aquarium-specific by-law remains operative, and whether the 2010 definitions or permit rule apply to aquarium livestock, is NOT CHECKED YET. Do not assume a ban or exemption. The index's territorial note is Greater East London; do not extend this result to all of Buffalo City without confirmation. EKURHULENI: the Public Health By-law page was updated on 29 September 2026, but the text available for review is dated 27 November 2009. Section 95 defines an animal to include wild animals; a wild animal is any species not generally domesticated and includes all indigenous animals. The definition of pet does not list fish. Section 96(3) says an animal other than an approved pet may not be kept on a residential plot (called an erf) in a formally declared township. Section 117 requires nature-conservation approval for keeping wild animals on premises that do not meet the enclosure rules, including a 50-metre setback. A separate Ekurhuleni Policy for the Keeping of Livestock defines wild animal to exclude fish, but that policy is not an amendment to the Public Health By-law and does not settle how Chapter 14 applies. The two municipal documents therefore leave the treatment of aquarium fish unclear. Mark Ekurhuleni as NOT YET CHECKED; do not call ordinary fish either banned or permit-free until the City confirms its interpretation in writing. The Police Services By-law section 28(2) refers to wild or dangerous animals, reptiles and insects with an inherent propensity to attack or cause danger or nuisance; it does not expressly name fish, so do not automatically apply it to ordinary aquarium fish. TSHWANE: The City’s current 2017 By-law for Keeping of Animals, Birds and Poultry is still listed on its official Promulgated By-Laws page. Its definition of “animal” is a closed list (cattle, sheep, goats, horses, mules, donkeys, pigs, rabbits, cats and dogs) and does not include fish. The broad “pet” definition does not create a fish-specific permit or home-keeping restriction in the provisions checked. Ordinary home aquarium fish: YES under this municipal animal-keeping by-law, subject to national and provincial restrictions. A separate 2005 Public Amenities By-law applies in municipal parks and facilities: permission or municipal directions are required to bring fish into a public amenity, feed fish there, or introduce/release fish into its lake, dam or river. This does not ban private home aquariums. This note applies only within the City of Tshwane. JOHANNESBURG: The 2004 Public Health By-laws, as amended through 2011, define “animal” to include wild animals. “Wild animal” is defined broadly as an animal of a species not generally domesticated and includes all indigenous species; “pet” means a domestic animal, bird or poultry, and does not name fish. Section 118(3) restricts keeping an animal other than an approved pet on a residential plot (called an erf) in a formally declared township, and section 139 sets enclosure and 50-metre separation rules for wild animals. These definitions may capture aquarium fish, but the by-law does not expressly clarify this. Mark Johannesburg municipal home keeping NOT YET CHECKED; do not assume either a blanket ban or permit-free status. This note applies only within the City of Johannesburg. CAPE TOWN: The Animal Keeping By-law 2021 expressly includes fish as animals. It defines a wild animal as a non-domestic species even if it was born or kept in captivity. Section 28 requires prior approval from the nature-conservation authority and/or a City permit before keeping wild animals on residential premises. On the wording of the by-law, a permit is needed for non-domestic aquarium fish unless the City confirms an exemption. Section 29 also has broad premises-permit wording, but its list of specific residential-premises permits does not mention fish. The City website lists fish as pets and says pets must be registered, but its published application process does not explain how to register aquarium fish. Mark the precise Cape Town fish permit and registration process as NOT YET CHECKED pending written City clarification. ETHEKWINI: The official by-law register still places the Animals By-law 2022 under Draft By-laws. Do not apply that draft as current law. The current Municipal Public Health By-law addresses nuisances and hygiene; no fish-specific private-home aquarium permit was identified in the provisions checked. Mark eThekwini municipal home keeping NOT YET CHECKED until the current approved animal-keeping rules and any relevant policy are confirmed.</p>
                                </section>
                                {record.researchProfile ? (
                                  <>
                                    
                                    <section className="organism-requirements fish-research-checklist">
                                      <h4>Species research — one 12-category profile</h4>
                                      {(record.researchProfile.researchChecklist || []).map(section => {
                                        const categoryNumber = Number((section.section.match(/^\d+/) || ['0'])[0]);
                                        const profile = record.researchProfile!;
                                        const isCorydoradinaeProfile = /^(hoplisoma-|brochis-|gastrodermus-|osteogaster-|corydoras-|aspidoras-|scleromystax-)/.test(profile.id);
                                        // Older researched profiles stored feeding and health facts together in dietAndHealth.
                                        // Split that legacy field sentence-by-sentence so food/diet facts appear under Feeding,
                                        // while actual health cautions remain under Health; never discard either part.
                                        const existingDietHealth = profile.dietAndHealth.replace(/^Beginner food suggestions only:\s*/i, '').trim();
                                        const alreadyAppliedText = (profile.appliedResearchNotes || []).flatMap(note => note.notes).join(' ').toLowerCase();
                                        const legacyDietHealthParts = existingDietHealth
                                          .split(/(?<=[.!?])\s+|;\s+/)
                                          .map(part => part.trim())
                                          .filter(Boolean)
                                          .filter(part => !alreadyAppliedText.includes(part.toLowerCase()));
                                        const isFeedingStatement = (part: string) =>
                                          /\b(feed\w*|food\w*|diet\w*|prey|invertebrate\w*|insect\w*|omnivor\w*|carnivor\w*|piscivor\w*|herbivor\w*|micropredator|forag\w*|pellet\w*|frozen|live|plant matter|algae|crustacean\w*|worm\w*|zooplankton|bloodworm|artemia|daphnia|chironomid|mollusc|prawn\w*|shrimp\w*|detritus|meat|meaty)\b/i.test(part)
                                          && !/no reliable species-specific diet or health profile|diet and health profile remain insufficiently documented/i.test(part);
                                        const legacyFeedingText = legacyDietHealthParts.filter(isFeedingStatement).join('. ');
                                        const legacyHealthText = legacyDietHealthParts.filter(part => !isFeedingStatement(part)).join('. ');
                                        const mappedFields: Record<number, [string, string][]> = {
                                          1: [['Identification and classification', profile.identification], ['Natural range and habitat', profile.originAndHabitat]],
                                          2: [['Adult size and sex differences', profile.adultSizeAndFootprint], ['Lifespan, growth and sourcing', profile.lifespanGrowthSourcing]],
                                          3: isCorydoradinaeProfile ? [] : [['Aquarium size and usable footprint', profile.adultSizeAndFootprint]],
                                          4: [['Water parameters and stability', profile.waterAndStability]],
                                          5: [['Substrate, flow, oxygen and aquarium layout', profile.flowOxygenSubstrate]],
                                          6: categoryNumber === 6 && legacyFeedingText ? [['Feeding guidance', legacyFeedingText]] : [],
                                          7: [['Social structure and behaviour', profile.socialBehaviour]],
                                          8: [['Community suitability — ' + profile.communitySuitability.verdict, profile.communitySuitability.reason]],
                                          9: [['Breeding and reproduction', profile.breeding]],
                                          10: categoryNumber === 10 && legacyHealthText ? [['Health, handling and husbandry cautions', legacyHealthText]] : [],
                                          11: [
                                            ['South African legal and collection status', profile.southAfricaLegal],
                                            
                                          ],
                                          12: []
                                        };
                                        const researchCategoryForLabel = (rawLabel: string, fallbackSection: string) => {
                                          const label = rawLabel.toLowerCase();
                                          if (/common name|scientific name|family|genus|taxonom|synonym|trade identity|natural distribution|natural range|natural habitat|identification|distinguishing feature|wild-caught|captive-bred status/.test(label)) return 1;
                                          if (/adult size|maximum recorded size|sexual difference|sexing|lifespan|growth rate/.test(label)) return 2;
                                          if (/aquarium size|aquarium volume|aquarium dimension|footprint|swimming space|aquarium setup|flow|current|oxygenation|surface movement|filtration/.test(label)) return 3;
                                          if (/temperature|\bpH\b|\bGH\b|\bKH\b|\bTDS\b|water stability|ammonia|nitrite|nitrate|salinity/.test(label)) return 4;
                                          if (/substrate|foraging surface|bottom-dwelling|plant|decoration|wood|rock|cave|shelter|aquascape|aquarium layout/.test(label)) return 5;
                                          if (/feeding|food|diet|nutrition|live prey|frozen prey|portion|leftover|overfeeding|underfeeding|first foods/.test(label)) return 6;
                                          if (/temperament|activity level|preferred swimming region|daytime|dusk|night activity|territorial behaviour|shoaling|schooling|social structure|group size|male-to-female ratio/.test(label)) return 7;
                                          if (/tankmate|compatib|predation risk|shrimp|crayfish|snail|incompatible fish|community suitability/.test(label)) return 8;
                                          if (/breeding|reproduction|courtship|spawning|egg|fry|offspring|parental care|incubation/.test(label)) return 9;
                                          if (/health|disease|parasite|infection|stress indicator|illness|quarantine|medication|handling warning|barbel damage/.test(label)) return 10;
                                          if (/beginner suitability|advanced care|special equipment|special dietary|conservation|south african|legal|import|possession|common identification mistake|look-alike|warning|special consideration|trade naming/.test(label)) return 11;
                                          if (/overall difficulty|main care challenge|essential things|overall care assessment/.test(label)) return 12;
                                          const fallback = Number((fallbackSection.match(/^\d+/) || ['0'])[0]);
                                          return fallback;
                                        };
                                        const notes = (profile.appliedResearchNotes || []).flatMap(note => {
                                          const routedItems = note.notes.filter(item => {
                                            const colon = item.indexOf(':');
                                            const rawLabel = colon > 0 && colon < 90 ? item.slice(0, colon).trim() : '';
                                            return researchCategoryForLabel(rawLabel, note.section) === categoryNumber;
                                          });
                                          return routedItems.length ? [{ ...note, notes: routedItems }] : [];
                                        });
                                        // Turn long research prose into short, readable entries.
                                        // Sentence splitting is deliberately presentation-only: it does not
                                        // invent values or move information to a different template category.
                                        // Keep every displayed sentence and semicolon-separated entry professionally capitalised.
                                        // Only sentence starts are changed; scientific names, abbreviations and measurements retain their case.
                                        const capitaliseInitial = (prefix: string, text: string) =>
                                          /^pH(?:\b|$)/.test(text) ? prefix + text : prefix + text.charAt(0).toUpperCase() + text.slice(1);
                                        const escapeProfileSource = (source: string) => source.replace(/[.*+?^$()|[\]\\]/g, '\\$&');
                                        const profileSourceNames = [...new Set([
                                          ...(profile.sources || []).map(source => source.label.split(/\s+[—–]\s+/)[0].trim()),
                                          'Seriously Fish','FishBase','ScotCat','Glass & Gill','The Australian Museum','Australian Museum',
                                          'A-Z Animals','Creature Companion','The Spruce Pets','Practical Fishkeeping','PubMed',
                                          'Tropical Fish Hobbyist','CAT CHAT','Catfish Study Group','AquaInfo','Fishipedia',
                                          'Aquarist Atlas','Fauna Tropica','Faunafri','SANBI Red List','Eschmeyer’s Catalog of Fishes',
                                          'Landelijk InformatieCentrum Gezelschapsdieren (LICG)',
                                          'Ornamental Aquatic Trade Association (OATA)','Wikimedia Commons'
                                        ])].filter(Boolean).sort((a, b) => b.length - a.length);
                                        const profileSourcePattern = profileSourceNames.map(escapeProfileSource).join('|');
                                        const cleanProfileFact = (value: string) => {
                                          if (!profileSourcePattern) return value;
                                          const sourceNames = new RegExp(profileSourcePattern, 'gi');
                                          const attribution = new RegExp('\\b(?:according to|as reported by|as described by|as noted by|as stated by|as listed by|as recommended by)\s+(?:the\s+)?(?:' + profileSourcePattern + ')\\b[:,]?\\s*', 'gi');
                                          const sourceVerb = new RegExp('\\b(?:' + profileSourcePattern + ')\s+(?:also\s+)?(?:records?|lists?|reports?|recommends?|notes?|states?|indicates?|confirms?|describes?|gives?|shows?|suggests?|says?|estimates?|provides?)\s+', 'gi');
                                          const genericSourceVerb = /\b(?:the )?(?:species care guide|species factsheet|species database|species account|aquarium publication|care guide|factsheet|database|reference|source|website|webpage)\s+(?:also\s+)?(?:records?|lists?|reports?|recommends?|notes?|states?|indicates?|confirms?|describes?|gives?|shows?|suggests?|says?|estimates?|provides?)\s+/gi;
                                          const genericAttribution = /\b(?:according to|as reported in|as described in|as noted in|as stated in|as listed in|as recommended in)\s+(?:the )?(?:species care guide|species factsheet|species database|species account|aquarium publication|care guide|factsheet|database|reference|source|website|webpage)\\b[:,]?\\s*/gi;
                                          return value
                                            .replace(attribution, '')
                                            .replace(genericAttribution, '')
                                            .replace(sourceVerb, '')
                                            .replace(genericSourceVerb, '')
                                            .replace(sourceNames, '')
                                            .replace(/\b(?:the )?(?:species care guide|species factsheet|species database|species account|aquarium publication|care guide|factsheet|database|reference|source|website|webpage)\b/gi, '')
                                            .replace(/\s+([,.;:])/g, '$1')
                                            .replace(/([,;])\s*(?:and|or)\s*(?=[.;,])/gi, '$1 ')
                                            .replace(/\s{2,}/g, ' ')
                                            .trim();
                                        };
                                        const capitaliseEntry = (value: string) => cleanProfileFact(value)
                                          .replace(/^(\s*(?:[-*•▪◦]\s*)?["'“‘([{]*)([a-z].*)$/, (_match, prefix, text) => capitaliseInitial(prefix, text))
                                          .replace(/([.!?]\s+|\n\s*(?:[-*•▪◦]\s*)?["'“‘([{]*)([a-z].*)/g, (_match, boundary, text) => boundary + capitaliseInitial('', text));
                                        const readableParts = (value: string) => value
                                          .split(/(?<=[.!?])\s+(?=[A-Za-z0-9])/)
                                          .flatMap(part => part.split(/;\s+(?=[A-Za-z0-9])/))
                                          .map(part => capitaliseEntry(part.trim()))
                                          .filter(Boolean);
                                        const feedingSubcategoryFor = (value: string, sourceLabel = '') => {
                                          const text = (sourceLabel + ' ' + value).toLowerCase();
                                          if (/fry|yolk sac|newly hatched|first foods|baby brine/.test(text)) return 'Fry feeding frequency and first foods';
                                          if (/juvenile|subadult|growing young/.test(text)) return 'Juvenile feeding frequency';
                                          if (/adult.*feeding frequency|adult maintenance feeding schedule|adult feeding frequency|once daily|once per day|twice daily|feed per day|feeding per day/.test(text)) return 'Adult feeding frequency';
                                          if (/breeding|conditioning diet|recovery feeding|post-spawning|parental care feeding/.test(text)) return 'Breeding and recovery feeding';
                                          if (/portion|measured ration|ration size|underfeed|hollow belly|weight loss|thin(?:ner)?|poor growth|missed meals|body condition|signs of inadequate|overfeed|bloating|excessive feeding|signs of excessive/.test(text)) return 'Portion sizes and signs of inadequate or excessive feeding';
                                          if (/food size|particle size|mouth gape|food preparation|soaking|chopping|softening|sinking food|floating food|prepared food/.test(text)) return 'Food size, preparation and suitable prepared foods';
                                          if (/natural diet|feeding classification|feeding adaptations|wild diet|foraging ecology|feeding ecology|feeding guild|in nature|in the wild|forag|benthic|surface[- ]feeding|piscivor|omnivor|carnivor|herbivor|insectivor|detritivor|planktivor|micropredator|predator/.test(text)) return 'Natural diet, feeding classification and feeding adaptations';
                                          if (/food variety|suitable food types|suitable foods|live food|live prey|frozen food|frozen prey|prepared staple|vegetable|plant matter|algae|variety and rotation|nutritional balance|balanced diet|dietary variety|supplement/.test(text)) return 'Food variety, suitable food types, rotation and nutritional balance';
                                          if (/feeding access|community feeding|competition|outcompet|monopolis|shy|timid|dominant|species-specific.*caution|feeding difficulty|all fish feed|every fish|spread food|leftover|uneaten|food removal|food waste|feeding behaviour|feeding location|delivery|feeding zone|feeding time|feeding duration|daytime|dusk|night|feeding method/.test(text)) return 'Feeding behaviour, food access and feeding management';
                                          return 'Food variety, suitable food types, rotation and nutritional balance';
                                        };
                                        const waterParameterLabel = (rawLabel: string) => {
                                          const label = rawLabel.toLowerCase();
                                          if (/temperature|^temp/.test(label)) return 'Water temperature';
                                          if (/^ph\b/.test(label)) return 'pH';
                                          if (/^gh\b|general hardness/.test(label)) return 'General hardness (GH)';
                                          if (/^kh\b|carbonate hardness/.test(label)) return 'Carbonate hardness (KH)';
                                          if (/^tds\b|total dissolved solids/.test(label)) return 'Total dissolved solids (TDS)';
                                          if (/ammonia/.test(label)) return 'Ammonia';
                                          if (/nitrite/.test(label)) return 'Nitrite';
                                          if (/nitrate/.test(label)) return 'Nitrate';
                                          if (/salinity/.test(label)) return 'Salinity';
                                          if (/stability/.test(label)) return 'Water stability';
                                          return rawLabel || 'Other water guidance';
                                        };
                                        const expandWaterParameterItem = (rawLabel: string, rawValue: string) => {
                                          if (categoryNumber !== 4) return [{ label: rawLabel, value: rawValue }];
                                          if (categoryNumber === 4 && /^KH and TDS$/i.test(rawLabel)) return [
                                            { label: 'Carbonate hardness (KH)', value: rawValue },
                                            { label: 'Total dissolved solids (TDS)', value: rawValue }
                                          ];
                                          if (categoryNumber === 4 && /^Ammonia and nitrite$/i.test(rawLabel)) return [
                                            { label: 'Ammonia', value: rawValue },
                                            { label: 'Nitrite', value: rawValue }
                                          ];
                                          const combined = (/^(common-ground care guidance|water parameters and stability)$/i.test(rawLabel) ? rawValue : (rawLabel ? rawLabel + ': ' : '') + rawValue);
                                          const pattern = /(?:^|[;.]\s*)(Ideal breeding temperature|Breeding temperature|Spawning temperature|Temperature|Temp\.?|pH|GH|KH|TDS|Ammonia(?: and nitrite)?|Nitrite|Nitrate|Salinity|Water stability)\s*(?:\([^)]*\))?\s*(?:—\s*[^:.;]{0,90})?:?\s*/gi;
                                          const matches = [...combined.matchAll(pattern)];
                                          if (!matches.length) return [{ label: waterParameterLabel(rawLabel), value: rawValue }];
                                          return matches.map((match, index) => {
                                            const start = (match.index || 0) + match[0].length;
                                            const end = index + 1 < matches.length ? (matches[index + 1].index || combined.length) : combined.length;
                                            const value = combined.slice(start, end).replace(/^[\s:;,.—-]+|[\s;,.]+$/g, '').trim();
                                            return { label: waterParameterLabel(match[1]), value };
                                          }).filter(item => item.value);
                                        };
                                        // Sex-specific adult sizes are hidden across every fish profile unless species-specific evidence has been explicitly reviewed and approved. Add an ID only after a reliable source establishes a real size difference on a comparable measurement basis.
                                        const verifiedSexSpecificSizeSpecies = new Set<string>([]);
                                        const hasVerifiedSexSpecificSizeEvidence = verifiedSexSpecificSizeSpecies.has(profile.id);
                                        const isUnverifiedSexSpecificSize = (label: string, value: string) => {
                                          if (hasVerifiedSexSpecificSizeEvidence) return false;
                                          const combined = (label + ': ' + value).toLowerCase();
                                          return /adult\s+(?:male|female)\s+size|adult\s+size\s*[—:-]\s*(?:male|female)|(?:males?|females?)\b[^.!?;]{0,100}\b\d+(?:\.\d+)?\s*(?:mm|cm|inches|inch)\b|\b\d+(?:\.\d+)?\s*(?:mm|cm|inches|inch)\b[^.!?;]{0,100}\b(?:males?|females?)\b|(?:males?|females?)[^.!?;]{0,100}\b(?:larger|smaller|longer|shorter)\b|\b(?:larger|smaller|longer|shorter)\b[^.!?;]{0,80}\b(?:males?|females?)\b/i.test(combined);
                                        };
                                        const normaliseSexDifferenceText = (value: string) => value
                                          .replace(/males?\s+grow\s+larger\s+and\s+females?\s+become\s+rounder/gi, 'Females become rounder')
                                          .replace(/females?\s+(?:tend to be\s+)?larger and broader-bodied than males?/gi, 'Females may be broader-bodied than males');
                                        const normaliseCoryLabel = (category: number, rawLabel: string) => {
                                          const label = rawLabel.toLowerCase();
                                          if (category === 2) {
                                            if (/female/.test(label)) return 'Adult female size';
                                            if (/male/.test(label)) return 'Adult male size';
                                            if (/maximum|recorded adult size/.test(label)) return 'Maximum recorded adult size';
                                            if (/adult size|size and measurement/.test(label)) return 'Adult size';
                                          }
                                          if (category === 3) {
                                            if (/flow|current/.test(label)) return 'Water flow and current';
                                            if (/oxygen|surface movement/.test(label)) return 'Oxygenation and surface movement';
                                            if (/footprint|aquarium size|aquarium dimensions/.test(label)) return 'Aquarium size and usable footprint';
                                            if (/swimming space|foraging space/.test(label)) return 'Open swimming and foraging space';
                                            if (/setup/.test(label)) return 'Aquarium setup';
                                          }
                                          if (category === 4) return waterParameterLabel(rawLabel);
                                          if (category === 5) {
                                            if (/substrate/.test(label)) return 'Substrate';
                                            if (/foraging|bottom-dwelling/.test(label)) return 'Open foraging space';
                                            if (/plant|decoration|wood|rock|cave|shelter|aquascape|layout/.test(label)) return 'Aquarium layout and shelter';
                                          }
                                          return rawLabel;
                                        };
                                        const deduplicateEntries = (entries: { key: string; label: string; value: string }[]) => entries.filter((entry, index) => {
                                          const normalised = entry.value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
                                          return !entries.slice(0, index).some(previous =>
                                            previous.label === entry.label &&
                                            previous.value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() === normalised
                                          );
                                        });
                                        const noteEntries = deduplicateEntries(notes.flatMap((note, noteIndex) => note.notes.flatMap((item, itemIndex) => {
                                          if (isUnverifiedSexSpecificSize('', item)) {
                                            const shapeOnly = normaliseSexDifferenceText(item);
                                            if (!shapeOnly || isUnverifiedSexSpecificSize('', shapeOnly)) return [];
                                          }
                                          const displayItem = normaliseSexDifferenceText(item);
                                          const colon = displayItem.indexOf(':');
                                          const rawLabel = colon > 0 && colon < 90 ? displayItem.slice(0, colon).trim() : '';
                                          const rawValue = colon > 0 && colon < 90 ? displayItem.slice(colon + 1).trim() : displayItem;
                                          if (categoryNumber === 6) {
                                            // A combined diet paragraph can contain several distinct kinds of
                                            // feeding guidance. Split it into readable statements first, then
                                            // route each statement to one of the nine approved Feeding categories.
                                            // An explicit field label is retained when it identifies a field;
                                            // broad labels such as "Diet and health" do not override the
                                            // sentence-level evidence.
                                            return readableParts(rawValue).map((part, partIndex) => {
                                              const resolvedLabel = feedingSubcategoryFor(part, rawLabel);
                                              return {
                                                key: note.section + '-' + noteIndex + '-' + itemIndex + '-' + partIndex,
                                                label: capitaliseEntry(resolvedLabel),
                                                value: capitaliseEntry(part)
                                              };
                                            });
                                          }
                                          const expanded = categoryNumber === 4
                                            ? expandWaterParameterItem(rawLabel, rawValue)
                                            : [{ label: normaliseCoryLabel(categoryNumber, rawLabel), value: rawValue }];
                                          return expanded.flatMap((entry, expandedIndex) => readableParts(entry.value).map((part, partIndex) => ({
                                            key: note.section + '-' + noteIndex + '-' + itemIndex + '-' + expandedIndex + '-' + partIndex,
                                            label: entry.label ? capitaliseEntry(entry.label) : '',
                                            value: capitaliseEntry(part)
                                          })));
                                        })));
                                        // Prefer detailed, source-backed category notes over repeating the same broad profile summary.
                                        // Keep the summary when no detailed note exists, so useful profile information is never lost.
                                        const fields = (mappedFields[categoryNumber] || [])
                                          .filter(([, value]) => !([1, 2, 3, 4, 5, 7, 9].includes(categoryNumber) && notes.length > 0 && Boolean(value.trim()) && !(isCorydoradinaeProfile && categoryNumber === 2)))
                                          .flatMap(([label, value], index) => readableParts(value).map((part, partIndex) => ({
                                            key: 'profile-' + categoryNumber + '-' + index + '-' + partIndex,
                                            label: capitaliseEntry(categoryNumber === 6 ? feedingSubcategoryFor(part, label) : label),
                                            value: capitaliseEntry(part)
                                          })))
                                          .filter(field => Boolean(field.value.trim()))
                                          .filter(field => !isUnverifiedSexSpecificSize(field.label, field.value));
                                        const groupEntries = (entries: { key: string; label: string; value: string }[]) =>
                                          deduplicateEntries(entries).reduce((groups, entry) => {
                                            let group = groups.find(item => item.label === entry.label);
                                            if (!group) {
                                              group = { label: entry.label, entries: [] as { key: string; value: string }[] };
                                              groups.push(group);
                                            }
                                            group.entries.push({ key: entry.key, value: entry.value });
                                            return groups;
                                          }, [] as { label: string; entries: { key: string; value: string }[] }[]);
                                        const populatedFeedingGroups = categoryNumber === 6 ? groupEntries([...fields, ...noteEntries]) : [];
                                        // Render all nine approved Feeding categories for every fish profile,
                                        // even when a field has not been researched yet. Empty fields remain
                                        // visible as template headings; only evidence-backed text is shown beneath them.
                                        const feedingGroups = categoryNumber === 6
                                          ? section.items.map(label => ({
                                              label,
                                              entries: populatedFeedingGroups.find(group => group.label === label)?.entries || []
                                            }))
                                          : [];
                                        const structuredGroups = [2, 3, 4, 5].includes(categoryNumber)
                                          ? groupEntries([...fields, ...noteEntries])
                                          : [];
                                        return <details className="fish-research-category" key={section.section}>
                                          <summary><span className="fish-research-category-title">{section.section}</span><span className="fish-research-category-hint">Tap to expand</span></summary>
                                          {(fields.length > 0 || noteEntries.length > 0) && <div className="fish-field-list">
                                            {categoryNumber === 6
                                              ? feedingGroups.map(group => <div className="fish-field-entry" key={group.label}>
                                                  <strong>{group.label}</strong>
                                                  <ul className="fish-profile-bullets">{group.entries.map(entry => <li key={entry.key}>{entry.value}</li>)}</ul>
                                                </div>)
                                              : [2, 3, 4, 5].includes(categoryNumber)
                                                ? structuredGroups.map(group => <div className="fish-field-entry" key={group.label}>
                                                    <strong>{group.label}</strong>
                                                    <ul className={categoryNumber === 4 ? "fish-parameter-values" : "fish-profile-bullets"}>{group.entries.map(entry => <li key={entry.key}>{entry.value}</li>)}</ul>
                                                  </div>)
                                                : <>
                                                    {fields.map(field => <div className="fish-field-entry" key={field.key}>
                                                      <strong>{field.label}</strong>
                                                      <ul className="fish-profile-bullets">{readableParts(field.value).map((part, partIndex) => <li key={field.key + '-' + partIndex}>{part}</li>)}</ul>
                                                    </div>)}
                                                    {groupEntries(noteEntries).map(group => <div className="fish-field-entry" key={group.label || group.entries[0]?.key}>
                                                      {group.label && <strong>{group.label}</strong>}
                                                      <ul className="fish-profile-bullets">{group.entries.map(entry => <li key={entry.key}>{entry.value}</li>)}</ul>
                                                    </div>)}
                                                  </>}
                                          </div>}
                                          {categoryNumber === 4 && isCorydoradinaeProfile && <p className="fish-parameter-glossary">Terms explained: GH means general hardness; KH means carbonate hardness; TDS means total dissolved solids. dGH and dH are degrees of water hardness.</p>}
                                        </details>;
                                      })}
                                    </section>
                                    {record.primaryWaterType === 'Freshwater' && record.waterTypes.includes('Brackish') && <p className="fish-water-compatibility-note">Brackish-water compatible.</p>}
                                    <section className="organism-requirements"><h4>References</h4><div className="guide-sources">{record.researchProfile.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</div><small>Reviewed {record.researchProfile.reviewedOn}. This is a research draft, not a stocking approval. Details without reliable supporting information are omitted rather than shown as placeholders.</small></section>
                                  </>
                                ) : <p>Species-specific research has not yet been added. No care or compatibility recommendation is implied.</p>}
                              </article>
                            ) : (
                              <button type="button" className="organism-card-open organism-list-row" key={record.id} onClick={() => setSelectedOrganism({ kind: 'catalogue', id: record.id })}>
                                <FishPhotoSlot record={record} compact />
                                <span className="organism-list-copy"><strong>{record.commonName}</strong>{record.waterTypeAssignmentPending && <small className="water-type-pending">Water type to confirm</small>}</span>
                                <ChevronRight size={18}/>
                              </button>
                            ))}
                          </div>
                          {displayedFishGroupRecords.length === 0 && <div className="directory-next-level"><h3>{directorySearch ? 'No matching fish' : 'No fish assigned to this group yet'}</h3><p>Every fish record is retained in the GitHub catalogue. Unassigned water types are shown in the freshwater review directory until they can be classified accurately.</p></div>}
                          <div className="cross-note"><AlertCircle size={16}/> Photo slots are ready for all fish. Unassigned photographs show “Photo coming soon”; no care, compatibility or stocking recommendation is implied by a catalogue listing.</div>
                        </div>
                      ) : currentCategory.id === 'snails-molluscs' || currentCategory.id === 'molluscs' || currentCategory.id === 'crustaceans' || currentCategory.id === 'shrimp-crustaceans' || currentCategory.id === 'shrimp' ? (
                        <section className="candidate-research-section">
                          <div className="fish-directory-heading"><div><h3>{activeDirectoryGroup}</h3><p>{activeResearchCandidateCategory === 'Crustaceans' ? 'Marine crustacean' : 'Snail and mollusc'} catalogue candidates. Each entry is individually listed; uncertain taxonomy, water type or husbandry remains flagged for review.</p></div><span>{CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true)).length} entries</span></div>
                          <div className="candidate-research-grid">
                            {selectedResearchCandidate ? <><button type="button" className="back-button" onClick={() => setSelectedResearchCandidate(null)}><ArrowLeft size={15}/> Back to {activeDirectoryGroup}</button><CandidateResearchCard candidate={CATALOGUE_RESEARCH_CANDIDATES.find(candidate => candidate.id === selectedResearchCandidate)!} /></> : CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true) && (candidate.commonName + ' ' + candidate.scientificName + ' ' + (candidate.aliases || []).join(' ')).toLowerCase().includes(directorySearch.toLowerCase())).map(candidate => <button type="button" className="organism-card-open organism-list-row" key={candidate.id} aria-label={`Open ${candidate.commonName} individual entry`} onClick={() => { setSelectedResearchCandidate(candidate.id); }}><span><strong>{candidate.commonName}</strong></span><ChevronRight size={18}/></button>)}
                          </div>
                          {CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true)).length === 0 && <div className="directory-next-level"><h3>No entries assigned to this group yet</h3><p>Other candidates remain under their researched subcategories.</p></div>}
                        </section>
                      ) : (
                        <div className="directory-next-level">
                          <span className="empty-icon"><BookOpen size={24} /></span>
                          <h3>{directorySearch ? `No match for “${directorySearch}”` : `Explore ${selectedSubcategory}`}</h3>
                          <p>This directory page is still awaiting researched records. Verified profiles will appear here when connected.</p>
                          <span className="directory-note">No species records or suitability claims are being invented for this preview.</span>
                        </div>
                      )}
                    </>
                  )}
                  <div className="cross-note"><Layers3 size={17} /> The same canonical species record will be discoverable through every verified applicable water type; categories do not create duplicate species records.</div>
                </div>
              )}

              {active === 'Chemistry' && (
                <div className="chemistry-layout">
                                    <section className="selection-block chemistry-topics-panel">
                    <h2>Understand your water tests</h2>
                    <p className="chemistry-readable">Choose a reading to learn what it means, what can affect it and when action may be needed. Suitable values depend on the species and water type.</p>
                    <div className="topic-grid">{CHEMISTRY_TOPICS.map(topic => <button className={chemistryTopic === topic ? 'topic-chip active' : 'topic-chip'} key={topic} onClick={() => { setChemistryTopic(topic); setSelectedSubcategory(topic); }}>{topic}</button>)}</div>
                    {chemistryTopic === 'start' ? <p className="topic-help">Start with the parameters relevant to your water type and inhabitants: temperature, pH, hardness, alkalinity and the nitrogen-waste readings. The step-by-step aquarium cycling guide is under My Tank → Beginner Tank.</p> : <div className="topic-explainer"><h3>{chemistryTopic}</h3><p>{chemistryTopic.toLowerCase().includes('ammonia') ? 'Ammonia is toxic to aquatic life. Any detectable reading in an established stocked tank needs prompt investigation. Toxicity rises with pH and temperature; confirm the test and check filtration, stocking, dead organisms and recent cleaning or medication.' : chemistryTopic.toLowerCase().includes('nitrite') ? 'Nitrite interferes with oxygen transport in fish. In a stocked aquarium, a detectable result is a warning to check biofiltration, feeding, stocking changes and recent filter disruption. Do not treat a zero reading as proof of a mature system without a stable trend.' : chemistryTopic.toLowerCase().includes('nitrate') ? 'Nitrate is a later-stage nitrogen-cycle product. Interpret the result against species sensitivity, source-water nitrate, feeding, stocking, plants and water-change history; a single universal target is not suitable for every aquarium.' : chemistryTopic.toLowerCase().includes('ph') ? 'pH describes acidity/alkalinity on a logarithmic scale. Stability and species-specific requirements matter; avoid sudden chemical adjustments. Interpret pH alongside KH/alkalinity, source water and salinity.' : chemistryTopic.toLowerCase().includes('hardness') || chemistryTopic.toLowerCase().includes('gh') ? 'General hardness (GH) reflects mainly dissolved calcium and magnesium. It is not the same as KH/alkalinity. Check the needs of the animals and plants and record the test method and units.' : chemistryTopic.toLowerCase().includes('kh') || chemistryTopic.toLowerCase().includes('alkalinity') ? 'KH/alkalinity helps resist rapid pH change. It is distinct from GH. Changes can affect biological stability and should be interpreted with the water source, substrate and livestock requirements.' : chemistryTopic.toLowerCase().includes('salinity') || chemistryTopic.toLowerCase().includes('specific gravity') ? 'Salinity is essential context in marine and brackish systems. Record the instrument, calibration, temperature and units; changes should be gradual and appropriate to the species and life stage.' : 'Record the value, unit, date/time, test kit or meter and water type. Compare with species-specific needs and previous readings rather than relying on a universal target.'}</p><p><strong>Good practice:</strong> repeat unexpected results, test source water where relevant, and record changes over time. Do not add a product based on a reading without checking its label and livestock risks.</p></div>}
                    <div className="chemistry-reference-grid">
                      <article><strong>Temperature</strong><p>Affects metabolism, oxygen availability and toxicity. Record the actual unit and daily range.</p></article>
                      <article><strong>Ammonia</strong><p>Waste from animals and decomposition. Detectable ammonia in a stocked system needs prompt investigation.</p></article>
                      <article><strong>Nitrite</strong><p>An intermediate nitrogen-cycle waste product that can impair oxygen transport in fish.</p></article>
                      <article><strong>Nitrate</strong><p>Accumulating end product; interpret with species sensitivity, source water, plants and maintenance history.</p></article>
                      <article><strong>pH and KH</strong><p>pH is acidity/alkalinity; KH describes buffering capacity. They are related but not interchangeable.</p></article>
                      <article><strong>GH and salinity</strong><p>GH reflects mineral hardness. Salinity/specific gravity is essential for marine and brackish systems.</p></article>
                    </div>
                  </section>

                  <section className="selection-block chemistry-directory-panel">
                    <span className="eyebrow">CHEMISTRY DIRECTORY</span>
                    <h2>Browse water care and treatments</h2>
                    <p className="chemistry-readable">Choose a subject, then a focused subcategory. Each section is designed to open into its own topic or product information page as verified content is added.</p>
                    {!chemistryDirectoryCategory ? (
                      <div className="chemistry-directory-grid">
                        {CHEMISTRY_DIRECTORY.map((category, index) => (
                          <button className="chemistry-directory-tile" key={category.id} onClick={() => { setChemistryDirectoryCategory(category.id); setChemistryDirectorySubcategory(''); setChemistryDirectorySearch(''); }}>
                            <span className="dashboard-number">{String(index + 1).padStart(2, '0')}</span><span><strong>{category.label}</strong><small>{category.description}</small></span><ChevronRight size={18}/>
                          </button>
                        ))}
                      </div>
                    ) : (() => {
                      const category = CHEMISTRY_DIRECTORY.find(item => item.id === chemistryDirectoryCategory)!;
                      const subcategory = category.subcategories.find(item => item.id === chemistryDirectorySubcategory);
                      const matchingSubcategories = category.subcategories.filter(item => (item.label + ' ' + item.description).toLowerCase().includes(chemistryDirectorySearch.toLowerCase()));
                      return (
                        <div className="chemistry-directory-level">
                          <button className="back-button" onClick={() => { if (chemistryDirectorySubcategory) setChemistryDirectorySubcategory(''); else setChemistryDirectoryCategory(''); setChemistryDirectorySearch(''); }}><ArrowLeft size={15}/> {chemistryDirectorySubcategory ? category.label : 'All Chemistry categories'}</button>
                          {!subcategory ? (
                            <>
                              <h3>{category.label}</h3>
                              <p>{category.description}</p>
                              <label className="directory-search"><Search size={17}/><input value={chemistryDirectorySearch} onChange={event => setChemistryDirectorySearch(event.target.value)} placeholder={`Search ${category.label.toLowerCase()}…`}/></label>
                              <div className="chemistry-directory-grid">
                                {matchingSubcategories.map((item, index) => <button className="chemistry-directory-tile" key={item.id} onClick={() => { setChemistryDirectorySubcategory(item.id); setChemistryDirectorySearch(''); }}><span className="dashboard-number">{String(index + 1).padStart(2, '0')}</span><span><strong>{item.label}</strong><small>{item.description}</small></span><ChevronRight size={18}/></button>)}
                              </div>
                              {!matchingSubcategories.length && <p className="topic-help">No matching subcategory. Try another search.</p>}
                            </>
                          ) : (
                            <div className="chemistry-subcategory-page">
                              <h3>{subcategory.label}</h3>
                              <p>{subcategory.description}</p>
                              {chemistryDirectoryCategory === 'water-preparation' && chemistryDirectorySubcategory === 'conditioners' ? (
                                <>
                                  <div className="chemistry-detail-card"><strong>What belongs here?</strong><p>Products labelled to remove chlorine, treat chloramine, address specified dissolved metals, or provide additional protective additives. These are different claims and must be checked separately on the exact product label.</p></div>
                                  <div className="chemistry-detail-grid">
                                    <article><strong>Chlorine removers</strong><p>Products whose label confirms chlorine neutralisation/removal.</p></article>
                                    <article><strong>Chloramine treatment</strong><p>Include only when the label explicitly states chloramine treatment.</p></article>
                                    <article><strong>Combined conditioners</strong><p>Products labelled for both chlorine and chloramine, with dosage and limitations recorded.</p></article>
                                    <article><strong>Metal-treatment claims</strong><p>Record the exact metals named by the manufacturer; do not generalise to all metals.</p></article>
                                    <article><strong>Protective additives</strong><p>Record slime-coat or protective claims as manufacturer claims, not automatically proven health benefits.</p></article>
                                    <article><strong>Multi-purpose conditioners</strong><p>List every stated function separately and distinguish label claims from independent evidence.</p></article>
                                  </div>
                                  <h4>Product examples to verify</h4>
                                  <div className="product-preview-grid">{getCatalogueRecords('Chemistry', chemistryDirectorySubcategory).filter(record => record.kind === 'chemistry-product').map(record => <ProductPreviewCard key={record.id} product={record.sourceRecord as AquariumProductPreview}/>)}</div>
                                  <div className="chemistry-detail-card"><strong>Aqua Chlor — user-suggested product</strong><p>Keep this in the affordable-product research queue. The exact manufacturer, formulation and bottle label still need confirmation before recording what it treats, its dose or whether it handles chloramine as well as chlorine.</p></div>
                                </>
                              ) : (
                                <>
                                  <div className="chemistry-detail-card"><strong>{subcategory.label} information</strong><p>This section is reserved for focused explanations, testing guidance and evidence-checked product references. Product placement follows the selected chemistry subcategory, not a manually assembled general list.</p></div>
                                  <h4>Product references in this subcategory</h4>
                                  <div className="product-preview-grid">{getCatalogueRecords('Chemistry', chemistryDirectorySubcategory).filter(record => record.kind === 'chemistry-product').map(record => <ProductPreviewCard key={record.id} product={record.sourceRecord as AquariumProductPreview}/> )}</div>
                                  {!getCatalogueRecords('Chemistry', chemistryDirectorySubcategory).some(record => record.kind === 'chemistry-product') && <p className="topic-help">No product reference has been assigned here yet. This does not mean the category is unavailable; its educational information can still be developed independently.</p>}
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </section>

                  <section className="selection-block chemistry-treatment-panel">
                    <span className="eyebrow">TREATMENTS AND PRODUCTS</span>
                    <h2>Choose what you are treating</h2>
                    <p className="chemistry-readable">A product that helps one aquarium problem can harm something else in the same tank. Always check the exact label, active ingredients and every inhabitant before using a treatment.</p>
                    <div className="treatment-finder">
                      <h3>What are you trying to solve?</h3>
                      <p>Choose the symptom or test result. The guide explains what to check first and whether a product is actually needed.</p>
                      <div className="treatment-topic-grid">{TREATMENT_GUIDES.map(guide => <button key={guide.id} className={treatmentTopic === guide.id ? 'treatment-topic active' : 'treatment-topic'} onClick={() => setTreatmentTopic(guide.id)}>{guide.title}</button>)}</div>
                      <article className="treatment-guide-card">
                        <span className="eyebrow">BEGINNER ACTION GUIDE</span>
                        <h3>{selectedTreatmentGuide.title}</h3>
                        <p>{selectedTreatmentGuide.whatItMeans}</p>
                        <h4>What to do first</h4>
                        <ol>{selectedTreatmentGuide.firstSteps.map(step => <li key={step}>{step}</li>)}</ol>
                        <h4>What product type should I look for?</h4>
                        <p>{selectedTreatmentGuide.productType}</p>
                        <h4>South African product examples</h4>
                        <div className="treatment-product-examples">{selectedTreatmentGuide.examples.map(example => <article key={example.brand + example.name}><strong>{example.brand} — {example.name}</strong><p>{example.note}</p></article>)}</div>
                        <h4>Important safety checks</h4>
                        <ul className="treatment-safety-list">{selectedTreatmentGuide.cautions.map(item => <li key={item}>{item}</li>)}</ul>
                        <div className="guide-sources"><strong>Sources and label references</strong>{selectedTreatmentGuide.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</div>
                      </article>
                    </div>
                    <div className="treatment-tabs" role="tablist" aria-label="Treatment categories">
                      {['Water','Fish','Plants','Shrimp and other invertebrates'].map(tab => <button role="tab" aria-selected={chemistryTreatmentTab === tab} className={chemistryTreatmentTab === tab ? 'treatment-tab active' : 'treatment-tab'} key={tab} onClick={() => setChemistryTreatmentTab(tab)}>{tab}</button>)}
                    </div>
                    {chemistryTreatmentTab === 'Water' && <div className="treatment-content">
                      <h3>Water treatments</h3>
                      <p>These products are intended to prepare or adjust aquarium water. They do not replace cycling, filtration or testing.</p>
                      <div className="treatment-example-grid">
                        <article><strong>Tap-water conditioner</strong><p>Used when source water contains chlorine or chloramine. Example products shown below: API Stress Coat and Tetra AquaSafe. Dose only according to the exact bottle label and the volume being treated.</p><span className="treatment-tag">Example category · water preparation</span></article>
                        <article><strong>Biological bacteria starter</strong><p>May introduce or support beneficial bacteria in a new or disrupted filter. It does not instantly prove the tank is cycled; keep testing ammonia and nitrite.</p><span className="treatment-tag">Example category · biological support</span></article>
                        <article><strong>pH / KH buffers and mineral products</strong><p>Used only when water testing and livestock requirements show a genuine need. Incorrect or sudden changes can stress animals. Do not chase a number without understanding the source water.</p><span className="treatment-tag">Example category · water chemistry adjustment</span></article>
                      </div>
                      <h3 className="product-preview-title">Water care products — what each one is for</h3>
                      <div className="product-preview-grid">{getCatalogueRecords('Chemistry').filter(record => record.kind === 'chemistry-product' && ['conditioners','buffers','clarifiers'].includes(record.subcategoryId)).map(record => <ProductPreviewCard key={record.id} product={record.sourceRecord as AquariumProductPreview} />)}</div>
                    </div>}
                    {chemistryTreatmentTab === 'Fish' && <div className="treatment-content">
                      <h3>Fish treatments</h3>
                      <p>Choose treatment only after checking symptoms, water quality and likely cause. Poor water quality can look like disease, and medication will not correct an uncycled tank or faulty filter.</p>
                      <div className="treatment-example-grid">
                        <article><strong>External parasite treatments</strong><p>Examples include products labelled for specific external parasites such as white-spot/ich. Confirm the diagnosis and the product's species and temperature instructions first.</p><span className="treatment-tag">Example category · parasite treatment</span></article>
                        <article><strong>Antibacterial treatments</strong><p>Some products are labelled for particular bacterial infections or external lesions. Similar symptoms can have different causes; avoid preventive or guess-based medication.</p><span className="treatment-tag">Example category · bacterial conditions</span></article>
                        <article><strong>Supportive care</strong><p>Clean, stable, well-oxygenated water and an appropriate quarantine setup can be important. Salt is not a universal fish remedy and is unsuitable for some tankmates and plants.</p><span className="treatment-tag">Example category · supportive care</span></article>
                      </div>
                      <div className="treatment-warning"><AlertCircle size={18}/><span><strong>Cross-species warning:</strong> Some fish medicines, especially products containing copper or other invertebrate-toxic ingredients, can kill shrimp, snails and other invertebrates. Some treatments can also affect the biological filter. Check the active ingredient and label before treating a mixed tank; a separate hospital tank may be necessary.</span></div>
                      <h3 className="product-preview-title">Fish medicine product references</h3>
                      <div className="product-preview-grid">{getCatalogueRecords('Chemistry','parasites').filter(record => record.kind === 'chemistry-product').map(record => <ProductPreviewCard key={record.id} product={record.sourceRecord as AquariumProductPreview} />)}</div>
                      <p className="topic-help">These are examples, not a recommendation to medicate without confirming the disease. Read the exact bottle label, check all inhabitants and use the full labelled course.</p>
                    </div>}
                    {chemistryTreatmentTab === 'Plants' && <div className="treatment-content">
                      <h3>Plant treatments and supplements</h3>
                      <p>Plant products are not all medicines. First identify whether the problem is lighting, nutrients, carbon availability, planting position, water conditions or damage.</p>
                      <div className="treatment-example-grid">
                        <article><strong>Plant fertilisers</strong><p>Examples include all-in-one fertilisers and separate macro- or micronutrient supplements. Choose according to plant load, growth, water changes and measured or observed deficiency; more is not automatically better.</p><span className="treatment-tag">Example category · plant nutrition</span></article>
                        <article><strong>Root tabs</strong><p>Examples include substrate fertiliser tablets for rooted plants such as swords and crypts. They are placed in the substrate as directed and are not a substitute for every water-column nutrient.</p><span className="treatment-tag">Example category · root nutrition</span></article>
                        <article><strong>Algae control</strong><p>Identify the algae and correct contributing light, nutrient and maintenance conditions first. Chemical algae treatments can damage plants or non-target animals.</p><span className="treatment-tag">Example category · algae management</span></article>
                      </div>
                      <div className="treatment-warning"><AlertCircle size={18}/><span><strong>Cross-species warning:</strong> Some plant fertilisers contain copper or other trace elements. Correctly dosed products may be safe for their labelled use, but overdosing or unsuitable formulations can harm sensitive shrimp and other invertebrates. Algaecides may harm plants, shrimp, snails or beneficial organisms. Check exact ingredients and dose.</span></div>
                      <p className="topic-help">Named plant-product examples and package images will be added after checking the exact formula, label and South African availability.</p>
                    </div>}
                    {chemistryTreatmentTab === 'Shrimp and other invertebrates' && <div className="treatment-content">
                      <h3>Shrimp, snails and other invertebrates</h3>
                      <p>These animals can be more sensitive to certain treatments than fish. A product marked “aquarium safe” is not automatically safe for every species in every dose.</p>
                      <div className="treatment-example-grid">
                        <article><strong>Invertebrate-safe treatment checks</strong><p>Look for explicit suitability for the exact shrimp, snail or other invertebrate species. Check copper, pesticides, algaecides, salt and other active ingredients carefully.</p><span className="treatment-tag">Check the exact species and label</span></article>
                        <article><strong>Mineral and moulting support</strong><p>Do not add minerals simply because shrimp are present. Check GH, KH, TDS and the species' natural requirements before considering a product.</p><span className="treatment-tag">Example category · measured mineral support</span></article>
                      </div>
                      <div className="treatment-warning"><AlertCircle size={18}/><span><strong>Important:</strong> Never assume a fish medication, plant treatment or algae remover is shrimp-safe. If safety cannot be verified, do not use it in an occupied shrimp tank.</span></div>
                    </div>}
                  </section>

                  <details className="selection-block chemistry-brands">
                    <summary><h2>Brand and product identification</h2><span>Educational information only</span></summary>
                    <p className="chemistry-readable">Brand names are included only to help identify product families and understand label claims. Aquarium Adventures does not direct visitors to shops, dealers, manufacturer sales pages or product-purchase links.</p>
                    <div className="brand-evidence-grid">
                      <article><strong>API</strong><span>Product families include water conditioners, biological filtration support, test kits, pH products and fish treatments. Verify the exact formulation and current label before recording a use.</span></article>
                      <article><strong>Seachem</strong><span>Product families include conditioners, biological filtration products, buffers and specialist planted-aquarium or reef products. Distinguish manufacturer claims from independent evidence.</span></article>
                      <article><strong>Tetra, Sera and JBL</strong><span>Product families cover foods, water preparation, testing and treatments. Each product must be assessed individually; a brand name alone does not establish suitability.</span></article>
                    </div>
                    <div className="cross-note"><BookOpen size={17}/> Product records are educational references, not offers for sale. Future records must state the intended use, exclusions, active ingredients where available, aquarium type, target species, label directions, warnings, evidence source and last-checked date. Product images need reuse permission or a suitable licence.</div>
                  </details>
                </div>
              )}
              {active === 'Food' && (
                <div className="food-layout">
                  <div className="selection-block food-start">
                    <span className="eyebrow">BEGINNER FEEDING GUIDE</span>
                    <h2>What should I feed my aquarium animals?</h2>
                    <p className="food-lead">There is no single food that suits every aquarium animal. Start with the species, its natural diet, mouth size, feeding zone and life stage. Then choose a suitable complete food and add variety where it is appropriate.</p>
                    <div className="food-species-picker">
                      <label htmlFor="food-species-select">Choose a fish to see its feeding guidance</label>
                      <select id="food-species-select" value={foodSpeciesId} onChange={event => setFoodSpeciesId(event.target.value)}>{FISH_PREVIEW_RECORDS.map(fish => <option key={fish.id} value={fish.id}>{fish.commonName}</option>)}</select>
                      {selectedFoodFish && <div className="food-species-result"><strong>{selectedFoodFish.commonName}</strong><p><b>Diet:</b> {selectedFoodFish.diet}</p><p><b>Feeding guidance:</b> {selectedFoodFish.feedingNote}</p><small>Species record: {selectedFoodFish.status}. This guidance is only as complete as the current researched profile; other fish require their own evidence-backed feeding profile.</small></div>}
                    </div>
                    <div className="food-step-grid">
                      <article><b>1</b><strong>Identify the animal</strong><span>Check the species profile first. Fish, shrimp, snails, crabs, corals and other invertebrates can have very different nutritional needs.</span></article>
                      <article><b>2</b><strong>Match the food to its diet</strong><span>Find out whether it is herbivorous, omnivorous, carnivorous, filter-feeding or has a specialised diet. Do not assume an algae wafer suits every bottom-dweller.</span></article>
                      <article><b>3</b><strong>Choose the right size and format</strong><span>Consider mouth size and feeding zone: flakes, micro pellets, floating or sinking pellets, wafers, frozen, live or prepared specialist foods.</span></article>
                      <article><b>4</b><strong>Feed small amounts and observe</strong><span>Follow the product label and species guidance. Watch whether all animals can eat, remove uneaten food and adjust to avoid waste and water-quality problems.</span></article>
                    </div>
                    <div className="chemistry-caution"><AlertCircle size={17}/><span><strong>Important:</strong> Overfeeding can pollute aquarium water. Do not use a generic feeding quantity for every species or tank. Fry, juveniles, adults, breeding animals and sick animals may need different feeding plans.</span></div>
                  </div>
                  <div className="selection-block food-topics-panel">
                    <h2>Learn about food types</h2>
                    <p>Choose a food type to understand what it is, where it may be useful and what to check on a product label.</p>
                    <div className="food-guide-grid">{FOOD_GUIDES.map(guide => <button key={guide.id} className={foodTopic === guide.id ? 'food-guide-tile active' : 'food-guide-tile'} onClick={() => setFoodTopic(guide.id)}><span className="food-guide-symbol">{guide.id === 'spirulina' ? '🌿' : guide.id === 'wafers-tablets' ? '◉' : guide.id === 'frozen-live' ? '❄️' : guide.id === 'flakes' ? '▱' : guide.id === 'marine-foods' ? '🌊' : guide.id === 'shrimp-invert' ? '🦐' : '◈'}</span><strong>{guide.title}</strong><small>{guide.format}</small></button>)}</div>
                    <article className="food-guide-detail">
                      <span className="eyebrow">FOOD TYPE EXPLAINED</span><h3>{selectedFoodGuide.title}</h3><p>{selectedFoodGuide.description}</p>
                      <h4>What does it contain?</h4><p>{selectedFoodGuide.nutrients}</p>
                      <h4>Which fish or animals is it suitable for?</h4><p>{selectedFoodGuide.bestFor}</p>
                      <h4>Examples for educational identification</h4><ul>{selectedFoodGuide.examples.map(item => <li key={item}>{item}</li>)}</ul>
                      <div className="treatment-warning"><AlertCircle size={17}/><span><strong>What to watch for:</strong> {selectedFoodGuide.watchFor}</span></div>
                    </article>

                  </div>
                  <div className="selection-block feeding-guilds">
                    <h2>What do different fish actually eat?</h2>
                    <p>Start with the feeding guild, then confirm the exact species. A fish that swims at the bottom is not automatically an algae eater.</p>
                    <div className="feeding-guild-grid">{FEEDING_GUILDS.map(guild => <article key={guild.name}><h3>{guild.name}</h3><p>{guild.description}</p><small><b>Examples:</b> {guild.examples}</small><small><b>Food direction:</b> {guild.food}</small></article>)}</div>
                  </div>
                  <div className="selection-block food-brands">
                    <h2>Product examples — educational reference only</h2>
                    <p>These names and packaging references help explain food formats. They are not sales listings, endorsements or links to shops. Product image reuse rights still require review.</p>
                    <h3 className="product-preview-title">Products in this food subcategory</h3>
                    <div className="product-preview-grid">{getCatalogueRecords('Food', selectedFoodGuide.id).filter(record => record.kind === 'food-product').map(record => <ProductPreviewCard key={record.id} product={record.sourceRecord as AquariumProductPreview} />)}</div>
                    {!getCatalogueRecords('Food', selectedFoodGuide.id).some(record => record.kind === 'food-product') && <p className="topic-help">No product reference has been assigned to this food subcategory yet. The category remains available for future verified research.</p>}
                    <div className="cross-note"><BookOpen size={16}/> Product examples are educational references only. No retailer links, shop referrals, stock claims or sales relationships are displayed.</div>
                    <div className="guide-sources"><strong>Educational reading</strong>{LEARNING_SOURCES.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</div>
                  </div>
                </div>
              )}

              {active === 'Fault Finding' && (
                <FaultFinding tanks={tanks} selectedTankId={selectedTankId} onSelectTank={setSelectedTankId} onOpenMyAquarium={() => navigate('My Aquarium')} onOpenPlantHealth={() => navigate('Plant Health')} />
              )}

              {active === 'Plant Health' && <AquaticPlantHealth />}

              {active === 'Compatibility Checker' && (
                <div className={`selection-block compatibility-panel${compatibilityCandidate ? " tank-context-active" : ""}`}>
                  <h2>Compatibility Checker</h2>
                  {compatibilityCandidate ? (
                    <div className="tank-compatibility-context">
                      <h3>Proposed addition: {compatibilityCandidate}</h3>
                      <p>This My Aquarium check compares one proposed organism with every animal and plant recorded in the selected tank, including quantities and the tank’s saved conditions.</p>
                      {selectedCompatibilityTank ? <>
                        <h4>Selected tank · {selectedCompatibilityTank.name}</h4>
                        {(selectedCompatibilityTank.fish||[]).map(f=><p key={f.id}>{f.quantity} × {f.name} ({f.group||'Animal'})</p>)}
                        {(selectedCompatibilityTank.plantEntries||[]).map(p=><p key={p.id}>{p.quantity||1} × {p.name} (Plant)</p>)}
                        {!(selectedCompatibilityTank.fish||[]).length&&!(selectedCompatibilityTank.plantEntries||[]).length&&<p>No current inhabitants or plants are recorded. Add them in My Aquarium for a complete community assessment.</p>}
                        <p>Water type: {selectedCompatibilityTank.waterType||'not entered'} · Volume: {selectedCompatibilityTank.volume||'not entered'} L · Temperature: {selectedCompatibilityTank.parameters?.temperature||'not entered'} · pH: {selectedCompatibilityTank.parameters?.ph||'not entered'}</p>
                        <label className="species-entry"><span>Water type used for this check {selectedCompatibilityTank.waterType ? `(tank saved: ${selectedCompatibilityTank.waterType})` : '(not saved on tank yet)'}</span><select value={compatibilityWaterType || (selectedCompatibilityTank.waterType as WaterType) || ''} onChange={event=>setCompatibilityWaterType(event.target.value as WaterType | '')}><option value="">Choose water type…</option><option value="Freshwater">Freshwater</option><option value="Marine">Marine / saltwater</option><option value="Brackish">Brackish</option></select></label>
                        <p className="topic-help">Changing this selection affects this compatibility check only; it does not edit the tank’s saved details.</p>
                      </> : <p>Tank not found. Return to My Aquarium and select it again.</p>}
                      <div className="cross-note"><AlertCircle size={17}/>All recorded tank animals and plants are included. Missing organism evidence or tank readings remain unknown; this is not a safety guarantee.</div>
                      <button className="text-button" onClick={()=>{setCompatibilityCandidate('');setCompatibilityCandidateId('');setSelectedTankId('');setCompatibilitySpecies(['','']);setCompatibilityMessage('');}}>Exit My Aquarium check</button>
                    </div>
                  ) : (
                    <>
                      <p>Choose the water type first, then select exactly two organisms or aquarium items. The checker is available for freshwater, marine and brackish aquariums; this standalone check does not use a saved tank.</p>
                      <label className="species-entry"><span>Water type</span><select value={compatibilityWaterType} onChange={event=>setCompatibilityWaterType(event.target.value as WaterType | '')}><option value="">Choose water type…</option><option value="Freshwater">Freshwater</option><option value="Marine">Marine / saltwater</option><option value="Brackish">Brackish</option></select></label>
                      <div className="species-compare-grid">
                        {compatibilitySpecies.slice(0,2).map((species,index)=><label className="species-entry" key={index}><span>{index===0?'First item':'Second item'}</span><select value={species} onChange={event=>{const next=[...compatibilitySpecies.slice(0,2)];next[index]=event.target.value;setCompatibilitySpecies(next);setCompatibilityMessage('');}}><option value="">Choose an organism or plant…</option>{SELECTABLE_CATALOGUE_ORGANISMS.map(record=><option key={record.id} value={record.id}>{record.commonName}{record.kind==='plant'?' (plant)':record.status==='research-candidate'?' (research candidate)':''}</option>)}</select></label>)}
                      </div>
                      <button className="text-button" onClick={()=>{setCompatibilitySpecies(['','']);setCompatibilityMessage('');}}>Clear both selections</button>
                    </>
                  )}
                  {compatibilityMessage&&<div className="cross-note"><AlertCircle size={17}/>{compatibilityMessage}</div>}
                  {!effectiveCompatibilityWaterType ? <div className="cross-note"><AlertCircle size={17}/>Select Freshwater, Marine or Brackish before running this comparison. The water type helps check whether each selected organism is suitable for that environment.</div> : <CompatibilityAssessment subjects={compatibilitySubjects} tank={compatibilityTankContext} title={compatibilityCandidate?'Proposed addition vs entire tank community':'Direct comparison · exactly two items'}/>}
                  <div className="compatibility-checklist"><h3>Factors considered when evidence is available</h3><div className="group-grid">{['Aggression and territory','Fin-nipping and harassment','Predation and prey size','Adult size and tank footprint','Water parameters and salinity','Group size, age and sex','Breeding behaviour','Food and habitat-zone competition','Life stage and individual variation'].map(item=><span className="group-chip static-chip" key={item}>{item}</span>)}</div></div>
                  <p className="topic-help">The local evidence check may not contain verified information for every organism, especially plants and research candidates. Unresolved results must remain unknown; do not treat missing evidence as compatibility.</p>
                </div>
              )}

              {active === 'AI Search' && (
                <div className="selection-block">
                  <h2>Search Aquarium Adventures</h2>
                  <p>Common names are primary. Search must also recognise scientific names, synonyms, trade names and spelling variations without creating duplicate species records.</p>
                  <label className="search-box"><Search size={18} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search all fish by common name, scientific name or alias…" /></label>
                  {search.trim() && <section className="candidate-research-section" aria-live="polite">
                    <div className="fish-directory-heading"><div><h3>Catalogue matches</h3><p>Search covers every water type. Each fish opens in its primary catalogue location.</p></div><span>{catalogueSearchResults.length} {catalogueSearchResults.length === 1 ? 'match' : 'matches'}</span></div>
                    <div className="candidate-research-grid">
                      {catalogueSearchResults.map(record => <button type="button" className="organism-card-open organism-list-row" key={record.id} onClick={() => openCatalogueSearchResult(record)}>
                        <FishPhotoSlot record={record} compact />
                        <span className="organism-list-copy"><strong>{record.commonName}</strong><small>{record.scientificName || 'Scientific name not recorded'} · Browse under {record.primaryWaterType || record.waterTypes[0] || 'Water type to confirm'}</small></span>
                        <ChevronRight size={18}/>
                      </button>)}
                      {catalogueSearchResults.length === 0 && <div className="directory-next-level"><h3>No catalogue match</h3><p>Try a common name, scientific name, L-number or known synonym.</p></div>}
                    </div>
                  </section>}
                  <div className="ai-search-actions"><button className="primary-button" onClick={() => void runAiSearch()} disabled={aiLoading || !search.trim()}>{aiLoading ? 'Searching…' : 'Search with AI'} <Sparkles size={16}/></button><span>{user ? `Signed in as ${user.email || 'Aquarium Adventures user'}` : 'Sign in to use AI search.'}</span></div>
                  {aiError && <div className="auth-error" role="alert">{aiError}</div>}
                  {aiAnswer && <article className="ai-search-result"><span className="eyebrow">AI-ASSISTED SEARCH · VERIFY BEFORE RELYING</span><p>{aiAnswer}</p>{aiSources.length>0 && <div className="ai-search-sources"><strong>Sources returned by web search</strong>{aiSources.map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</div>}</article>}
                  <div className="cross-note"><AlertCircle size={17} /> AI search recognises common and scientific names, synonyms and spelling variants. Results are research assistance, not verified catalogue profiles.</div>
                  <ImageSearchPanel onRequireSignIn={() => setAuthOpen(true)} />
                </div>
              )}

              {active === 'My Aquarium' && <MyAquarium onTanksChange={next => setTanks(next as unknown as Tank[])} onSelectTank={setSelectedTankId} onCheckAddition={(id,candidateId)=>{const record=SELECTABLE_CATALOGUE_ORGANISMS.find(item=>item.id===candidateId);navigate('Compatibility Checker');setSelectedTankId(id);setCompatibilityWaterType((tanks.find(t=>t.id===id)?.waterType as WaterType) || '');setCompatibilityCandidate(record?.commonName || '');setCompatibilityCandidateId(candidateId);setCompatibilitySpecies(['','']);setCompatibilityMessage('');}} />}
              {active === 'Beginner Tank' && (
                <div className="beginner-tank-page">
                  <div className="selection-block">
                    <span className="eyebrow">MY TANK / START HERE</span>
                    <h2>Build a healthy aquarium step by step</h2>
                    <p className="chemistry-readable">This guide is for someone starting with no aquarium experience. Follow the order: plan first, prepare the water, cycle the filter, test, then add suitable inhabitants slowly. You do not need to buy fish or chemicals before understanding what your tank needs.</p>
                    <section className="beginner-water-types" aria-labelledby="beginner-water-types-title">
                      <h3 id="beginner-water-types-title">First, understand the three water types</h3>
                      <div className="beginner-water-type-grid">
                        <article><strong>Freshwater</strong><p>Has very low salinity, close to 0 ppt (specific gravity close to 1.000). It is the normal starting point for freshwater community and planted aquariums. Do not add marine salt unless the chosen species has a researched need for it.</p></article>
                        <article><strong>Brackish water</strong><p>Is the broad middle range between freshwater and seawater. Natural brackish habitats vary widely (roughly 0.5–30 ppt as an environmental guide, not a universal aquarium target). Low-, medium- and high-brackish setups are different; choose salinity for the exact species and life stage.</p></article>
                        <article><strong>Marine water</strong><p>Uses full-strength seawater salinity, around 35 ppt (specific gravity roughly 1.025–1.026, depending on temperature and instrument). Marine fish and reef animals need stable saltwater conditions; reef tanks also need careful alkalinity, calcium and magnesium management.</p></article>
                      </div>
                      <p className="beginner-water-note"><strong>How to read the difference:</strong> Freshwater is near zero salinity; brackish is a variable estuary range; marine is full-strength seawater. These broad environmental values help explain the three types, but they are not stocking instructions. Specific gravity (SG) depends on temperature and the measuring instrument, so record the instrument, calibration and temperature as well as the reading.</p>
                      <p className="beginner-water-note"><strong>Important:</strong> Choose the water type and exact salinity from the animals' researched long-term needs, not the shop's shelf label. Some fish tolerate more than one salinity, while others change requirements as they mature.</p>
                    </section>
                    <div className="beginner-step-list">
                      <article><b>01</b><div><h3>Choose the right tank and location</h3><p>Decide whether you want freshwater, marine or brackish water. Choose a stable, level location away from direct sunlight and heat sources. Tank size and footprint affect which species can live comfortably.</p><strong>Why it matters:</strong><span>A larger, appropriately stocked volume is generally more stable and gives animals room; a small tank is not automatically easier.</span></div></article>
                      <article><b>02</b><div><h3>Plan the inhabitants before buying</h3><p>Research adult size, group needs, temperament, water conditions, swimming space and whether the species can live with plants, shrimp or snails.</p><strong>Why it matters:</strong><span>Fish sold as small juveniles may grow much larger, eat tankmates or need groups. Compatibility depends on the actual combination and tank, not just species names.</span></div></article>
                      <article><b>03</b><div><h3>Set up equipment and prepare water</h3><p>Install suitable filtration and heating where required. Treat tap water for chlorine or chloramine using a conditioner whose label covers your water supply. Start the filter and provide good oxygenation.</p><strong>Why it matters:</strong><span>Chlorine/chloramine can harm aquatic animals and beneficial bacteria. A water conditioner does not cycle a tank or remove the need for testing.</span></div></article>
                      <article><b>04</b><div><h3>Cycle the aquarium before adding animals</h3><p>Grow beneficial bacteria in the filter using a controlled fishless ammonia source. The bacteria process ammonia into nitrite, then another group processes nitrite into nitrate.</p><strong>Why it matters:</strong><span>Ammonia and nitrite are toxic to fish and invertebrates. Adding fish to produce waste exposes them to the cycling process and is not recommended.</span></div></article>
                      <article><b>05</b><div><h3>Test and confirm the cycle</h3><p>Use appropriate tests for ammonia and nitrite during cycling; also monitor nitrate and the water parameters needed by your chosen species. Follow a reliable fishless-cycle method rather than relying on a fixed number of days.</p><strong>Why it matters:</strong><span>Clear water, bubbles, or a bottle claiming to start bacteria cannot prove the filter is ready. Test results are the evidence.</span></div></article>
                      <article><b>06</b><div><h3>Add inhabitants gradually</h3><p>Only after the cycle is confirmed, acclimate a small, suitable first group. Avoid adding many animals at once. Monitor water quality after each addition and ensure group sizes and tankmates are appropriate.</p><strong>Why it matters:</strong><span>Every new animal adds waste and changes the biological load. Gradual stocking gives the filter time to adjust and makes problems easier to identify.</span></div></article>
                      <article><b>07</b><div><h3>Maintain the aquarium</h3><p>Keep the filter running, perform appropriate partial water changes, remove excess waste, feed carefully and monitor the animals. Clean filter media gently in removed aquarium water when needed; do not replace all biological media at once.</p><strong>Why it matters:</strong><span>Over-cleaning or replacing the filter media can remove beneficial bacteria and cause ammonia or nitrite spikes.</span></div></article>
                    </div>
                    <section className="beginner-brackish-guide" aria-labelledby="beginner-brackish-title">
                      <span className="eyebrow">BRACKISH BEGINNER GUIDE</span>
                      <h3 id="beginner-brackish-title">How to set up a brackish aquarium</h3>
                      <p>Plan the exact fish and their adult requirements before mixing salt. A low-salinity goby setup and a system for adult monos or scats are not interchangeable.</p>
                      <ol>
                        <li><strong>Research the target first.</strong> Record the species-specific salinity range (SG or ppt), temperature, pH, hardness, adult size, social needs and any change required as the fish matures. Do not use a generic “brackish” target such as 1.005 for every species.</li>
                        <li><strong>Choose suitable equipment.</strong> Use a tank and filter sized for the adult animals, a heater if required, thermometer, good circulation and a secure lid for jumpers. Choose substrate, decor and plants that tolerate the intended salinity. Do not assume ordinary freshwater plants will survive.</li>
                        <li><strong>Mix water outside the aquarium.</strong> Use conditioned tap water or appropriately prepared RO water, then add a proper marine/reef salt mix according to its instructions. Do not substitute table salt, freshwater aquarium salt, livebearer salt or pond salt.</li>
                        <li><strong>Measure before adding it.</strong> Let the salt dissolve fully and bring the replacement water close to tank temperature. Check salinity with a correctly calibrated refractometer or suitable hydrometer. Match the species' target; never calculate a dose from a generic spoon-per-litre recipe.</li>
                        <li><strong>Cycle the filter before stocking.</strong> Fishless cycling is still required. Test ammonia and nitrite and confirm the filter can process the ammonia source before adding animals. Clear water or a fixed number of days does not prove a cycle is complete.</li>
                        <li><strong>Keep salinity steady.</strong> Salt does not evaporate with water. For evaporation top-ups, add fresh conditioned water only. For water changes, prepare a separate replacement batch at the same target salinity and a similar temperature, then verify it before use.</li>
                        <li><strong>Acclimate carefully.</strong> Ask what salinity the fish are currently kept in. Plan a gradual, species-appropriate transition; do not rapidly raise salinity or pour concentrated salt into a tank containing animals.</li>
                        <li><strong>Check every tankmate.</strong> Confirm that fish, plants, snails, shrimp and other invertebrates can all tolerate the chosen salinity. A species that tolerates brackish water is not automatically compatible with every brackish species.</li>
                      </ol>
                      <p className="beginner-water-note"><strong>Remember:</strong> Low, medium and high brackish are useful descriptions, not universal care targets. Follow verified species-specific evidence, especially for fish that move from brackish juvenile habitats to more marine adult conditions.</p>
                      <p className="beginner-water-note"><strong>Local listing caution:</strong> Wazeer's brackish category explicitly labels the Arrowhead Puffer and Dwarf Pea Puffer as 100% freshwater. This is why a category heading must never replace checking the individual species' actual water requirements.</p>
                      <div className="beginner-reading-links">
                        <strong>Further reading</strong>
                        <a href="https://www.tropicalaquarium.co.za/threads/brackish-water-an-introduction-and-guide.5546/" target="_blank" rel="noreferrer">Tropical Aquariums SA — Brackish water introduction (community guide, 2010)</a>
                        <a href="https://www.wazeersaquariums.co.za/tropical/brackish-water-fish" target="_blank" rel="noreferrer">Wazeer's Aquariums — Brackish fish category (check individual species notes)</a>
                        <a href="https://www.aquariumcoop.com/blogs/aquarium/brackish-aquarium" target="_blank" rel="noreferrer">Aquarium Co-Op — Brackish aquarium setup and maintenance</a>
                        <a href="https://ornamentalfish.org/what-we-do/advice-information/care-sheets/brackish-fish/how-to-look-after-monos-scats-archerfish/" target="_blank" rel="noreferrer">OATA — Species-specific guidance for monos, scats and archerfish</a>
                      </div>
                    </section>
                    <div className="chemistry-caution"><AlertCircle size={18}/><span><strong>Beginner rule:</strong> Do not add medicine, salt, pH adjusters or algae treatment “just in case”. Identify the problem, test the water and check whether the product is safe for every fish, plant, shrimp and snail in the aquarium.</span></div>
                    <div className="tank-tools-grid">
                      <button className="tank-tool-card" onClick={() => navigate('Chemistry')}><FlaskConical size={21}/><strong>Learn water chemistry</strong><span>Understand cycling, tests and treatments.</span><b>Open Chemistry <ChevronRight size={15}/></b></button>
                      <button className="tank-tool-card" onClick={() => navigate('Compatibility Checker')}><HeartPulse size={21}/><strong>Check tankmates</strong><span>Understand the risks before buying new animals.</span><b>Check compatibility <ChevronRight size={15}/></b></button>
                      <button className="tank-tool-card" onClick={() => navigate('My Aquarium')}><Waves size={21}/><strong>Set up My Aquarium</strong><span>Create your tank and add its details.</span><b>Open My Aquarium <ChevronRight size={15}/></b></button>
                    </div>
                  </div>
                </div>
              )}

            </section>
          )}
          <footer><strong className="footer-brand">Aquarium Adventure</strong><span className="footer-slogan">Your addiction. Our solution.</span><span className="footer-meta">© Aquarium Adventure <span>•</span> GitHub development preview — catalogue records and personal data are not connected yet.</span></footer>
        </main>
      </div>
      {authOpen && <div className="auth-modal-backdrop" role="presentation" onClick={() => setAuthOpen(false)}><div className="auth-modal" role="dialog" aria-modal="true" aria-label="Sign in to Aquarium Adventures" onClick={event => event.stopPropagation()}><AuthPanel onClose={() => setAuthOpen(false)} /></div></div>}
      {menuOpen && <button className="scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
    </div>
    </CatalogueImageOverridesContext.Provider>
  );
}

export default App;
