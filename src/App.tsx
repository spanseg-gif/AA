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
  CHEMISTRY_DIRECTORY, WATER_TYPE_LABELS,
  WATER_TYPE_CATEGORIES, type WaterType, FISH_PREVIEW_RECORDS,
  CATALOGUE_RESEARCH_CANDIDATES as BASE_CATALOGUE_RESEARCH_CANDIDATES,
  type AquariumProductPreview, type CanonicalCatalogueRecord, TREATMENT_GUIDES, FOOD_GUIDES, FEEDING_GUILDS,
  LEARNING_SOURCES, CATALOGUE_COUNTS, getCatalogueRecords, AQUARIUM_CATALOG as BASE_AQUARIUM_CATALOG, FISH_CATALOGUE_RECORDS as BASE_FISH_CATALOGUE_RECORDS, PLANT_PREVIEW_RECORDS, PLANT_LEGAL_REVIEW_RECORDS,
} from './data/aquarium-catalog';
import MyAquarium from './components/MyAquarium';
import CompatibilityAssessment from './components/CompatibilityAssessment';
import AquaticPlantHealth from './components/AquaticPlantHealth';
import Medical from './components/Medical';
import FaultFinding from './components/FaultFinding';
import { useAuth } from './auth/AuthContext';
import { FISH_APPEARANCE_PROFILES, type FishAppearancePhoto } from './data/fish-appearance-profiles';
import AuthPanel from './components/AuthPanel';
import ImageSearchPanel from './components/ImageSearchPanel';
import { supabase } from './auth/supabase';
import { getTfaAquariumGuide } from './data/tfa-aquarium-guides';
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
].filter(record => !isHomeKeepingProhibited(record.researchProfile?.southAfricaLegal || (record.sourceRecord as any)?.profile?.southAfricaStatus || (record.sourceRecord as any)?.southAfricaRegulatoryReview));
const FISH_CATALOGUE_RECORDS: CanonicalCatalogueRecord[] = [
  ...BASE_FISH_CATALOGUE_RECORDS.filter(record => record.id !== 'apistogramma-agassizii'),
  agassizDwarfCichlidAddition,
].filter(record => !isHomeKeepingProhibited(record.researchProfile?.southAfricaLegal || (record.sourceRecord as any)?.profile?.southAfricaStatus || (record.sourceRecord as any)?.southAfricaRegulatoryReview));
const ACTIVE_CATALOGUE_RESEARCH_CANDIDATES = BASE_CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => !isHomeKeepingProhibited(candidate.profile?.southAfricaStatus));
const SELECTABLE_CATALOGUE_ORGANISMS = AQUARIUM_CATALOG.filter(record => record.status !== 'legal-review' && (record.mainCategory !== 'Fish' || record.status === 'published') && (record.kind === 'species' || record.kind === 'research-candidate' || record.kind === 'plant')).sort((a,b) => String(a.commonName ?? '').localeCompare(String(b.commonName ?? '')));
type Page = 'Home' | 'Project Progress' | 'Research Library' | 'Fresh Water' | 'Marine Water' | 'Brackish Water' | 'Chemistry' | 'Food' | 'AI Search' | 'My Aquarium' | 'Beginner Tank' | 'Fault Finding' | 'Plant Health' | 'Compatibility Checker' | 'Medical Care';
const CHEMISTRY_TREATMENT_GUIDES = TREATMENT_GUIDES.filter(guide => guide.id !== 'white-spots');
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


function isCatalogueRecordVisibleInWaterType(record: CanonicalCatalogueRecord, waterType: WaterType | null) {
  if (!waterType) return false;
  // Unresolved fish are shown only in the first evidence-backed habitat bucket,
  // with an explicit pending label rather than as a confirmed water type.
  if (record.mainCategory === 'Fish' && record.waterTypeAssignmentPending === true) {
    const pendingHome = record.waterTypes.includes('Freshwater') ? 'Freshwater'
      : record.waterTypes.includes('Brackish') ? 'Brackish'
        : record.waterTypes.includes('Marine') ? 'Marine' : 'Freshwater';
    return waterType === pendingHome;
  }
  // Plants and molluscs may be applicable to more than one aquarium water type.
  // Their waterTypes array controls visibility; a single primary type must not hide them.
  if (record.mainCategory === 'Snails and molluscs' || record.mainCategory === 'Aquatic plants' || record.mainCategory === 'Marine plants and algae') {
    return record.waterTypes.includes(waterType);
  }
  // Researched fish and other single-home records retain one primary browse location.
  if (record.primaryWaterType) return record.primaryWaterType === waterType;
  return record.waterTypes.includes(waterType);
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
    ? 'AI-generated'
    : ownerConfirmedExact
      ? 'Exact fish match confirmed by Aquarium Adventures owner'
      : aiGeneratedPending
        ? 'AI-generated'
        : lookalikeAuthorised
          ? 'Lookalike image · not an exact species photograph' + (compact ? '' : (lookalikeDetail ? ' — ' + lookalikeDetail : ''))
          : lookalikeCandidate
            ? 'Lookalike candidate · compare and authorise before confirmation' + (compact ? '' : (lookalikeDetail ? ' — ' + lookalikeDetail : ''))
            : reviewCandidate
              ? 'Image candidate · species identity and photo quality not yet confirmed'
              : '';
  const photoAvailable = showImage && !failed && Boolean(displayRecord.imageUrl);
  const canManage = isAdmin;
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
    return (
      <>
        {canManage ? (
          <button type="button" className="fish-photo-manage-trigger fish-photo-slot-compact-trigger" onClick={() => setActionsOpen(true)} aria-label={'Manage photograph for ' + displayRecord.commonName}>
            {photoContent}
          </button>
        ) : (
          <span className="fish-photo-slot fish-photo-slot-compact" aria-label={'Photo of ' + displayRecord.commonName}>{photoContent}</span>
        )}
        {actionsOpen && canManage && (
          <div className="fish-photo-dialog-backdrop" role="presentation" onClick={() => setActionsOpen(false)}>
            <section className="fish-photo-action-dialog" role="dialog" aria-modal="true" aria-label={'Photo actions for ' + displayRecord.commonName} onClick={event => event.stopPropagation()}>
              <button type="button" className="fish-photo-dialog-close" onClick={() => setActionsOpen(false)} aria-label="Close">×</button>
              <h4>{displayRecord.commonName}</h4>
              <p>What would you like to do with this photo?</p>
              <button type="button" className="secondary-button" onClick={() => { setActionsOpen(false); window.dispatchEvent(new CustomEvent('aa-additional-photo-open', { detail: record.id })); }}>Add photo</button>
              <button type="button" className="primary-button" onClick={() => { setActionsOpen(false); setUploadOpen(true); }}>Replace photo</button>
              <button type="button" className="secondary-button" onClick={() => setActionsOpen(false)}>Cancel</button>
            </section>
          </div>
        )}
        {uploadOpen && canManage && (
          <div className="fish-photo-dialog-backdrop" role="presentation" onClick={closeDialogs}>
            <section className="fish-photo-upload-dialog" role="dialog" aria-modal="true" aria-label={'Upload photograph for ' + displayRecord.commonName} onClick={event => event.stopPropagation()}>
              <div className="fish-photo-upload-dialog-heading">
                <strong>Replace photograph</strong>
                <button type="button" className="fish-photo-dialog-close" onClick={closeDialogs} aria-label="Close">×</button>
              </div>
              <FishPhotoUploadPanel record={displayRecord} />
            </section>
          </div>
        )}
      </>
    );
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

function getHomeKeepingLegalSummary(value?: string): 'Yes' | 'With a permit' | 'No' | '' {
  const legal = (value || '').toLowerCase();
  // This answer is only about ordinary home keeping, not import, sale, collection, transport or release.
  if (/\b(no ordinary home[- ]possession|home keeping:\s*no|home[- ]keeping\s*[:=]\s*no|must not be kept at home|not allowed to keep at home|home possession.{0,50}(?:prohibited|not allowed)|prohibited.{0,50}(?:home possession|keeping at home|private possession))\b/.test(legal)) {
    return 'No';
  }
  // A verified possession/keeping permit is distinct from import, trade or collection permits.
  if (/\b(?:home keeping|home[- ]keeping|home possession|ordinary home possession).{0,140}(?:permit needed|permit required|requires? a permit)\b|\b(?:permit needed|required)\s+(?:to keep|for home keeping|for home possession)\b|\brequires? a permit to (?:keep|possess)\b|\bpossession permit required\b|\bpermit to possess any live fish\b|\bsection\s+\d+[\w()]*\s+requires? a permit to keep\b|\bsection\s+\d+[\w()]*\s+requires? a permit to possess\b/.test(legal)) {
    return 'With a permit';
  }
  // If home-keeping legality itself is unresolved, leave the answer empty.
  if (/(?:home[- ]keeping|home possession|ordinary home possession|keeping at home)[\s\S]{0,140}(?:not checked|not yet checked|not verified|unresolved|unclear)|(?:not checked|not yet checked|not verified|unresolved|unclear)[\s\S]{0,140}(?:home[- ]keeping|home possession|ordinary home possession|keeping at home)/.test(legal)) {
    return '';
  }
  // "Yes" must be an explicit, completed home-keeping assessment; never infer it from silence.
  if (/\byes\s*[—:-]\s*(?:no south african )?home[- ]keeping (?:restriction|prohibition) has been identified\b|\bhome[- ]keeping:\s*yes\b/.test(legal)) {
    return 'Yes';
  }
  return '';
}

function isHomeKeepingProhibited(value?: string) {
  return getHomeKeepingLegalSummary(value) === 'No';
}

function CandidateResearchCard({ candidate, compact = false, onOpen }: { candidate: (typeof ACTIVE_CATALOGUE_RESEARCH_CANDIDATES)[number]; compact?: boolean; onOpen?: () => void }) {
  if (compact) return (
    <button type="button" className="organism-card-open organism-list-row" onClick={onOpen} aria-label={`Open ${candidate.commonName} individual entry`}>
      <span><strong>{candidate.commonName}</strong></span><ChevronRight size={18}/>
    </button>
  );
  if (candidate.category === 'Fish') return <div className="fish-detail-blank" style={{ minHeight: '65vh', background: '#fff', width: '100%' }} aria-label={'Fish profile for ' + candidate.commonName}><FishPhotoSlot record={candidate as unknown as CanonicalCatalogueRecord & { imageNotes?: string; imageStatus?: string }} /></div>;
  return (
    <article className="candidate-research-card organism-directory-card">
      <FishPhotoSlot record={candidate as unknown as CanonicalCatalogueRecord & { imageNotes?: string; imageStatus?: string }} />
      <h3>{candidate.commonName}</h3>
      <p>{candidate.summary}</p>
      <details className="fish-dossier-details"><summary>Research and identification</summary><p><strong>Scientific name:</strong> <em>{candidate.scientificName}</em></p>{!/(south african|legal|permit|prohibited|possession|import|nemba)/i.test(candidate.caution || '') && <small><b>Important:</b> {candidate.caution}</small>}
      {candidate.profile && <section className="organism-requirements"><h4>Care and compatibility</h4><div className="organism-requirement-list">
        {[
          ['Identification', candidate.profile.identification], ['Origin', candidate.profile.origin], ['Natural habitat', candidate.profile.habitat],
          ['Aquarium requirements', candidate.profile.aquariumRequirements],
          ['Substrate', candidate.profile.substrate], ['Filtration', candidate.profile.filtration], ['Lighting', candidate.profile.lighting],
          ['Water parameters', candidate.profile.waterParameters], ['Temperature', candidate.profile.temperature], ['Feeding', candidate.profile.feeding],
          ['Suitable tankmates', candidate.profile.suitableTankmates], ['Incompatible species', candidate.profile.incompatibleSpecies],
          ['Common problems', candidate.profile.commonProblems],
          ['Community suitability', candidate.profile.communitySuitability ? candidate.profile.communitySuitability.verdict + ': ' + candidate.profile.communitySuitability.reason : undefined],
          ['Breeding conditions', candidate.profile.reproduction?.breedingConditions], ['Eggs or young', candidate.profile.reproduction?.eggsOrYoung],
          ['Parental care', candidate.profile.reproduction?.parentalCare], ['Research status', candidate.profile.researchStatus],
        ].map(([label, value]) => <div className="organism-requirement-row" key={label}><strong>{label}</strong><span>{(value || 'Not yet verified — no confirmed species-specific information recorded.')}</span></div>)}
      </div></section>}
      {/* Regulatory research remains internal and is not displayed on public candidate cards. */}
      {(candidate.researchNotes?.length ?? 0) > 0 && <ul>{candidate.researchNotes?.filter(note => !/(south african|legal|permit|prohibited|possession|import requirement|nemba|reference|source:|tropical fish|tfa|ecaac|gbif|worms|itis|usgs|fluval|practical fishkeeping|shrimp farm|azaqua|aquarium industries|australian museum|museums victoria|fws|us fish and wildlife|kba|key biodiversity areas|aquagreen|seriously fish|wirbellose|blackwater botanical|ncbi|catalogue of life|iucn red list|world register of marine species)/i.test(note)).map((note, index) => <li key={index}>{note}</li>)}</ul>}
      {(candidate.references?.length ?? 0) > 0 && <p className="organism-profile-references"><strong>References:</strong> {[...new Set(candidate.references?.map(reference => { const match = reference.match(/https?:\/\/([^/\s]+)/i); return match ? match[1].replace(/^www\./, '') : reference.trim().split(/[—–-]/)[0].trim(); }).filter(Boolean))].join(' · ')}</p>}
      </details>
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


type SearchableOrganismPickerProps = {
  records: CanonicalCatalogueRecord[];
  value: string;
  label: string;
  onChange: (value: string) => void;
};

function SearchableOrganismPicker({ records, value, label, onChange }: SearchableOrganismPickerProps) {
  const selected = records.find(record => record.id === value);
  const [query, setQuery] = useState(selected?.commonName ?? '');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setQuery(selected?.commonName ?? '');
  }, [selected?.id, selected?.commonName]);

  const matches = useMemo(() => {
    const normalise = (value: string) => value.toLocaleLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '');
    const term = normalise(query.trim());
    if (!term) return records.slice(0, 30);
    return records.filter(record => normalise([
      record.commonName,
      record.scientificName ?? '',
      ...(record.aliases ?? []),
      record.mainCategory ?? '',
      record.subcategory ?? ''
    ].join(' ')).includes(term)).slice(0, 30);
  }, [records, query]);

  return (
    <label className="species-entry searchable-species-entry">
      <span>{label}</span>
      <input
        type="search"
        value={query}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onChange={event => { setQuery(event.target.value); setOpen(true); if (value) onChange(''); }}
        placeholder="Search common name, scientific name or alias…"
        autoComplete="off"
        aria-label={label + ' search'}
      />
      {open && (
        <div className="species-picker-results" role="listbox" aria-label={label + ' results'}>
          {matches.length ? matches.map(record => (
            <button
              type="button"
              role="option"
              aria-selected={record.id === value}
              key={record.id}
              onMouseDown={event => event.preventDefault()}
              onClick={() => { onChange(record.id); setQuery(record.commonName); setOpen(false); }}
            >
              <strong>{record.commonName}</strong>
              <small>{record.scientificName || 'Scientific name not recorded'}{record.aliases?.length ? ' · aliases searchable' : ''}</small>
            </button>
          )) : <p>No matching catalogue records. Try a common name, scientific name or alias.</p>}
        </div>
      )}
      {selected && <small className="species-picker-selected">Selected: {selected.commonName}</small>}
    </label>
  );
}

type ComparisonSortKey = 'commonName' | 'scientificName' | 'adultSizeAndFootprint' | 'waterAndStability' | 'compatibility';

function SearchableComparisonDirectory({ records }: { records: CanonicalCatalogueRecord[] }) {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<ComparisonSortKey>('commonName');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const results = useMemo(() => {
    const normalise = (value: string) => value.toLocaleLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '');
    const fish = records.filter(record => record.mainCategory === 'Fish');
    const term = normalise(query.trim());
    const filtered = term ? fish.filter(record => {
      const profile = record.researchProfile;
      const searchable = [
        record.commonName, record.scientificName ?? '', ...record.aliases,
        record.summary, record.subcategory, record.waterTypes.join(' '),
        profile?.adultSizeAndFootprint ?? '', profile?.waterAndStability ?? '',
        profile?.communitySuitability?.verdict ?? '', profile?.communitySuitability?.reason ?? ''
      ].join(' ');
      return normalise(searchable).includes(term);
    }) : fish;
    const value = (record: CanonicalCatalogueRecord) => {
      const profile = record.researchProfile;
      if (sortKey === 'commonName') return record.commonName;
      if (sortKey === 'scientificName') return record.scientificName ?? '';
      if (sortKey === 'adultSizeAndFootprint') return profile?.adultSizeAndFootprint ?? '';
      if (sortKey === 'waterAndStability') return profile?.waterAndStability ?? '';
      return profile?.communitySuitability?.verdict ?? '';
    };
    return [...filtered].sort((a,b) => {
      const comparison = value(a).localeCompare(value(b), undefined, { sensitivity: 'base', numeric: true });
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [records, query, sortKey, sortDirection]);

  const sort = (key: ComparisonSortKey) => {
    if (sortKey === key) setSortDirection(current => current === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDirection('asc'); }
  };
  const heading = (key: ComparisonSortKey, label: string) => (
    <th aria-sort={sortKey === key ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}>
      <button type="button" onClick={() => sort(key)}>{label}{sortKey === key ? (sortDirection === 'asc' ? ' ↑' : ' ↓') : ' ↕'}</button>
    </th>
  );
  const shown = results.slice(0, 40);

  return (
    <section className="searchable-comparison-directory">
      <div className="comparison-directory-heading">
        <div><h3>Fish comparison</h3><p>Search by common name, scientific name, alias, adult size, tank footprint or water needs. Select a column heading to sort.</p></div>
        <span>{results.length} matches</span>
      </div>
      <label className="comparison-directory-search"><Search size={17}/><input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search the fish catalogue…" aria-label="Search fish comparison"/></label>
      <div className="comparison-table-wrap">
        <table className="fish-comparison-table">
          <thead><tr>
            {heading('commonName','Fish')}
            {heading('scientificName','Scientific name')}
            {heading('adultSizeAndFootprint','Adult size & tank')}
            {heading('waterAndStability','Water requirements')}
            {heading('compatibility','Compatibility')}
          </tr></thead>
          <tbody>
            {shown.map(record => {
              const profile = record.researchProfile;
              return <tr key={record.id}>
                <td><strong>{record.commonName}</strong><small>{record.waterTypes.join(' · ') || 'Water type pending'}</small></td>
                <td><em>{record.scientificName || 'Not recorded'}</em></td>
                <td>{profile?.adultSizeAndFootprint || 'Research pending'}</td>
                <td>{profile?.waterAndStability || 'Research pending'}</td>
                <td><strong>{profile?.communitySuitability?.verdict || 'Not assessed'}</strong><small>{profile?.communitySuitability?.reason || 'Compatibility evidence is not yet available.'}</small></td>
              </tr>;
            })}
            {!shown.length && <tr><td colSpan={5}>No matching fish. Try a different common name, scientific name or care term.</td></tr>}
          </tbody>
        </table>
      </div>
      {results.length > shown.length && <p className="comparison-directory-footnote">Showing the first {shown.length} matches. Add another search term to narrow the results.</p>}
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
  const [chemistryTreatmentTab, setChemistryTreatmentTab] = useState('Water');
  const [chemistrySection, setChemistrySection] = useState('');
  const [chemistryDirectoryCategory, setChemistryDirectoryCategory] = useState('');
  const [chemistryDirectorySubcategory, setChemistryDirectorySubcategory] = useState('');
  const [chemistryDirectorySearch, setChemistryDirectorySearch] = useState('');
  const [treatmentTopic, setTreatmentTopic] = useState('high-ph');
  const [foodTopic, setFoodTopic] = useState('spirulina');
  const [foodSpeciesId, setFoodSpeciesId] = useState('poecilia-reticulata');
  const [beginnerTopic, setBeginnerTopic] = useState('water-types');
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
    setChemistrySection('');
    setChemistryDirectoryCategory('');
    setChemistryDirectorySubcategory('');
    setChemistryDirectorySearch('');
    setCompatibilitySpecies(['', '']);
    setCompatibilityMessage('');
    setSearch('');
    setDirectorySearch('');
    setMenuOpen(false);
  };
  const currentWaterType = pageWater[active] ?? waterType;
  const categories = currentWaterType ? WATER_TYPE_CATEGORIES[currentWaterType] : [];
  const currentCategory = categories.find(item => item.label === selectedCategory);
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
  const plantWaterType = currentWaterType || 'Freshwater';
  const plantSubcategoryForWaterType = (record: typeof PLANT_PREVIEW_RECORDS[number]) => {
    const identity = `${record.subcategory} ${record.commonName} ${record.scientificName}`.toLowerCase();
    if (plantWaterType === 'Brackish') {
      return /mangrove|marginal|emergent/.test(identity) ? 'Mangroves and marginal plants' : 'Brackish-tolerant plants';
    }
    if (plantWaterType === 'Marine') {
      return /seagrass|eelgrass/.test(identity) ? 'Seagrasses'
        : /macroalgae|seaweed|algae/.test(identity) ? 'Macroalgae'
          : 'Other marine photosynthetic organisms';
    }
    return record.subcategory;
  };
  const visiblePlantPreviewRecords = useMemo(() => PLANT_PREVIEW_RECORDS
    .filter(record =>
      !PLANT_LEGAL_REVIEW_RECORDS.some(flagged => flagged.id === record.id) &&
      getHomeKeepingLegalSummary(record.southAfricaRegulatoryReview) !== 'No' &&
      record.waterTypes.includes(plantWaterType)
    )
    .map(record => ({ ...record, subcategory: plantSubcategoryForWaterType(record) })), [plantWaterType]);
  const filteredCategories = useMemo(() => {
    if (!currentWaterType) return [];
    const mainCategoryFor = (item: typeof categories[number]) =>
      item.id === 'fish' ? 'Fish'
        : item.id === 'snails-molluscs' || item.id === 'molluscs' ? 'Snails and molluscs'
        : ['shrimp', 'crustaceans', 'shrimp-crustaceans'].includes(item.id) ? 'Crustaceans'
        : item.id === 'corals' ? 'Corals'
        : item.id === 'anemones' ? 'Anemones'
        : item.id === 'plants-algae' ? 'Marine plants and algae'
        : item.id === 'invertebrates' ? item.label
        : item.label;
    return categories.filter(item => {
      if (!item.label.toLowerCase().includes(search.toLowerCase())) return false;
      if (item.id === 'plants' || item.id === 'plants-algae') return visiblePlantPreviewRecords.length > 0;
      const mainCategory = mainCategoryFor(item);
      const records = item.id === 'fish' ? FISH_CATALOGUE_RECORDS : AQUARIUM_CATALOG;
      return records.some(record =>
        record.domain === 'Organisms' &&
        (record.categoryId === item.id || (mainCategory === 'Snails and molluscs' && record.waterTypes.includes(currentWaterType))) &&
        record.mainCategory === mainCategory &&
        record.status !== 'legal-review' &&
        getHomeKeepingLegalSummary(record.researchProfile?.southAfricaLegal) !== 'No' &&
        isCatalogueRecordVisibleInWaterType(record, currentWaterType)
      );
    });
  }, [categories, currentWaterType, search, visiblePlantPreviewRecords]);
  const filteredSubcategories = useMemo(() => {
    if (!currentCategory) return [];
    const dynamicMainCategory = currentCategory.id === 'fish'
      ? 'Fish'
      : currentCategory.id === 'snails-molluscs' || currentCategory.id === 'molluscs'
        ? 'Snails and molluscs'
        : ['shrimp', 'crustaceans', 'shrimp-crustaceans'].includes(currentCategory.id)
          ? 'Crustaceans'
          : currentCategory.id === 'corals'
            ? 'Corals'
            : currentCategory.id === 'anemones'
              ? 'Anemones'
              : currentCategory.id === 'plants-algae'
                ? 'Marine plants and algae'
                : currentCategory.id === 'invertebrates'
                  ? currentCategory.label
                  : null;
    const molluscSubcategoryForWaterType = (record: CanonicalCatalogueRecord) => {
      if (record.mainCategory !== 'Snails and molluscs' || !currentWaterType || currentWaterType === 'Freshwater') return record.subcategory;
      const identity = `${record.subcategory} ${record.commonName} ${record.scientificName || ''}`.toLowerCase();
      if (currentWaterType === 'Brackish') {
        if (identity.includes('nerite')) return 'Brackish nerites';
        if (/bivalve|clam|oyster|mussel/.test(identity)) return 'Bivalves';
        return 'Other brackish gastropods';
      }
      if (/sea slug|sea hare|nudibranch/.test(identity)) return 'Sea slugs and sea hares';
      if (/grazing|limpet/.test(identity)) return 'Grazing snails';
      if (/sand|detritus/.test(identity)) return 'Sand and detritus snails';
      if (/nassarius|scaveng/.test(identity)) return 'Small scavenging snails';
      return 'Reef-associated snails';
    };
    const normaliseGroupLabel = (value: string) => value.trim().toLocaleLowerCase().replace(/[’']/g, "'");
    const nestedLabels = new Set(Object.values(currentCategory.nestedSubcategories || {}).flat().map(normaliseGroupLabel));
    const isPlantCategory = currentCategory.id === 'plants' || currentCategory.id === 'plants-algae';
    const directoryRecords = isPlantCategory
      ? []
      : (currentCategory.id === 'fish' ? FISH_CATALOGUE_RECORDS : AQUARIUM_CATALOG).filter(record =>
          record.domain === 'Organisms' &&
          (record.categoryId === currentCategory.id || (dynamicMainCategory === 'Snails and molluscs' && !!currentWaterType && record.waterTypes.includes(currentWaterType))) &&
          (!dynamicMainCategory || record.mainCategory === dynamicMainCategory) &&
          record.status !== 'legal-review' &&
          getHomeKeepingLegalSummary(record.researchProfile?.southAfricaLegal) !== 'No' &&
          isCatalogueRecordVisibleInWaterType(record, currentWaterType)
        )
        .map(record => record.mainCategory === 'Snails and molluscs'
          ? { ...record, subcategory: molluscSubcategoryForWaterType(record) }
          : record);
    const discoveredGroups = directoryRecords
      .filter(record => !record.parentSubcategoryId)
      .map(record => record.subcategory)
      .filter(item => !nestedLabels.has(normaliseGroupLabel(item)));
    const labels = isPlantCategory
      ? [...new Set([...currentCategory.subcategories, ...visiblePlantPreviewRecords.map(record => record.subcategory)])]
      : [...new Set([...currentCategory.subcategories, ...discoveredGroups])];
    const populatedGroups = isPlantCategory
      ? new Set(visiblePlantPreviewRecords.map(record => normaliseGroupLabel(record.subcategory)))
      : new Set(directoryRecords.flatMap(record => [record.subcategory, record.parentSubcategory || '']).map(normaliseGroupLabel));
    return labels.filter(item =>
      populatedGroups.has(normaliseGroupLabel(item)) &&
      item.toLowerCase().includes(directorySearch.toLowerCase())
    );
  }, [currentCategory, currentWaterType, directorySearch, visiblePlantPreviewRecords]);
  const nestedGroups = selectedSubcategory ? currentCategory?.nestedSubcategories?.[selectedSubcategory] ?? [] : [];
  const filteredNestedGroups = useMemo(() => {
    if (!currentCategory) return [];
    const records = currentCategory.id === 'fish' ? FISH_CATALOGUE_RECORDS : AQUARIUM_CATALOG;
    const populated = new Set(records
      .filter(record => record.domain === 'Organisms' && record.categoryId === currentCategory.id &&
        record.status !== 'legal-review' &&
        getHomeKeepingLegalSummary(record.researchProfile?.southAfricaLegal) !== 'No' &&
        isCatalogueRecordVisibleInWaterType(record, currentWaterType))
      .map(record => record.subcategory.trim().toLocaleLowerCase().replace(/[’']/g, "'")));
    return nestedGroups.filter(item =>
      populated.has(item.trim().toLocaleLowerCase().replace(/[’']/g, "'")) &&
      item.toLowerCase().includes(directorySearch.toLowerCase())
    );
  }, [nestedGroups, currentCategory, currentWaterType, directorySearch]);
  const activeDirectoryGroup = selectedGroup ?? selectedSubcategory ?? '';
  const activeResearchCandidateCategory =
    currentCategory?.id === 'crustaceans' || currentCategory?.id === 'shrimp-crustaceans' || currentCategory?.id === 'shrimp'
      ? 'Crustaceans'
      : currentCategory?.id === 'snails-molluscs' || currentCategory?.id === 'molluscs'
        ? 'Snails and molluscs'
        : currentCategory?.id === 'corals'
          ? 'Corals'
          : currentCategory?.id === 'anemones'
            ? 'Anemones'
            : currentCategory?.id === 'plants-algae'
              ? 'Marine plants and algae'
              : currentCategory?.id === 'invertebrates'
                ? currentCategory.label
                : currentCategory?.label || '';
  const visibleWaterTypeFishRecords = FISH_CATALOGUE_RECORDS.filter(record =>
    getHomeKeepingLegalSummary(record.researchProfile?.southAfricaLegal) !== 'No' && isCatalogueRecordVisibleInWaterType(record, currentWaterType)
  );
  const visibleFishGroupRecords = FISH_CATALOGUE_RECORDS.filter(record =>
    getHomeKeepingLegalSummary(record.researchProfile?.southAfricaLegal) !== 'No' &&
    record.categoryId === 'fish' &&
    record.subcategory === activeDirectoryGroup &&
    isCatalogueRecordVisibleInWaterType(record, currentWaterType)
  );
  const filteredFishGroupRecords = visibleFishGroupRecords
    .filter(record => [record.commonName, record.scientificName || '', ...record.aliases].join(' ').toLowerCase().includes(directorySearch.toLowerCase()))
    .sort((a, b) => String(a.commonName ?? '').localeCompare(String(b.commonName ?? ''), undefined, { sensitivity: 'base', numeric: true }));
  const displayedFishGroupRecords = selectedOrganism?.kind === 'catalogue' ? filteredFishGroupRecords.filter(record => record.id === selectedOrganism.id) : filteredFishGroupRecords;
  const selectedTreatmentGuide = CHEMISTRY_TREATMENT_GUIDES.find(item => item.id === treatmentTopic) ?? CHEMISTRY_TREATMENT_GUIDES[0];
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
          <div className="nav-divider" />
          <div className="nav-label">MEDICAL CARE</div>
          <button className={`nav-item ${active === 'Medical Care' ? 'selected' : ''}`} onClick={() => navigate('Medical Care')}><HeartPulse size={18} /><span>Medical Care</span></button>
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
                    <p>This is the working checklist for Aquarium Adventures. Inventory totals below are calculated from the active canonical catalogue records. Research started includes partially filled profiles; it does not mean the profile is complete.</p>
                    <div className="project-progress-meta"><span><strong>Last reconciliation:</strong> 31 December 2026</span><span><strong>Authoritative inventory:</strong> GitHub main · spanseg-gif/AA</span></div>
                  </div>
                  <section className="catalogue-progress-snapshot">
                    <div className="progress-group-heading"><h3>Live catalogue totals</h3><span>Calculated from canonical records</span></div>
                    <div className="catalogue-progress-grid">
                      <article className="catalogue-progress-tile"><strong>{CATALOGUE_COUNTS.fishListings}</strong><span>unique fish loaded</span></article>
                      <article className="catalogue-progress-tile"><strong>{CATALOGUE_COUNTS.fishResearchStarted}</strong><span>with some research information</span></article>
                      <article className="catalogue-progress-tile"><strong>{CATALOGUE_COUNTS.fishResearchOutstanding}</strong><span>no research content yet</span></article>
                      <article className="catalogue-progress-tile"><strong>{CATALOGUE_COUNTS.completedProfiles}</strong><span>fully completed profiles</span></article>
                    </div>
                    <p>Partially filled profiles are counted as research started, not outstanding. A profile is outstanding only when all nine research fields, its community-suitability explanation and its applied research notes contain no substantive information. Fully complete means all nine fields and the suitability explanation are substantive, at least one source is recorded, and no unresolved items remain.</p>
                    <div className="catalogue-water-counts"><span>Freshwater: <strong>{CATALOGUE_COUNTS.fishFreshwater}</strong></span><span>Brackish: <strong>{CATALOGUE_COUNTS.fishBrackish}</strong></span><span>Marine: <strong>{CATALOGUE_COUNTS.fishMarine}</strong></span><span>Unassigned: <strong>{CATALOGUE_COUNTS.fishWaterTypeUnassigned}</strong></span></div>
                    <small>Each fish is assigned to exactly one water type. These category counts add up to the total number of fish.</small>
                  </section>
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
                    <article className="progress-task"><div><strong>Category structure and directory allocation</strong><span className="progress-status open-status">In progress</span></div><p>Records now resolve against their own Freshwater, Brackish or Marine taxonomy. Empty top-level categories and empty subgroups are hidden, catfish are nested under Catfish with Corydoras and Plecos as distinct subgroups, and each fish has one primary browse location. The mobile Home control and water-type breadcrumb have separate layout rows.</p><small>Next: complete manual species-by-species allocation checks and phone/desktop retesting.</small></article>
                  <article className="progress-task"><div><strong>Plants and water-type placement</strong><span className="progress-status open-status">In progress</span></div><p>The current catalogue contains 40 Freshwater plant records, all 40 with image URLs and verified reuse information; plant directory rows now display their thumbnails. African Onion Plant has partial care research and remains under Freshwater, with mild-brackish tolerance noted separately. Marine algae and seagrass have no active plant records yet.</p><small>Next: continue species-by-species plant research and image verification across Freshwater, Brackish and Marine.</small></article>
                    <article className="progress-task"><div><strong>Snails and molluscs</strong><span className="progress-status open-status">In progress</span></div><p>Freshwater, Brackish and Marine molluscs now resolve against their own water-type taxonomies. Mystery and apple snails, rabbit snails, ramshorn snails, Malaysian trumpet snails and nerite-type snails have distinct groups. Crown, Military Helmet and Zebra Nerites have separate breeding notes; adult freshwater placement is retained.</p><small>Next: verify remaining snail records one by one, check empty groups and finish the missing image coverage.</small></article>
                    <article className="progress-task"><div><strong>Crustaceans, marine life and other organisms</strong><span className="progress-status open-status">Not complete</span></div><p>Freshwater shrimp are now assigned to Neocaridina, Caridina, Amano, Ghost/Glass, Filter-feeding and Other groups, with Sulawesi Caridina nested correctly. Six Commons images have been added (five exact matches and one labelled lookalike); 64 of the 70 crustacean research records still need image work. Empty groups are hidden. The three clownfish are assigned to Marine Water → Fish → Clownfish. Seven marine anemone candidates now populate the Anemones group; six have exact reusable Commons images and the Long-tentacle Anemone still needs an exact image. Corals still need species research.</p><small>Next: add and research coral species, then continue species-specific crustacean images and care profiles.</small></article>
                  </section>
                  <section className="progress-group">
                    <div className="progress-group-heading"><h3>3. Research and species profiles</h3><span>Ongoing</span></div>
                    <article className="progress-task"><div><strong>Catalogue research integration and reconciliation</strong><span className="progress-status open-status">In progress</span></div><p>The canonical GitHub fish register contains 929 unique fish listings. Current water-type assignments are Freshwater 858, Brackish 127 and Marine 103; these counts overlap for multi-water species and are not added to calculate unique fish. No fish in the current register is missing a water-type assignment. Each fish now has one primary browse location: Freshwater first when supported, otherwise Brackish, then Marine. The live totals above count a profile as research-started when it contains substantive information, including partial work; only profiles with no substantive research content count as outstanding. This is a progress measure, not a claim that the started profiles are complete. The approved 12-section profile template and nine Feeding subcategories remain the required standard. Catfish groups are nested under Catfish, with Corydoras, Plecos and other catfish kept as clear subgroups. Deployment and live checks are still required.</p><small>Next: verify the deployed totals and continue filling profiles that have no substantive research content.</small></article>
                    <article className="progress-task"><div><strong>Complete evidence-backed organism profiles</strong><span className="progress-status open-status">Not complete</span></div><p>Research care, habitat, identification, reproduction, breeding conditions, eggs or young, parental care, compatibility, common problems, conservation and image verification as applicable.</p><small>Next: enrich candidates into reviewed profiles. Candidate records are not completed or published profiles.</small></article>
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
                            <span className={`category-icon tone-${index % 5}`}>{category.id.includes('plant') ? <Leaf size={21} /> : category.id.includes('snail') || category.id.includes('mollusc') || category.id.includes('anemone') || category.id.includes('coral') ? <Shell size={21} /> : category.id.includes('crust') || category.id.includes('shrimp') ? <Droplets size={21} /> : <Fish size={21} />}</span>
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
                            <span className="dashboard-number">{String(index + 1).padStart(2, '0')}</span><span><strong>{item}</strong><small>{currentCategory.id === 'fish' ? (() => { const groupRecords = FISH_CATALOGUE_RECORDS.filter(record => getHomeKeepingLegalSummary(record.researchProfile?.southAfricaLegal) !== 'No' && record.domain === 'Organisms' && record.categoryId === currentCategory.id && (record.subcategory === item || record.parentSubcategory === item) && isCatalogueRecordVisibleInWaterType(record, currentWaterType)); const childGroupCount = (currentCategory.nestedSubcategories?.[item] || []).filter(child => groupRecords.some(record => record.subcategory === child)).length; return childGroupCount > 0 ? `${groupRecords.length} fish · ${childGroupCount} ${childGroupCount === 1 ? 'subgroup' : 'subgroups'}` : fishDirectoryCountLabel(groupRecords); })() : (currentCategory.id === 'plants' || currentCategory.id === 'plants-algae') ? `${visiblePlantPreviewRecords.filter(record => record.subcategory === item).length} plants` : (currentCategory.id === 'snails-molluscs' || currentCategory.id === 'molluscs' || currentCategory.id === 'crustaceans' || currentCategory.id === 'shrimp-crustaceans' || currentCategory.id === 'shrimp' || currentCategory.id === 'corals' || currentCategory.id === 'anemones' || currentCategory.id === 'plants-algae' || currentCategory.id === 'invertebrates') ? `${ACTIVE_CATALOGUE_RESEARCH_CANDIDATES.filter(record => record.category === activeResearchCandidateCategory && record.subcategory === item).length} research candidates` : 'Open this group'}</small></span><ChevronRight size={17} />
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
                      {currentCategory.id === 'fish' && nestedGroups.length > 0 && !selectedGroup && !selectedOrganism ? (<>
                        <div className="group-dashboard">
                          <div className="fish-directory-heading"><div><h3>{selectedSubcategory === 'Livebearers' ? 'Guppy and livebearer groups' : selectedSubcategory === 'Catfish' ? 'Catfish groups' : selectedSubcategory === 'Cichlids' ? 'Cichlid groups' : selectedSubcategory === 'Loaches' ? 'Loach groups' : `${selectedSubcategory} groups`}</h3><p>{selectedSubcategory === 'Livebearers' ? 'Guppies and Endler Guppies belong in this livebearer directory. Keep the common guppy (Poecilia reticulata) and Endler Guppy (Poecilia wingei) distinct; varieties and hybrids are labelled separately.' : selectedSubcategory === 'Catfish' ? 'Other catfish groups are listed here. Corydoras and Aspidoras are grouped here; plecos have their own separate group in Fish. Whiptails are separate from plecos; bristlenose are a pleco subgroup. Whiptails are separate from plecos; bristlenose are a pleco subgroup.' : selectedSubcategory === 'Cichlids' ? 'African and Central American cichlids are organised within Cichlids.' : selectedSubcategory === 'Loaches' ? 'Hillstream and river loaches are grouped within Loaches.' : 'Choose a group below.'}</p></div><span>{selectedSubcategory === 'Livebearers' ? 'Livebearer directory' : `${selectedSubcategory} directory`}</span></div>
                          <label className="directory-search" aria-label={`Search ${selectedSubcategory.toLowerCase()} groups`}><Search size={17}/><input value={directorySearch} onChange={event => setDirectorySearch(event.target.value)} placeholder={selectedSubcategory === 'Livebearers' ? 'Find a guppy or livebearer group…' : `Find a ${selectedSubcategory.toLowerCase()} group…`} /></label>
                          {filteredNestedGroups.map((item, index) => (
                            <button className="dashboard-tile" key={item} onClick={() => { setSelectedGroup(item); setDirectorySearch(''); }}>
                              <span className="dashboard-number">{String(index + 1).padStart(2, '0')}</span><span><strong>{item}</strong><small>{currentCategory.id === 'fish' ? fishDirectoryCountLabel(FISH_CATALOGUE_RECORDS.filter(record => getHomeKeepingLegalSummary(record.researchProfile?.southAfricaLegal) !== 'No' && record.domain === 'Organisms' && record.categoryId === currentCategory.id && record.subcategory === item && isCatalogueRecordVisibleInWaterType(record, currentWaterType))) : 'Open species list'}</small></span><ChevronRight size={17} />
                            </button>
                          ))}
                          {filteredNestedGroups.length === 0 && <div className="directory-next-level"><h3>No matching {selectedSubcategory.toLowerCase()} group</h3><p>Try another group name.</p></div>}
                        </div>
                         {visibleFishGroupRecords.length > 0 && (
                           <section className="candidate-research-section">
                             <div className="fish-directory-heading">
                               <div><h3>Other entries in {selectedSubcategory}</h3><p>These fish are assigned directly to this group rather than to one of its subgroups.</p></div>
                               <span>{fishDirectoryCountLabel(visibleFishGroupRecords)}</span>
                             </div>
                             <div className="fish-preview-grid">
                               {visibleFishGroupRecords.map(record => (
                                 <button type="button" className="organism-card-open organism-list-row" key={record.id} onClick={() => setSelectedOrganism({ kind: 'catalogue', id: record.id })}>
                                   <FishPhotoSlot record={record} compact />
                                   <span className="organism-list-copy"><strong>{record.commonName}</strong></span>
                                   <ChevronRight size={18}/>
                                 </button>
                               ))}
                             </div>
                           </section>
                         )}
                      </>) : false ? (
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
                      ) : (currentCategory.id === 'shrimp' || currentCategory.id === 'crustaceans' || currentCategory.id === 'shrimp-crustaceans' || currentCategory.id === 'snails-molluscs' || currentCategory.id === 'molluscs' || currentCategory.id === 'invertebrates' || currentCategory.id === 'corals' || currentCategory.id === 'anemones' || currentCategory.id === 'plants-algae') ? (
                        <section className="candidate-research-section">
                          <div className="fish-directory-heading"><div><h3>{activeDirectoryGroup}</h3><p>{activeResearchCandidateCategory} catalogue candidates. Each entry is individually listed; uncertain taxonomy, water type or husbandry remains flagged for review.</p></div><span>{ACTIVE_CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => getHomeKeepingLegalSummary(candidate.profile?.southAfricaStatus) !== 'No' && candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true)).length} entries</span></div>
                          <div className="candidate-research-grid">
                            {selectedResearchCandidate ? <><button type="button" className="back-button" onClick={() => setSelectedResearchCandidate(null)}><ArrowLeft size={15}/> Back to {activeDirectoryGroup}</button><CandidateResearchCard candidate={ACTIVE_CATALOGUE_RESEARCH_CANDIDATES.find(candidate => candidate.id === selectedResearchCandidate)!} /></> : ACTIVE_CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => getHomeKeepingLegalSummary(candidate.profile?.southAfricaStatus) !== 'No' && candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true) && (candidate.commonName + ' ' + candidate.scientificName + ' ' + (candidate.aliases || []).join(' ')).toLowerCase().includes(directorySearch.toLowerCase())).sort((a, b) => String(a.commonName ?? '').localeCompare(String(b.commonName ?? ''), undefined, { sensitivity: 'base', numeric: true })).map(candidate => <button type="button" className="organism-card-open organism-list-row" key={candidate.id} aria-label={`Open ${candidate.commonName} individual entry`} onClick={() => setSelectedResearchCandidate(candidate.id)}><FishPhotoSlot record={candidate as unknown as CanonicalCatalogueRecord & { imageNotes?: string; imageStatus?: string }} compact /><span className="organism-list-copy"><strong>{candidate.commonName}</strong></span><ChevronRight size={18}/></button>)}
                          </div>
                          {ACTIVE_CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => getHomeKeepingLegalSummary(candidate.profile?.southAfricaStatus) !== 'No' && candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true)).length === 0 && <div className="directory-next-level"><h3>No entries assigned to this group yet</h3><p>Other candidates remain under their researched subcategories.</p></div>}
                        </section>
                      ) : (currentCategory.id === 'plants' || currentCategory.id === 'plants-algae') ? (
                         <div className="candidate-research-section">
                           <div className="fish-directory-heading"><div><h3>{selectedOrganism ? visiblePlantPreviewRecords.find(plant => plant.id === selectedOrganism.id)?.commonName || "Plant profile" : activeDirectoryGroup}</h3><p>{selectedOrganism ? "Individual plant research profile and recorded care requirements." : "Plant research entries may be incomplete and are not automatically care recommendations."}</p></div>{!selectedOrganism && <span>{visiblePlantPreviewRecords.filter(plant => plant.subcategory === activeDirectoryGroup).length} plants</span>}</div>
                           <div className="candidate-research-grid">
                             {visiblePlantPreviewRecords.filter(plant => plant.subcategory === activeDirectoryGroup && (!selectedOrganism || (selectedOrganism.kind === 'plant' && selectedOrganism.id === plant.id)) && (plant.commonName + ' ' + plant.scientificName + ' ' + plant.aliases.join(' ')).toLowerCase().includes(directorySearch.toLowerCase())).sort((a, b) => String(a.commonName ?? '').localeCompare(String(b.commonName ?? ''), undefined, { sensitivity: 'base', numeric: true })).map(plant => !selectedOrganism ? (
                               <button type="button" className="organism-card-open organism-list-row plant-organism-list-row" key={plant.id} onClick={() => setSelectedOrganism({ kind: 'plant', id: plant.id })}><span className="plant-list-thumb">{plant.imageUrl ? <img src={plant.imageUrl} alt="" loading="lazy" /> : <span className="plant-thumb-placeholder">Photo pending</span>}</span><span className="organism-list-copy"><strong>{plant.commonName}</strong></span><ChevronRight size={18}/></button>
                             ) : (
                               <article className="candidate-research-card organism-directory-card" key={plant.id}>
                                 
                                 {plant.imageUrl ? <figure className="plant-catalogue-photo"><img src={plant.imageUrl} alt={`${plant.commonName} (${plant.scientificName})`} loading="lazy" /><figcaption>Photo: {plant.imageCredit}. {plant.imageLicenseUrl ? <a href={plant.imageLicenseUrl} target="_blank" rel="noreferrer">{plant.imageLicense}</a> : plant.imageLicense}{plant.imageNote ? ` · ${plant.imageNote}` : ''}</figcaption></figure> : <div className="plant-photo-pending">Species-specific photo not yet cleared for reuse.</div>}
                                 <h3>{plant.commonName}</h3>
                                 <details className="fish-dossier-details"><summary>Research and identification</summary><p><strong>Scientific name:</strong> <em>{plant.scientificName}</em></p></details>
                                 <p>{plant.summary}</p>
                                 <small><b>Growth form:</b> {plant.care.growthForm} · <b>Placement:</b> {plant.care.placement}</small>
                                 <small><b>Evidence:</b> {plant.evidenceLevel}.</small>
                                 {selectedOrganism?.kind === 'plant' && selectedOrganism.id === plant.id && <section className="organism-requirements"><h4>Plant care requirements</h4><p>These are the recorded care details for this plant. Unrecorded requirements are identified rather than guessed.</p><div className="organism-requirement-list">{[['Growth form',plant.care.growthForm],['Aquarium placement',plant.care.placement],['Growth rate',plant.care.growthRate],['Lighting',plant.care.lightDemand],['CO₂ requirement',plant.care.co2Demand],['Typical height',plant.care.typicalHeight],['Planting or attachment',plant.care.plantingOrAttachment],['Propagation',plant.care.propagation],['Care notes',plant.care.notes.join(' ')],].map(([label,value])=><div className="organism-requirement-row" key={label}><strong>{label}</strong><span>{(value || 'Not yet verified — no confirmed requirement recorded.')}</span></div>)}</div></section>}
                               </article>
                             ))}
                           </div>
                           {visiblePlantPreviewRecords.filter(plant => plant.subcategory === activeDirectoryGroup).length === 0 && <div className="directory-next-level"><h3>No entries yet: {activeDirectoryGroup}</h3><p>No plant catalogue entries are currently assigned to this group.</p></div>}
                           
                           <div className="cross-note"><AlertCircle size={16}/> Plant names and growth-form notes are research leads only. Confirm accepted taxonomy, fully aquatic growth, aquarium husbandry and provenance before publication or use.</div>
                         </div>
                       ) : currentCategory.id === 'plants-algae' ? (
                         <div className="candidate-research-section">
                           <div className="fish-directory-heading"><div><h3>{selectedOrganism ? AQUARIUM_CATALOG.find(record => record.id === selectedOrganism.id)?.commonName || 'Marine plant profile' : activeDirectoryGroup}</h3><p>{selectedOrganism ? 'Marine plant or macroalgae research profile and recorded care requirements.' : 'Marine macroalgae and seagrasses are listed separately from freshwater plants. Each entry includes its own image and source information where verified.'}</p></div>{!selectedOrganism && <span>{AQUARIUM_CATALOG.filter(record => record.domain === 'Organisms' && record.kind === 'plant' && record.categoryId === 'plants-algae' && record.status !== 'legal-review' && record.subcategory === activeDirectoryGroup && record.waterTypes.includes('Marine')).length} entries</span>}</div>
                           <div className="candidate-research-grid">
                             {AQUARIUM_CATALOG.filter(record => record.domain === 'Organisms' && record.kind === 'plant' && record.categoryId === 'plants-algae' && record.status !== 'legal-review' && record.subcategory === activeDirectoryGroup && record.waterTypes.includes('Marine') && (!selectedOrganism || selectedOrganism.id === record.id) && [record.commonName, record.scientificName || '', ...record.aliases].join(' ').toLowerCase().includes(directorySearch.toLowerCase())).sort((a, b) => String(a.commonName ?? '').localeCompare(String(b.commonName ?? ''), undefined, { sensitivity: 'base', numeric: true })).map(record => !selectedOrganism ? (
                               <button type="button" className="organism-card-open organism-list-row" key={record.id} onClick={() => setSelectedOrganism({ kind: 'catalogue', id: record.id })}><span><strong>{record.commonName}</strong></span><ChevronRight size={18}/></button>
                             ) : (
                               <article className="candidate-research-card organism-directory-card" key={record.id}>
                                 {record.imageUrl ? <figure className="plant-catalogue-photo"><img src={record.imageUrl} alt={record.commonName} loading="lazy" onError={event => { event.currentTarget.style.display = 'none'; }} /><figcaption>Photo: {record.imageCredit || 'Credit not recorded'} · {record.imageLicense || 'Licence not recorded'} {record.imageSourceUrl && <>· <a href={record.imageSourceUrl} target="_blank" rel="noreferrer">Source and licence</a></>}</figcaption></figure> : <div className="plant-photo-pending">Species-specific photo not yet cleared for reuse.</div>}
                                 <h3>{record.commonName}</h3>
                                 <details className="fish-dossier-details"><summary>Research and identification</summary>{record.scientificName && <p><strong>Scientific name:</strong> <em>{record.scientificName}</em></p>}</details>
                                 <p>{record.summary}</p>
                                 {(() => { const plant = record.sourceRecord as any; const care = plant?.care; return care ? <><small><b>Growth form:</b> {care.growthForm} · <b>Placement:</b> {care.placement}</small><small><b>Evidence:</b> {plant.evidenceLevel || 'Not yet rated'}.</small><section className="organism-requirements"><h4>Marine plant care requirements</h4><p>These are the recorded care details for this entry. Unverified requirements are not guessed.</p><div className="organism-requirement-list">{[['Growth form',care.growthForm],['Aquarium placement',care.placement],['Growth rate',care.growthRate],['Lighting',care.lightDemand],['CO₂ requirement',care.co2Demand],['Typical height',care.typicalHeight],['Planting or attachment',care.plantingOrAttachment],['Propagation',care.propagation],['Care notes',(care.notes || []).join(' ')],].map(([label,value])=><div className="organism-requirement-row" key={label}><strong>{label}</strong><span>{value || 'Not yet verified — no confirmed requirement recorded.'}</span></div>)}</div></section></> : <><small>Detailed species-specific care research is still required.</small></>; })()}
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
                                          1: [['Identification and classification', profile.identification], ...(isCorydoradinaeProfile ? [['Sex identification', 'In most Corydoradinae, mature females are generally broader and deeper-bodied than males and are often slightly larger. Compare mature fish from above; gravid females become especially rounded. The degree of difference varies by species, and colour or fin-shape differences should only be used where documented for that species.']] as [string, string][] : []), ['Natural range and habitat', profile.originAndHabitat]],
                                          2: [['Adult size and sex differences', profile.adultSizeAndFootprint], ['Lifespan, growth and sourcing', profile.lifespanGrowthSourcing]],
                                          3: isCorydoradinaeProfile ? [] : [['Aquarium size and usable footprint', profile.adultSizeAndFootprint]],
                                          4: [['Water parameters and stability', profile.waterAndStability]],
                                          5: [['Substrate, flow, oxygen and aquarium layout', profile.flowOxygenSubstrate]],
                                          6: categoryNumber === 6 && legacyFeedingText ? [['Feeding guidance', legacyFeedingText]] : [],
                                          7: [['Social structure and behaviour', profile.socialBehaviour]],
                                          8: [['Community suitability — ' + profile.communitySuitability.verdict, profile.communitySuitability.reason]],
                                          9: [['Breeding and reproduction', profile.breeding]],
                                          10: categoryNumber === 10 && legacyHealthText ? [['Health, handling and husbandry cautions', legacyHealthText]] : [],
                                          11: [], // Home-keeping permit labels are omitted from fish profiles until verified species by species.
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
                                        const notes = categoryNumber === 11 ? [] : (profile.appliedResearchNotes || []).flatMap(note => {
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
                                        const verifiedSexSpecificSizeSpecies = new Set<string>(['pleco-l014']);
                                        // Female Corydoradinae are generally broader/deeper-bodied and often larger;
                                        // retain those species-profile notes instead of suppressing them. Pleco differences
                                        // remain species-specific: L014 has a documented male/female size and shape difference.
                                        const hasVerifiedSexSpecificSizeEvidence = /^(hoplisoma-|brochis-|gastrodermus-|osteogaster-|corydoras-|aspidoras-|scleromystax-)/.test(profile.id) || verifiedSexSpecificSizeSpecies.has(profile.id);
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
                                        const noteEntries = categoryNumber === 11 ? [] : deduplicateEntries(notes.flatMap((note, noteIndex) => note.notes.flatMap((item, itemIndex) => {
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
                                        if (categoryNumber === 11 && fields.length === 0 && noteEntries.length === 0) return null;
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
                                    {record.primaryWaterType === 'Freshwater' && (record.sourceRecord as { waterTypes?: string[] })?.waterTypes?.includes('Brackish') && <p className="fish-water-compatibility-note">Brackish-water compatible.</p>}
                                    <small>Reviewed {record.researchProfile.reviewedOn}. Details without reliable supporting information are omitted rather than shown as placeholders.</small>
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
                      ) : currentCategory.id === 'snails-molluscs' || currentCategory.id === 'molluscs' || currentCategory.id === 'crustaceans' || currentCategory.id === 'shrimp-crustaceans' || currentCategory.id === 'shrimp' || currentCategory.id === 'corals' || currentCategory.id === 'anemones' || currentCategory.id === 'invertebrates' ? (
                        <section className="candidate-research-section">
                          <div className="fish-directory-heading"><div><h3>{activeDirectoryGroup}</h3><p>{activeResearchCandidateCategory} catalogue candidates. Each entry is individually listed; uncertain taxonomy, water type or husbandry remains flagged for review.</p></div><span>{ACTIVE_CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => getHomeKeepingLegalSummary(candidate.profile?.southAfricaStatus) !== 'No' && candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true)).length} entries</span></div>
                          <div className="candidate-research-grid">
                            {selectedResearchCandidate ? <><button type="button" className="back-button" onClick={() => setSelectedResearchCandidate(null)}><ArrowLeft size={15}/> Back to {activeDirectoryGroup}</button><CandidateResearchCard candidate={ACTIVE_CATALOGUE_RESEARCH_CANDIDATES.find(candidate => candidate.id === selectedResearchCandidate)!} /></> : ACTIVE_CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => getHomeKeepingLegalSummary(candidate.profile?.southAfricaStatus) !== 'No' && candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true) && (candidate.commonName + ' ' + candidate.scientificName + ' ' + (candidate.aliases || []).join(' ')).toLowerCase().includes(directorySearch.toLowerCase())).map(candidate => <button type="button" className="organism-card-open organism-list-row" key={candidate.id} aria-label={`Open ${candidate.commonName} individual entry`} onClick={() => { setSelectedResearchCandidate(candidate.id); }}><FishPhotoSlot record={candidate as unknown as CanonicalCatalogueRecord & { imageNotes?: string; imageStatus?: string }} compact /><span className="organism-list-copy"><strong>{candidate.commonName}</strong></span><ChevronRight size={18}/></button>)}
                          </div>
                          {ACTIVE_CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => getHomeKeepingLegalSummary(candidate.profile?.southAfricaStatus) !== 'No' && candidate.category === activeResearchCandidateCategory && candidate.subcategory === activeDirectoryGroup && (candidate.waterTypes?.includes(currentWaterType as WaterType) === true)).length === 0 && <div className="directory-next-level"><h3>No entries assigned to this group yet</h3><p>Other candidates remain under their researched subcategories.</p></div>}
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
                  {!chemistrySection ? (
                    <section className="selection-block chemistry-hub">
                      <span className="eyebrow">AQUARIUM WATER GUIDE</span>
                      <h2>What would you like to explore?</h2>
                      <p className="chemistry-readable">Choose one area at a time. Each opens on its own so water testing, water preparation and treatments are not mixed into one long page.</p>
                      <div className="chemistry-hub-grid">
                        <button className="chemistry-hub-card" onClick={() => setChemistrySection('parameters')}><FlaskConical size={22}/><span><strong>Water Parameters</strong><small>Testing, readings and what each result means.</small></span><ChevronRight size={18}/></button>
                        <button className="chemistry-hub-card" onClick={() => { setChemistryDirectoryCategory(''); setChemistryDirectorySubcategory(''); setChemistryDirectorySearch(''); setChemistrySection('care'); }}><Droplets size={22}/><span><strong>Water Care and Preparation</strong><small>Conditioners, filtration support, minerals, buffers and water preparation.</small></span><ChevronRight size={18}/></button>
                        <button className="chemistry-hub-card" onClick={() => setChemistrySection('treatments')}><HeartPulse size={22}/><span><strong>Plant Care and Invertebrate Safety</strong><small>Plant products, algae management and treatment precautions for shrimp and other invertebrates.</small></span><ChevronRight size={18}/></button>
                      </div>
                    </section>
                  ) : (
                    <button className="back-button chemistry-hub-back" onClick={() => { setChemistrySection(''); setChemistryDirectoryCategory(''); setChemistryDirectorySubcategory(''); setChemistryDirectorySearch(''); }}><ArrowLeft size={15}/> All Chemistry sections</button>
                  )}
                                    {chemistrySection === 'parameters' && (<section className="selection-block chemistry-topics-panel">
                    <h2>Understand your water parameters</h2>
                    <p className="chemistry-readable">Each parameter appears once below, with what it measures, why it matters and how to interpret your test. Compare readings with the needs of the animals and plants in your aquarium, and look at trends rather than chasing sudden number changes.</p>
                    <div className="chemistry-parameter-list">
                      <article><h3>Temperature</h3><p><strong>Measures:</strong> How warm or cool the water is, in °C.</p><p><strong>Why it matters:</strong> It affects metabolism, oxygen availability, growth and the toxicity of some waste compounds.</p><p><strong>How to use the reading:</strong> Compare the daily range with the needs of every inhabitant. Check for heater faults and sudden fluctuations, not just one spot reading.</p></article>
                      <article><h3>pH</h3><p><strong>Measures:</strong> How acidic or alkaline the water is.</p><p><strong>Why it matters:</strong> It affects biological processes and the chemical form and toxicity of some substances, including the more toxic un-ionised form of ammonia.</p><p><strong>How to use the reading:</strong> Check pH alongside KH, source-water pH and the species' requirements. Stability is usually safer than making rapid adjustments to chase a target.</p></article>
                      <article><h3>Ammonia (NH₃ / NH₄⁺)</h3><p><strong>Measures:</strong> Ammonia waste from fish, uneaten food and decomposing material. Test kits may report total ammonia.</p><p><strong>Why it matters:</strong> Ammonia can damage gills and other tissues. The more toxic un-ionised fraction increases as pH and temperature rise.</p><p><strong>How to use the reading:</strong> In an established stocked aquarium, any detectable result needs prompt checking and action. Confirm the test, check filtration and recent changes, and retest; do not wait for fish to show distress.</p></article>
                      <article><h3>Nitrite (NO₂⁻)</h3><p><strong>Measures:</strong> An intermediate product formed as beneficial bacteria process ammonia.</p><p><strong>Why it matters:</strong> Nitrite interferes with oxygen transport in fish and is harmful even when the water looks clear.</p><p><strong>How to use the reading:</strong> A detectable result in a stocked aquarium is a warning to investigate biofiltration, recent filter cleaning, stocking changes and feeding. Retest to follow the trend.</p></article>
                      <article><h3>Nitrate (NO₃⁻)</h3><p><strong>Measures:</strong> A later product of the nitrogen cycle that can accumulate over time.</p><p><strong>Why it matters:</strong> Persistently elevated nitrate can stress sensitive aquatic life; tolerance varies by species and life stage.</p><p><strong>How to use the reading:</strong> Compare with species needs and your source-water nitrate. Consider stocking, feeding, plant growth and water-change history. Track the trend rather than relying on one universal target.</p></article>
                      <article><h3>General hardness (GH)</h3><p><strong>Measures:</strong> Mainly dissolved calcium and magnesium, commonly reported in °dGH or ppm.</p><p><strong>Why it matters:</strong> These minerals support normal osmoregulation, growth and biological functions.</p><p><strong>How to use the reading:</strong> Match the result to the mineral requirements of your fish, plants and invertebrates. GH is not the same as KH.</p></article>
                      <article><h3>Carbonate hardness (KH) / alkalinity</h3><p><strong>Measures:</strong> The water's acid-neutralising capacity, often reported in °dKH or mg/L as CaCO₃.</p><p><strong>Why it matters:</strong> It helps buffer pH changes. Very low or changing alkalinity can make pH less stable.</p><p><strong>How to use the reading:</strong> Interpret KH together with pH, source water and substrate. Do not confuse it with GH or change it abruptly without understanding the cause.</p></article>
                      <article><h3>Total dissolved solids (TDS)</h3><p><strong>Measures:</strong> An estimate of dissolved substances, usually displayed in ppm by a conductivity-based meter.</p><p><strong>Why it matters:</strong> It gives a broad indication of dissolved material, but does not identify which minerals or chemicals are present.</p><p><strong>How to use the reading:</strong> Use the same calibrated meter to track changes over time. Do not treat a TDS number as a replacement for GH, KH, salinity or specific tests.</p></article>
                      <article><h3>Conductivity</h3><p><strong>Measures:</strong> How readily the water conducts electricity, reflecting the concentration and mobility of dissolved ions; commonly µS/cm.</p><p><strong>Why it matters:</strong> It can help detect changes in dissolved ionic content and is useful when preparing or monitoring consistent water.</p><p><strong>How to use the reading:</strong> Compare readings taken with the same meter and temperature compensation. Conductivity does not identify which ions are present.</p></article>
                      <article><h3>Salinity / specific gravity</h3><p><strong>Measures:</strong> The amount of dissolved salts. Specific gravity is a relative density reading often used in marine aquariums.</p><p><strong>Why it matters:</strong> Marine and brackish animals are adapted to particular salinity conditions; rapid changes can cause osmotic stress.</p><p><strong>How to use the reading:</strong> Use an appropriate, calibrated instrument and record its units and temperature. Follow the target range for the exact species and system.</p></article>
                      <article><h3>Dissolved oxygen (DO)</h3><p><strong>Measures:</strong> Oxygen dissolved in the water, commonly mg/L or ppm.</p><p><strong>Why it matters:</strong> Fish, invertebrates and beneficial filter bacteria need oxygen. Warm water holds less oxygen, while respiration and decomposition use it.</p><p><strong>How to use the reading:</strong> Consider temperature, surface movement, stocking, plant activity and time of day. Gasping at the surface or unusual distress needs immediate attention.</p></article>
                      <article><h3>Carbon dioxide (CO₂)</h3><p><strong>Measures:</strong> Dissolved carbon dioxide in the water, often considered in planted aquariums.</p><p><strong>Why it matters:</strong> Plants use CO₂ for photosynthesis, but excessive dissolved CO₂ can reduce available oxygen and distress livestock.</p><p><strong>How to use the reading:</strong> Interpret any estimate carefully alongside pH and KH; common pH/KH charts rely on assumptions and can be inaccurate when other buffers or acids are present. Watch livestock closely when CO₂ is injected.</p></article>
                      <article><h3>Phosphate (PO₄³⁻)</h3><p><strong>Measures:</strong> Dissolved phosphate, which can enter through food, waste, source water and some additives.</p><p><strong>Why it matters:</strong> It is an essential plant nutrient, but excess availability can contribute to unwanted algae when other conditions also favour growth.</p><p><strong>How to use the reading:</strong> Consider plant growth, lighting, feeding, waste and source water together. Do not try to force phosphate to zero without considering plant and system needs.</p></article>
                      <article><h3>Calcium and magnesium</h3><p><strong>Measures:</strong> Individual concentrations of two important dissolved minerals; GH reflects their combined contribution along with other divalent ions.</p><p><strong>Why it matters:</strong> They support fish and invertebrate physiology, shell and exoskeleton development, and plant growth.</p><p><strong>How to use the reading:</strong> Test individually when a species or planted setup needs that detail. GH alone cannot tell you the separate calcium and magnesium concentrations.</p></article>
                      <article><h3>Chlorine and chloramine</h3><p><strong>Measures:</strong> Disinfectants that may be present in municipal tap water.</p><p><strong>Why it matters:</strong> They can injure or kill fish and damage beneficial filter organisms.</p><p><strong>How to use the reading:</strong> Establish what your water supplier uses and prepare tap water appropriately before it contacts livestock or filter media. A chlorine-only test may not detect chloramine correctly.</p></article>
                    </div>
                    <p className="topic-help">Testing tip: record the date, water type, result, unit and test kit or meter. Test source water when relevant, repeat unexpected readings, and compare results over time. There is no single set of ideal numbers for every aquarium.</p>
                  </section>)}

                  {chemistrySection === 'care' && (<section className="selection-block chemistry-directory-panel">
                    <span className="eyebrow">CHEMISTRY DIRECTORY</span>
                    <h2>Browse water care and treatments</h2>
                    <p className="chemistry-readable">Choose a subject, then a focused subcategory. Each section is designed to open into its own topic or product information page as verified content is added.</p>
                    {!chemistryDirectoryCategory ? (
                      <div className="chemistry-directory-grid">
                        {CHEMISTRY_DIRECTORY.filter(category => category.id !== 'water-parameters').map((category, index) => (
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
                                  {(() => {
                                    const tfaGuide = getTfaAquariumGuide(chemistryDirectoryCategory, chemistryDirectorySubcategory);
                                    return tfaGuide ? (
                                      <div className="chemistry-detail-card tfa-guide-content">
                                        <p>{tfaGuide.summary}</p>
                                        {tfaGuide.sections.map(section => <section key={section.heading}><h4>{section.heading}</h4><ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul></section>)}
                                        <p className="topic-help">Supporting reference: <a href={tfaGuide.sourceUrl} target="_blank" rel="noreferrer">{tfaGuide.sourceLabel}</a>. AA guidance is cross-checked and adapted to the aquarium type and inhabitants.</p>
                                      </div>
                                    ) : (
                                      <div className="chemistry-detail-card"><strong>{subcategory.label} information</strong><p>This section is reserved for focused explanations, testing guidance and evidence-checked product references. Product placement follows the selected chemistry subcategory, not a manually assembled general list.</p></div>
                                    );
                                  })()}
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
                  </section>)}

                  {chemistrySection === 'treatments' && (<>
                  <section className="selection-block chemistry-treatment-panel">
                    <span className="eyebrow">TREATMENTS AND PRODUCTS</span>
                    <h2>Choose what you are treating</h2>
                    <p className="chemistry-readable">A product that helps one aquarium problem can harm something else in the same tank. Always check the exact label, active ingredients and every inhabitant before using a treatment.</p>
                    <div className="treatment-finder">
                      <h3>What are you trying to solve?</h3>
                      <p>Choose the symptom or test result. The guide explains what to check first and whether a product is actually needed.</p>
                      <div className="treatment-topic-grid">{CHEMISTRY_TREATMENT_GUIDES.map(guide => <button key={guide.id} className={treatmentTopic === guide.id ? 'treatment-topic active' : 'treatment-topic'} onClick={() => setTreatmentTopic(guide.id)}>{guide.title}</button>)}</div>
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
                      {['Water','Plants','Shrimp and other invertebrates'].map(tab => <button role="tab" aria-selected={chemistryTreatmentTab === tab} className={chemistryTreatmentTab === tab ? 'treatment-tab active' : 'treatment-tab'} key={tab} onClick={() => setChemistryTreatmentTab(tab)}>{tab}</button>)}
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
                      <div className="treatment-warning"><AlertCircle size={18}/><span><strong>Important:</strong> Check every additive or treatment against the exact shrimp, snail and other invertebrate species. If compatibility cannot be verified, do not use it in an occupied tank.</span></div>
                    </div>}
                  </section>

                  <details className="selection-block chemistry-brands">
                    <summary><h2>Brand and product identification</h2><span>Educational information only</span></summary>
                    <p className="chemistry-readable">Brand names are included only to help identify product families and understand label claims. Aquarium Adventures does not direct visitors to shops, dealers, manufacturer sales pages or product-purchase links.</p>
                    <div className="brand-evidence-grid">
                      <article><strong>API</strong><span>Product families include water conditioners, biological filtration support, test kits and pH products. Verify the exact formulation and current label before recording a use.</span></article>
                      <article><strong>Seachem</strong><span>Product families include conditioners, biological filtration products, buffers and specialist planted-aquarium or reef products. Distinguish manufacturer claims from independent evidence.</span></article>
                      <article><strong>Tetra, Sera and JBL</strong><span>Product families cover foods, water preparation and testing. Each product must be assessed individually; a brand name alone does not establish suitability.</span></article>
                    </div>
                    <div className="cross-note"><BookOpen size={17}/> Product records are educational references, not offers for sale. Future records must state the intended use, exclusions, active ingredients where available, aquarium type, target species, label directions, warnings, evidence source and last-checked date. Product images need reuse permission or a suitable licence.</div>
                  </details>
                </>)}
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
                  <div className="selection-block cichlid-feeding-guide">
                    <h2>Cichlid Feeding Guide</h2>
                    <p>Cichlids do not all eat the same diet. Choose the staple food by the fish's natural feeding type and exact species, not simply because the label says “cichlid food”. This is a group-level overview; the individual fish profile remains the guide for each species.</p>
                    <div className="feeding-guild-grid">
                      <article>
                        <h3>Mbuna and other algae-grazing African cichlids</h3>
                        <p>Many Mbuna and Tropheus are adapted to grazing algae, aufwuchs and other plant material. Use a suitable complete herbivore or algae-rich cichlid staple, with fibre and plant ingredients. Suitable vegetable foods can add variety.</p>
                        <small><b>Take care:</b> Avoid making rich, fatty or heavily meaty foods the staple for fish adapted to a plant-rich diet. Not every African cichlid is a herbivore.</small>
                      </article>
                      <article>
                        <h3>Peacocks, many haps and other animal-food feeders</h3>
                        <p>Many Peacocks and Haplochromine cichlids feed on small animals such as insect larvae and crustaceans. Use a quality, appropriately sized omnivore or carnivore pellet, with suitable frozen foods such as mysis or brine shrimp as variety where the species can digest them.</p>
                        <small><b>Take care:</b> Their needs differ from algae-grazing Mbuna. Check the exact species rather than treating all African cichlids alike.</small>
                      </article>
                      <article>
                        <h3>Other Lake Tanganyika cichlids</h3>
                        <p>Tanganyika cichlids include grazers, plankton feeders, insect and crustacean feeders, and predators. Match the food to the species' natural feeding behaviour: algae-rich foods for grazers, fine particles for plankton feeders, and suitable animal-based foods for predators.</p>
                        <small><b>Take care:</b> “Tanganyika cichlid” is not a single diet. Mouth size and feeding zone matter too.</small>
                      </article>
                      <article>
                        <h3>South and Central American cichlids</h3>
                        <p>Many are omnivores or carnivores, but diets range from plant and detritus matter to insects, crustaceans and fish. A suitable complete cichlid pellet can form the staple for many species; add vegetable or animal-food variety only where it matches the species.</p>
                        <small><b>Take care:</b> Large predatory species need food sized for their mouths and natural prey type. Do not use feeder fish as a routine food.</small>
                      </article>
                      <article>
                        <h3>Dwarf cichlids</h3>
                        <p>Many dwarf cichlids pick small invertebrates from the substrate and vegetation. Offer fine micro pellets or granules and suitably sized frozen foods such as daphnia, brine shrimp or bloodworm as part of a varied diet.</p>
                        <small><b>Take care:</b> Food must be small enough to swallow. Larger tankmates can outcompete them, so watch that they are actually eating.</small>
                      </article>
                      <article>
                        <h3>Angelfish and Discus</h3>
                        <p>Use a suitable complete flake, granule or pellet as a staple, with appropriately sized frozen foods such as brine shrimp, mysis or bloodworm for variety. Choose sinking speed and particle size to suit the fish.</p>
                        <small><b>Take care:</b> Discus and Angelfish have different species-specific needs; do not treat one feeding schedule or one food as suitable for both in every situation.</small>
                      </article>
                    </div>
                    <h3>Practical feeding routine</h3>
                    <ul>
                      <li>Use a complete staple formulated for the correct dietary group, then rotate suitable foods for variety.</li>
                      <li>Feed small portions that the fish can finish within a few minutes. Adults are often fed once or twice daily; growing juveniles may need smaller, more frequent meals. Follow the species profile and food label.</li>
                      <li>Spread food across more than one area when needed so shy or subordinate fish can feed.</li>
                      <li>Remove uneaten food promptly and reduce the next portion if leftovers regularly remain.</li>
                      <li>Do not impose a weekly fasting day as a universal rule. Feeding frequency depends on species, age, condition and breeding status.</li>
                    </ul>
                    <div className="chemistry-caution"><AlertCircle size={17}/><span><strong>Important:</strong> Incorrect food type, oversized food and overfeeding can contribute to digestive problems and poor water quality. Watch body condition, appetite, competition and waste, and return to the individual species profile when in doubt.</span></div>
                    <div className="guide-sources"><strong>References:</strong><a href="https://tropicalfishandaquariums.com/cichlids/cichlid-food/" target="_blank" rel="noreferrer">Tropical Fish &amp; Aquariums</a><a href="https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-african-malawi-cichlids/" target="_blank" rel="noreferrer">OATA</a><a href="https://www.aqueon.com/-/media/project/oneweb/aqueon/files/us/care-sheets/fish/aq_newworldcichlids_cs_may20_hq.pdf" target="_blank" rel="noreferrer">Aqueon</a><a href="https://s7d1.scene7.com/is/content/PETCO/public/finallib/ecom-team/petco/Caresheets/aquatic/caresheet-freshwater-angels-discus-2016.pdf" target="_blank" rel="noreferrer">Petco Angelfish &amp; Discus care sheet</a></div>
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

              {active === 'Medical Care' && <Medical />}

              {active === 'Fault Finding' && (
                <FaultFinding tanks={tanks} />
              )}

              {active === 'Plant Health' && <AquaticPlantHealth />}

              {active === 'Compatibility Checker' && (
                <div className={`selection-block compatibility-panel${compatibilityCandidate ? " tank-context-active" : ""}`}>
                  <h2>Compatibility Checker</h2>
                  {!compatibilityCandidate && <SearchableComparisonDirectory records={SELECTABLE_CATALOGUE_ORGANISMS} />}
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
                        {compatibilitySpecies.slice(0,2).map((species,index)=>(
                          <SearchableOrganismPicker
                            key={index}
                            records={SELECTABLE_CATALOGUE_ORGANISMS}
                            value={species}
                            label={index===0?'First item':'Second item'}
                            onChange={value=>{const next=[...compatibilitySpecies.slice(0,2)];next[index]=value;setCompatibilitySpecies(next);setCompatibilityMessage('');}}
                          />
                        ))}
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
                        <span className="organism-list-copy"><strong>{record.commonName}</strong><small>{record.scientificName || 'Scientific name not recorded'} · {record.waterTypeAssignmentPending ? <span className="water-type-pending">Water type to confirm</span> : `Browse under ${record.primaryWaterType || record.waterTypes[0]}`}</small></span>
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

              {active === 'My Aquarium' && <MyAquarium onTanksChange={next => setTanks(next as unknown as Tank[])} onSelectTank={setSelectedTankId} />}
              {active === 'Beginner Tank' && (
                <div className="beginner-tank-page">
                  <div className="selection-block">
                    <span className="eyebrow">MY TANK / START HERE</span>
                    <h2>Build a healthy aquarium step by step</h2>
                    <p className="chemistry-readable">This guide is for someone starting with no aquarium experience. Follow the order: plan first, prepare the water, cycle the filter, test, then add suitable inhabitants slowly. You do not need to buy fish or chemicals before understanding what your tank needs.</p>
                    <p className="chemistry-readable">Choose a topic below to read just that part of the guide. The topics follow a sensible setup order, but you can return to any topic whenever you need it.</p>
                    <div className="beginner-topic-tabs" role="tablist" aria-label="Beginner tank topics">
                      {[
                        ['water-types', 'Water types'],
                        ['freshwater', 'Freshwater setup'],
                        ['marine', 'Marine setup'],
                        ['tank', 'Choose a tank'],
                        ['inhabitants', 'Plan inhabitants'],
                        ['equipment', 'Equipment & water'],
                        ['cycling', 'Cycle the filter'],
                        ['testing', 'Test the water'],
                        ['stocking', 'Add inhabitants'],
                        ['maintenance', 'Maintenance'],
                        ['acclimation', 'Acclimation'],
                        ['brackish', 'Brackish setup'],
                      ].map(([id, label]) => <button key={id} type="button" role="tab" aria-selected={beginnerTopic === id} className={beginnerTopic === id ? 'beginner-topic-tab active' : 'beginner-topic-tab'} onClick={() => setBeginnerTopic(id)}>{label}</button>)}
                    </div>
{beginnerTopic === 'water-types' && (<><section className="beginner-water-types" aria-labelledby="beginner-water-types-title">
                      <h3 id="beginner-water-types-title">First, understand the three water types</h3>
                      <div className="beginner-water-type-grid">
                        <article><strong>Freshwater</strong><p>Has very low salinity, close to 0 ppt (specific gravity close to 1.000). It is the normal starting point for freshwater community and planted aquariums. Do not add marine salt unless the chosen species has a researched need for it.</p></article>
                        <article><strong>Brackish water</strong><p>Is the broad middle range between freshwater and seawater. Natural brackish habitats vary widely (roughly 0.5–30 ppt as an environmental guide, not a universal aquarium target). Low-, medium- and high-brackish setups are different; choose salinity for the exact species and life stage.</p></article>
                        <article><strong>Marine water</strong><p>Uses full-strength seawater salinity, around 35 ppt (specific gravity roughly 1.025–1.026, depending on temperature and instrument). Marine fish and reef animals need stable saltwater conditions; reef tanks also need careful alkalinity, calcium and magnesium management.</p></article>
                      </div>
                      <p className="beginner-water-note"><strong>How to read the difference:</strong> Freshwater is near zero salinity; brackish is a variable estuary range; marine is full-strength seawater. These broad environmental values help explain the three types, but they are not stocking instructions. Specific gravity (SG) depends on temperature and the measuring instrument, so record the instrument, calibration and temperature as well as the reading.</p>
                      <p className="beginner-water-note"><strong>Important:</strong> Choose the water type and exact salinity from the animals' researched long-term needs, not the shop's shelf label. Some fish tolerate more than one salinity, while others change requirements as they mature.</p>
                    </section> </>)}
                    {beginnerTopic === 'freshwater' && (<><section className="beginner-brackish-guide" aria-labelledby="beginner-freshwater-title">
                      <span className="eyebrow">FRESHWATER BEGINNER GUIDE</span>
                      <h3 id="beginner-freshwater-title">How to set up a freshwater aquarium</h3>
                      <p>Freshwater is the simplest starting point for many new keepers, but the setup still needs to be planned around the adult needs of the fish, shrimp, snails and plants you intend to keep. There is no single temperature, pH or hardness target that suits every freshwater aquarium.</p>
                      <ol>
                        <li><strong>Choose the aquarium and its position.</strong> Select a tank with enough swimming space and water volume for the adult inhabitants and their group needs. Use a level, purpose-built stand; keep the tank away from direct sunlight, heaters, strong drafts and places where it may be knocked. Check the tank for leaks before adding equipment.</li>
                        <li><strong>Choose substrate and layout for the animals.</strong> Rinse suitable inert sand or gravel before use. Select a substrate that will not injure bottom-dwelling fish and that suits the plants you want to grow. Add aquarium-safe rocks, wood, caves and hiding places; avoid materials that may alter water chemistry unless that change is intentional and suitable.</li>
                        <li><strong>Install the filter and other equipment.</strong> Choose filtration appropriate to the tank volume, stocking and waste load, with enough biological media and gentle or adjustable flow where needed. Add a heater only for species that require heated water, plus a thermometer. Fit a secure lid for jump-prone fish and provide suitable lighting for the plants and animals.</li>
                        <li><strong>Prepare and condition the water.</strong> Fill with water suitable for the species. If using municipal tap water, use a conditioner labelled for the disinfectant in the supply, including chlorine or chloramine where applicable. Do not assume that conditioner changes pH or hardness. Test the source water and adjust only when there is a clear species-specific reason.</li>
                        <li><strong>Start the filter and check the system.</strong> Make sure the filter is primed and running continuously, the heater is submerged and positioned as instructed, and there is adequate surface movement for gas exchange. Check for leaks, stable temperature and safe electrical cable routing before proceeding.</li>
                        <li><strong>Cycle the aquarium without fish.</strong> Establish the biological filter using a controlled fishless ammonia source and a reliable method. Test ammonia and nitrite during the process; do not use clear water, elapsed time or a bottled-bacteria claim as proof that the tank is ready. Keep the filter running throughout.</li>
                        <li><strong>Plant and stock with care.</strong> Add suitable live plants before or during cycling if the chosen method allows. Once tests confirm the filter can process the ammonia source, add a small, compatible first group. Introduce further animals gradually and check water quality after each addition.</li>
                        <li><strong>Maintain a steady routine.</strong> Test water according to the animals and system, remove uneaten food and waste, and make partial water changes as needed. Match replacement water temperature and condition it before use. Clean filter media gently in removed aquarium water when needed; never replace all biological media at once.</li>
                      </ol>
                      <p className="beginner-water-note"><strong>Freshwater reminder:</strong> Do not add marine salt to a freshwater aquarium as a routine treatment. “Aquarium salt” is not a substitute for marine salt mix, and neither should be added unless the exact species or treatment protocol calls for it.</p>
                    </section></>)}
                    {beginnerTopic === 'marine' && (<><section className="beginner-brackish-guide" aria-labelledby="beginner-marine-title">
                      <span className="eyebrow">MARINE BEGINNER GUIDE</span>
                      <h3 id="beginner-marine-title">How to set up a marine aquarium</h3>
                      <p>Marine aquariums need more preparation and tighter control of salinity than ordinary freshwater systems. Decide whether the goal is fish-only, fish with live rock, or a reef with corals before choosing equipment. The animals determine the required water quality, lighting, flow and filtration.</p>
                      <ol>
                        <li><strong>Plan the livestock and system type first.</strong> Research adult size, compatibility, swimming needs, feeding, temperature and salinity for every intended animal. Fish-only and reef systems are not identical; corals and other invertebrates may require additional stability and monitoring. Choose a tank large enough for the adult animals and allow room for equipment and maintenance.</li>
                        <li><strong>Choose suitable marine equipment.</strong> Use a marine-safe aquarium, stable stand, reliable heater and thermometer, effective biological filtration, and circulation pumps or wavemakers to prevent stagnant areas. A protein skimmer can help export dissolved organic waste, particularly in many reef and higher-bioload systems, but its need and sizing depend on the design. Use marine-appropriate lighting; reef corals have specific lighting requirements.</li>
                        <li><strong>Use appropriate source water.</strong> RO/DI water is commonly preferred for mixing marine saltwater because it reduces unwanted dissolved contaminants that can enter with tap water. If using another source, test it and confirm it is suitable for the intended marine system. Do not assume ordinary tap water is appropriate for a reef.</li>
                        <li><strong>Build a stable aquascape.</strong> Choose marine-safe rock (live or dry) and suitable substrate based on the animals and system. Secure rockwork so it cannot topple, leave swimming space and ensure water can circulate around the structure. Live rock can introduce organisms and biological activity; dry rock requires the biological system to mature.</li>
                        <li><strong>Mix saltwater separately and measure it.</strong> In a clean, dedicated, food-safe container, add a quality marine salt mix to the prepared water according to the manufacturer's instructions while circulating it. Allow it to dissolve fully, bring it close to the aquarium temperature and measure salinity with a calibrated refractometer or suitable hydrometer. A common full-strength marine reference is about 35 ppt (SG around 1.025–1.026), but use the target appropriate to the animals and measuring method. Never dose by scoop count alone.</li>
                        <li><strong>Fill, circulate and verify the system.</strong> Add the prepared saltwater carefully, start the filter, heater and circulation, and confirm there are no leaks. Check temperature and salinity again after the water is mixed. Keep salinity stable; salt does not evaporate, so evaporation top-ups are made with fresh suitable water, not saltwater. Replacement water for water changes must be mixed to the aquarium's target salinity and temperature.</li>
                        <li><strong>Cycle and test before adding animals.</strong> Establish the biological filter with a controlled fishless method and test ammonia and nitrite until the cycle is demonstrated. Also monitor nitrate, pH and salinity. Reef systems need additional testing and management, commonly including alkalinity, calcium and magnesium, according to the corals being kept. Do not add livestock based only on a calendar or clear water.</li>
                        <li><strong>Add livestock slowly and maintain stability.</strong> Begin with a small, suitable first addition only after the system is ready. Acclimate each animal using a method appropriate to its transport time and sensitivity. Quarantine where practical. Make measured water changes, clean equipment and monitor salinity and water chemistry consistently; avoid sudden corrections.</li>
                      </ol>
                      <p className="beginner-water-note"><strong>Marine reminder:</strong> Use a proper marine salt mix, not table salt or freshwater aquarium salt. Never pour dry salt directly into an aquarium containing animals. Prepare and measure replacement saltwater before it is added.</p>
                    </section></>)}
                    <div className="beginner-step-list">
{beginnerTopic === 'tank' && (                      <article><b>01</b><div><h3>Choose the right tank and location</h3><p>Decide whether you want freshwater, marine or brackish water. Choose a stable, level location away from direct sunlight and heat sources. Tank size and footprint affect which species can live comfortably.</p><strong>Why it matters:</strong><span>A larger, appropriately stocked volume is generally more stable and gives animals room; a small tank is not automatically easier.</span></div></article>)}
{beginnerTopic === 'inhabitants' && (                      <article><b>02</b><div><h3>Plan the inhabitants before buying</h3><p>Research adult size, group needs, temperament, water conditions, swimming space and whether the species can live with plants, shrimp or snails.</p><strong>Why it matters:</strong><span>Fish sold as small juveniles may grow much larger, eat tankmates or need groups. Compatibility depends on the actual combination and tank, not just species names.</span></div></article>)}
{beginnerTopic === 'equipment' && (                      <article><b>03</b><div><h3>Set up equipment and prepare water</h3><p>Install suitable filtration and heating where required. Treat tap water for chlorine or chloramine using a conditioner whose label covers your water supply. Start the filter and provide good oxygenation.</p><strong>Why it matters:</strong><span>Chlorine/chloramine can harm aquatic animals and beneficial bacteria. A water conditioner does not cycle a tank or remove the need for testing.</span></div></article>)}
{beginnerTopic === 'cycling' && (                      <article><b>04</b><div><h3>Cycle the aquarium before adding animals</h3><p>Grow beneficial bacteria in the filter using a controlled fishless ammonia source. The bacteria process ammonia into nitrite, then another group processes nitrite into nitrate.</p><strong>Why it matters:</strong><span>Ammonia and nitrite are toxic to fish and invertebrates. Adding fish to produce waste exposes them to the cycling process and is not recommended.</span></div></article>)}
{beginnerTopic === 'testing' && (                      <article><b>05</b><div><h3>Test and confirm the cycle</h3><p>Use appropriate tests for ammonia and nitrite during cycling; also monitor nitrate and the water parameters needed by your chosen species. Follow a reliable fishless-cycle method rather than relying on a fixed number of days.</p><strong>Why it matters:</strong><span>Clear water, bubbles, or a bottle claiming to start bacteria cannot prove the filter is ready. Test results are the evidence.</span></div></article>)}
{beginnerTopic === 'stocking' && (                      <article><b>06</b><div><h3>Add inhabitants gradually</h3><p>Only after the cycle is confirmed, acclimate a small, suitable first group. Avoid adding many animals at once. Monitor water quality after each addition and ensure group sizes and tankmates are appropriate.</p><strong>Why it matters:</strong><span>Every new animal adds waste and changes the biological load. Gradual stocking gives the filter time to adjust and makes problems easier to identify.</span></div></article>)}
{beginnerTopic === 'maintenance' && (                      <article><b>07</b><div><h3>Maintain the aquarium</h3><p>Keep the filter running, perform appropriate partial water changes, remove excess waste, feed carefully and monitor the animals. Clean filter media gently in removed aquarium water when needed; do not replace all biological media at once.</p><strong>Why it matters:</strong><span>Over-cleaning or replacing the filter media can remove beneficial bacteria and cause ammonia or nitrite spikes.</span></div></article>)}
                    </div>
{beginnerTopic === 'acclimation' && (<><section className="beginner-brackish-guide" aria-labelledby="beginner-acclimation-title">
                      <span className="eyebrow">BEGINNER LIVESTOCK GUIDE</span>
                      <h3 id="beginner-acclimation-title">How to acclimate new fish and invertebrates</h3>
                      <p>Acclimation helps new arrivals adjust to the temperature and water conditions of their new aquarium. First make sure the receiving tank is fully cycled, stable and suitable for the species. Acclimation cannot make an unready or incompatible tank safe.</p>
                      <ol>
                        <li><strong>Prepare before opening the bag.</strong> Dim the room and aquarium lights. Have a clean aquarium-only container, soft net or specimen cup, thermometer and suitable test kit ready. Check that the aquarium is running normally and that ammonia and nitrite are zero.</li>
                        <li><strong>For most locally purchased, hardy fish, match temperature first.</strong> Keep the transport bag closed and float it in the aquarium for around 10–20 minutes, following the seller's instructions and checking the temperature. Do not leave a bag in direct light or allow it to overheat.</li>
                        <li><strong>Adjust water chemistry only when appropriate.</strong> If the fish has travelled a short time and the source and tank water are reasonably similar, add small amounts of aquarium water gradually to the bag or a clean container. Avoid a prolonged process in a small volume of polluted transport water. For sensitive species or a substantial difference in pH, hardness or salinity, ask the supplier about the fish's current conditions and use a controlled drip method when suitable.</li>
                        <li><strong>Use a species-appropriate drip for sensitive invertebrates.</strong> Shrimp and some snails can be sensitive to changes in hardness and dissolved minerals. A slow drip into a clean container is often appropriate, but the duration should follow the species, its source water and the supplier's advice; do not treat one fixed time as correct for every animal.</li>
                        <li><strong>Take extra care with long-distance shipments.</strong> Transport water can accumulate carbon dioxide and ammonia. Opening a sealed bag can raise its pH and increase the proportion of toxic un-ionised ammonia. Do not automatically use a long drip or repeatedly open a long-shipped bag. Prepare the receiving or quarantine tank first, minimise delays and follow the shipper's species-specific procedure.</li>
                        <li><strong>Move the animal without transport water.</strong> Use a soft net or suitable container to transfer the fish or invertebrate. Do not pour shop or shipping water into the aquarium. Avoid unnecessary air exposure and rough handling, especially with delicate invertebrates.</li>
                        <li><strong>Keep the aquarium calm.</strong> Leave the lights dim or off for a settling period, provide hiding places and avoid chasing, handling or immediately trying to feed a stressed arrival. Offer a small appropriate meal once it has settled and is showing interest.</li>
                        <li><strong>Quarantine new arrivals where possible.</strong> Use a separate, fully cycled quarantine aquarium with suitable filtration, heat and hiding places. Observe new animals for several weeks before moving them into the display. Quarantine reduces risk but cannot guarantee that disease will never be introduced.</li>
                        <li><strong>Monitor after introduction.</strong> Watch breathing, swimming, posture, appetite and interactions with tankmates. Check ammonia and nitrite if behaviour changes or the aquarium is newly stocked. Add livestock gradually and allow the filter to adjust between additions.</li>
                      </ol>
                      <p className="beginner-water-note"><strong>Important:</strong> There is no single acclimation time or method for every fish, shrimp, snail or marine animal. The best method depends on the species, the difference between source and receiving water, the length of transport and the condition of the animal.</p>
                    </section> </>)}
{beginnerTopic === 'brackish' && (<><section className="beginner-brackish-guide" aria-labelledby="beginner-brackish-title">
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
                    </section> </>)}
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
