import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { ImagePlus, X, Upload, RotateCcw, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { supabase } from '../auth/supabase';
import { CATALOGUE_DETAILED_PROFILES } from '../data/catalogue-profiles';
import { FISH_IMAGE_REPLACEMENT_OPTIONS } from '../data/fish-image-replacement-options';

const ADMIN_EMAIL = 'spanseg@gmail.com';
const BUCKET = 'aa-catalogue-images';
const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const BLOCKED_IDENTITY_ID = 'acantopsis-dialuzona-trade-choirorhynchos';

type ImageKind = 'ai_generated' | 'photograph';
type MatchType = 'exact' | 'lookalike';
type UploadMode = 'additional' | 'replace';
const MAX_ADDITIONAL_PHOTOS = 5;
const AI_CREDIT = 'Aquarium Adventures (AI-generated)';
const AI_PERMISSION = 'Reuse permission granted by Aquarium Adventures — may be reused anywhere, at any time.';
type ExistingOverride = {
  fish_id: string;
  common_name: string;
  storage_path: string | null;
  public_url: string;
  previous_image_url: string | null;
  previous_storage_path: string | null;
  previous_attribution: string | null;
  previous_source_url: string | null;
  previous_licence_name: string | null;
  previous_licence_url: string | null;
  previous_image_kind: ImageKind | null;
  previous_match_type: MatchType | null;
  previous_notes: string | null;
  attribution: string;
  source_url: string | null;
  licence_name: string;
  licence_url: string | null;
  image_kind: ImageKind;
  match_type: MatchType;
  notes: string | null;
  uploaded_by: string;
  sync_status: 'pending' | 'synced' | 'failed';
  github_commit_sha: string | null;
  github_image_path: string | null;
  synced_at: string | null;
};

export default function AdminPhotoUpload() {
  const { user } = useAuth();
  const isAdmin = user?.email?.trim().toLowerCase() === ADMIN_EMAIL;
  const [open, setOpen] = useState(false);
  const [manualIdMode, setManualIdMode] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [subcategoryFilter, setSubcategoryFilter] = useState('');
  const [fishSearch, setFishSearch] = useState('');
  const [fishId, setFishId] = useState('');
  const [uploadMode, setUploadMode] = useState<UploadMode>('additional');
  const [commonName, setCommonName] = useState('');
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [attribution, setAttribution] = useState(AI_CREDIT);
  const [sourceUrl, setSourceUrl] = useState('');
  const [licenceName, setLicenceName] = useState(AI_PERMISSION);
  const [licenceUrl, setLicenceUrl] = useState('');
  const [imageKind, setImageKind] = useState<ImageKind>('ai_generated');
  const [matchType, setMatchType] = useState<MatchType>('exact');
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [existing, setExisting] = useState<ExistingOverride | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fishCategories = useMemo(() => [...new Set(FISH_IMAGE_REPLACEMENT_OPTIONS.map(item => item.category))].sort((a, b) => a.localeCompare(b)), []);
  const fishSubcategories = useMemo(() => [...new Set(FISH_IMAGE_REPLACEMENT_OPTIONS.filter(item => !categoryFilter || item.category === categoryFilter).map(item => item.subcategory).filter(Boolean))].sort((a, b) => a.localeCompare(b)), [categoryFilter]);
  const filteredFishOptions = useMemo(() => FISH_IMAGE_REPLACEMENT_OPTIONS.filter(item =>
    (!categoryFilter || item.category === categoryFilter) &&
    (!subcategoryFilter || item.subcategory === subcategoryFilter) &&
    (!fishSearch.trim() || item.searchText.includes(fishSearch.trim().toLocaleLowerCase()))
  ), [categoryFilter, subcategoryFilter, fishSearch]);

  const canSubmit = useMemo(() => Boolean(
    fishId.trim() && /^[a-z0-9][a-z0-9-]*$/i.test(fishId.trim()) &&
    fishId.trim() !== BLOCKED_IDENTITY_ID &&
    commonName.trim() && file && attribution.trim() && licenceName.trim() &&
    (imageKind === 'ai_generated' || sourceUrl.trim())
  ), [fishId, commonName, file, attribution, licenceName, imageKind, sourceUrl]);

  useEffect(() => {
    if (!file) { setPreviewUrl(''); return; }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    if (!isAdmin || !open || !fishId.trim() || !/^[a-z0-9][a-z0-9-]*$/i.test(fishId.trim())) {
      setExisting(null);
      if (!fishId.trim()) setCurrentImageUrl('');
      return;
    }
    let active = true;
    setExisting(null);
    const baseline = CATALOGUE_DETAILED_PROFILES[fishId.trim()];
    setCurrentImageUrl(baseline?.imageUrl || '');
    const timer = window.setTimeout(async () => {
      const { data, error: lookupError } = await supabase.from('catalogue_image_overrides')
        .select('*').eq('fish_id', fishId.trim()).maybeSingle();
      if (!active) return;
      if (lookupError) { setError(lookupError.message); return; }
      const next = data as ExistingOverride | null;
      setExisting(next);
      setCurrentImageUrl(next?.public_url || baseline?.imageUrl || '');
      if (next?.sync_status === 'pending') setMessage('Automatic GitHub deployment and live verification are running.');
      else if (next?.sync_status === 'synced') setMessage('Verified: committed to GitHub and the published image bytes match this upload.');
      else if (next?.sync_status === 'failed') setMessage('GitHub processing failed. The uploaded photo is retained for recovery; do not upload it again.');
    }, 300);
    return () => { active = false; window.clearTimeout(timer); };
  }, [fishId, isAdmin, open]);

  useEffect(() => {
    if (!isAdmin || !existing || existing.sync_status !== 'pending') return;
    let active = true;
    const refresh = async () => {
      const { data, error: refreshError } = await supabase.from('catalogue_image_overrides').select('*').eq('fish_id', existing.fish_id).maybeSingle();
      if (!active || refreshError || !data) return;
      const next = data as ExistingOverride; setExisting(next); setCurrentImageUrl(next.public_url);
      if (next.sync_status === 'synced') setMessage('Verified: committed to GitHub and published image bytes match the upload.');
      else if (next.sync_status === 'failed') setMessage('GitHub processing failed. The uploaded photo is retained for recovery; do not upload it again.');
    };
    const timer = window.setInterval(() => { void refresh(); }, 15000);
    return () => { active = false; window.clearInterval(timer); };
  }, [isAdmin, existing?.fish_id, existing?.sync_status]);

  if (!isAdmin) return null;

  const handleFishSelection = (value: string) => {
    setMessage(''); setError(''); setFile(null); setUploadMode('additional');
    if (value === '__manual__') {
      setManualIdMode(true); setFishId(''); setCommonName(''); setCurrentImageUrl(''); setExisting(null);
      return;
    }
    const option = FISH_IMAGE_REPLACEMENT_OPTIONS.find(item => item.id === value);
    if (!option || option.disabled) return;
    setManualIdMode(false);
    setFishId(option.id);
    setCommonName(option.commonName);
    setCurrentImageUrl(CATALOGUE_DETAILED_PROFILES[option.id]?.imageUrl || '');
    setAttribution(AI_CREDIT); setSourceUrl(''); setLicenceName(AI_PERMISSION); setLicenceUrl('');
    setImageKind('ai_generated'); setMatchType('exact'); setNotes('AI-generated image; reuse permission granted by Aquarium Adventures.');
  };

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.files?.[0] || null;
    setError(''); setMessage('');
    if (!next) { setFile(null); return; }
    if (!ALLOWED_TYPES.includes(next.type)) {
      setFile(null); setError('Choose a JPEG, PNG, WebP or AVIF image.'); event.target.value = ''; return;
    }
    if (next.size > MAX_BYTES) {
      setFile(null); setError('The image is larger than 10 MB. Please choose a smaller image.'); event.target.value = ''; return;
    }
    setFile(next);
  };

  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit || !user?.email || busy) return;
    setBusy(true); setError(''); setMessage('');
    let uploadedPath = '';
    try {
      const id = fishId.trim();
      if (uploadMode === 'additional') {
        const { count, error: countError } = await supabase.from('catalogue_fish_additional_photos')
          .select('photo_id', { count: 'exact', head: true }).eq('fish_id', id).eq('is_active', true);
        if (countError) throw countError;
        if ((count || 0) >= MAX_ADDITIONAL_PHOTOS) throw new Error('This fish already has five additional photos. Remove one before adding another.');
      }
      const baseline = CATALOGUE_DETAILED_PROFILES[id];
      const extension = file!.type === 'image/jpeg' ? 'jpg' : file!.type.split('/')[1];
      const safeName = file!.name.replace(/[^a-zA-Z0-9._-]/g, '-').slice(-70);
      uploadedPath = uploadMode === 'additional'
        ? user!.id + '/' + id + '/additional-' + crypto.randomUUID() + '.' + extension
        : id + '/' + Date.now() + '-' + safeName.replace(/\.[^.]+$/, '') + '.' + extension;
      const { error: uploadError } = await supabase.storage.from(BUCKET).upload(uploadedPath, file!, {
        contentType: file!.type, cacheControl: '31536000', upsert: false,
      });
      if (uploadError) throw uploadError;
      const { data: publicData } = supabase.storage.from(BUCKET).getPublicUrl(uploadedPath);
      const previousImageUrl = existing?.public_url || currentImageUrl.trim() || baseline?.imageUrl || null;
      const record = {
        fish_id: id,
        common_name: commonName.trim(),
        storage_path: uploadedPath,
        public_url: publicData.publicUrl,
        previous_image_url: previousImageUrl,
        previous_storage_path: existing?.storage_path || null,
        previous_attribution: existing?.attribution || baseline?.imageCredit || null,
        previous_source_url: existing?.source_url || baseline?.imageSourceUrl || null,
        previous_licence_name: existing?.licence_name || baseline?.imageLicense || null,
        previous_licence_url: existing?.licence_url || null,
        previous_image_kind: existing?.image_kind || (baseline?.imageNotes?.toLowerCase().includes('ai-generated') ? 'ai_generated' : 'photograph'),
        previous_match_type: existing?.match_type || (baseline?.imageStatus === 'lookalike_pending_authorisation' ? 'lookalike' : 'exact'),
        previous_notes: existing?.notes || baseline?.imageNotes || null,
        attribution: attribution.trim(),
        source_url: sourceUrl.trim() || null,
        licence_name: licenceName.trim(),
        licence_url: licenceUrl.trim() || null,
        image_kind: imageKind,
        match_type: matchType,
        notes: notes.trim() || null,
        uploaded_by: user.email.toLowerCase(),
        sync_status: 'pending',
        github_commit_sha: null,
        github_image_path: null,
        synced_at: null,
        updated_at: new Date().toISOString(),
      };
      if (uploadMode === 'additional') {
        const { count } = await supabase.from('catalogue_fish_additional_photos')
          .select('photo_id', { count: 'exact', head: true }).eq('fish_id', id).eq('is_active', true);
        const { error: saveError } = await supabase.from('catalogue_fish_additional_photos').insert({
          fish_id: id, common_name: commonName.trim(), storage_path: uploadedPath, public_url: publicData.publicUrl,
          attribution: attribution.trim(), source_url: sourceUrl.trim() || null, licence_name: licenceName.trim(),
          licence_url: licenceUrl.trim() || null, image_kind: imageKind, match_type: matchType,
          notes: notes.trim() || null, uploaded_by: user!.email!.toLowerCase(),
          sort_order: count || 0, is_active: true, sync_status: 'pending', github_commit_sha: null,
          github_image_path: null, synced_at: null, updated_at: new Date().toISOString(),
        });
        if (saveError) throw saveError;
        setMessage('Additional photo saved. GitHub processing, deployment and live image verification are queued. The main photo has not been changed.');
      } else {
        const { error: saveError } = await supabase.from('catalogue_image_overrides').upsert(record, { onConflict: 'fish_id' });
        if (saveError) throw saveError;
        setExisting(record as ExistingOverride);
        setCurrentImageUrl(publicData.publicUrl);
        window.dispatchEvent(new Event('aa-image-overrides-changed'));
        setMessage('Main photo replacement saved. Automatic GitHub processing, deployment and live image verification are queued.');
      }
      setFile(null);
    } catch (err) {
      if (uploadedPath) await supabase.storage.from(BUCKET).remove([uploadedPath]);
      setError(err instanceof Error ? err.message : 'The photo could not be saved.');
    } finally {
      setBusy(false);
    }
  };

  const restorePrevious = async () => {
    if (!existing?.previous_image_url || busy) return;
    setBusy(true); setError(''); setMessage('');
    const baseline = CATALOGUE_DETAILED_PROFILES[existing.fish_id];
    const restored = {
      public_url: existing.previous_image_url,
      previous_image_url: existing.public_url,
      storage_path: existing.previous_storage_path,
      previous_storage_path: existing.storage_path,
      attribution: existing.previous_attribution || baseline?.imageCredit || '',
      source_url: existing.previous_source_url || baseline?.imageSourceUrl || null,
      licence_name: existing.previous_licence_name || baseline?.imageLicense || '',
      licence_url: existing.previous_licence_url || null,
      image_kind: existing.previous_image_kind || 'photograph',
      match_type: existing.previous_match_type || 'exact',
      notes: existing.previous_notes || baseline?.imageNotes || null,
      previous_attribution: existing.attribution,
      previous_source_url: existing.source_url,
      previous_licence_name: existing.licence_name,
      previous_licence_url: existing.licence_url,
      previous_image_kind: existing.image_kind,
      previous_match_type: existing.match_type,
      previous_notes: existing.notes,
      sync_status: 'pending',
      github_commit_sha: null,
      github_image_path: null,
      synced_at: null,
      updated_at: new Date().toISOString(),
    };
    const { error: restoreError } = await supabase.from('catalogue_image_overrides')
      .update(restored).eq('fish_id', existing.fish_id);
    if (restoreError) setError(restoreError.message);
    else {
      setExisting({ ...existing, ...restored } as ExistingOverride);
      setCurrentImageUrl(restored.public_url);
      window.dispatchEvent(new Event('aa-image-overrides-changed'));
      setMessage('Previous image and its attribution/licence restored. GitHub sync is pending.');
    }
    setBusy(false);
  };

  return (
    <div className="aa-admin-photo-root">
      <button className="aa-admin-photo-launcher" type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label="Open administrator add or replace photo uploader">
        <ImagePlus size={19}/><span>Add / Replace Photo</span>
      </button>
      {open && <section className="aa-admin-photo-panel" aria-label="Administrator photo replacement">
        <header className="aa-admin-photo-header">
          <div><span className="eyebrow">ADMINISTRATOR ONLY</span><h2>Add or replace a fish photo</h2><p><ShieldCheck size={14}/> Signed in as {user?.email}</p></div>
          <button type="button" className="aa-admin-photo-close" onClick={() => setOpen(false)} aria-label="Close photo uploader"><X size={18}/></button>
        </header>
        <div className="aa-admin-photo-notice"><AlertCircle size={16}/> Uploads are restricted to your administrator account. Each replacement stores a new file and preserves the previous image's URL, creator, source and licence.</div>
        <form onSubmit={save}>
          <div className="aa-admin-photo-filters">
            <label>Fish category
              <select value={categoryFilter} onChange={event => { setCategoryFilter(event.target.value); setSubcategoryFilter(''); setFishId(''); setCommonName(''); setCurrentImageUrl(''); setExisting(null); setManualIdMode(false); }}>
                <option value="">All categories</option>
                {fishCategories.map(category => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
            <label>Subcategory
              <select value={subcategoryFilter} onChange={event => { setSubcategoryFilter(event.target.value); setFishId(''); setCommonName(''); setCurrentImageUrl(''); setExisting(null); setManualIdMode(false); }} disabled={!fishSubcategories.length}>
                <option value="">All subcategories</option>
                {fishSubcategories.map(subcategory => <option key={subcategory} value={subcategory}>{subcategory}</option>)}
              </select>
            </label>
            <label>Search fish by common name, scientific name or catalogue ID
              <input type="search" value={fishSearch} onChange={event => setFishSearch(event.target.value)} placeholder="Search the complete fish list…" />
            </label>
          </div>
          <label>Choose fish by common name · {filteredFishOptions.length} matching listings
            <select value={manualIdMode ? '__manual__' : fishId} onChange={event => handleFishSelection(event.target.value)} required>
              <option value="">Select a fish…</option>
              {filteredFishOptions.map(option => <option key={option.id} value={option.id} disabled={option.disabled}>{option.commonName}{option.disabled ? ' — identity unresolved' : ''}</option>)}
              <option value="__manual__">Other fish — enter catalogue ID manually</option>
            </select>
          </label>
          {!manualIdMode && fishId && <div className="aa-admin-photo-existing"><CheckCircle2 size={15}/> {commonName} · catalogue ID <code>{fishId}</code></div>}
          {manualIdMode && <>
            <label>Fish catalogue ID<input value={fishId} onChange={event => { const id = event.target.value; setFishId(id); setCurrentImageUrl(CATALOGUE_DETAILED_PROFILES[id.trim()]?.imageUrl || ''); }} placeholder="e.g. peckoltia-compta" required pattern="[A-Za-z0-9][A-Za-z0-9-]*"/></label>
            <label>Common name<input value={commonName} onChange={event => setCommonName(event.target.value)} placeholder="Common name shown in AA" required/></label>
            <label>Current image URL (if not already in the GitHub profile)<input type="url" value={currentImageUrl} onChange={event => setCurrentImageUrl(event.target.value)} placeholder="https://…"/></label>
          </>}
          <fieldset className="aa-admin-photo-mode"><legend>What do you want to do?</legend><label><input type="radio" name="aa-photo-mode" checked={uploadMode === 'additional'} onChange={() => setUploadMode('additional')}/> Add another photo (keep the current main photo)</label><label><input type="radio" name="aa-photo-mode" checked={uploadMode === 'replace'} onChange={() => setUploadMode('replace')}/> Replace the main photo</label></fieldset>
          {uploadMode === 'replace' && existing && <div className="aa-admin-photo-existing"><CheckCircle2 size={15}/> Saved replacement found for {existing.common_name}. The next upload will preserve this image and its metadata as the previous version.</div>}
          {uploadMode === 'replace' && existing && <div className="aa-admin-photo-notice">{existing.sync_status === 'synced' ? 'GitHub commit and live image verification passed' : existing.sync_status === 'failed' ? 'GitHub processing failed — upload retained for recovery' : 'Automatic GitHub processing and deployment queued'}</div>}
          {currentImageUrl && <div className="aa-admin-photo-preview aa-admin-photo-current"><img src={currentImageUrl} alt={'Current catalogue image for ' + commonName}/><span>Current catalogue image</span></div>}
          <label>{uploadMode === 'additional' ? 'Choose additional image' : 'Choose replacement image'}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={handleFile} required/><small>JPEG, PNG, WebP or AVIF · maximum 10 MB</small></label>
          {previewUrl && <div className="aa-admin-photo-preview"><img src={previewUrl} alt="Selected replacement preview"/><span>{file?.name}</span></div>}
          <label>Image type<select value={imageKind} onChange={event => { const next = event.target.value as ImageKind; setImageKind(next); if (next === 'ai_generated') { setAttribution(AI_CREDIT); setLicenceName(AI_PERMISSION); setSourceUrl(''); setNotes('AI-generated image; reuse permission granted by Aquarium Adventures.'); } else { setAttribution(''); setLicenceName(''); setSourceUrl(''); setNotes(''); } }}><option value="photograph">Photograph</option><option value="ai_generated">AI-generated illustration</option></select></label>
          <label>Species match<select value={matchType} onChange={event => setMatchType(event.target.value as MatchType)}><option value="exact">Exact species / form</option><option value="lookalike">Close lookalike — clearly labelled</option></select></label>
          <label>Creator / photographer credit<input value={attribution} onChange={event => setAttribution(event.target.value)} required placeholder="Photographer or AI tool/creator"/></label>
          {imageKind === 'ai_generated' && <small>Pre-filled using the reuse permission you gave Aquarium Adventures. You can edit the wording if needed.</small>}
          <label>Original source URL<input type="url" value={sourceUrl} onChange={event => setSourceUrl(event.target.value)} required={imageKind === 'photograph'} placeholder="https://…"/></label>
          <label>Licence / AI tool terms<input value={licenceName} onChange={event => setLicenceName(event.target.value)} required placeholder="Exact reuse licence or AI terms"/></label>
          <label>Licence / terms URL (optional)<input type="url" value={licenceUrl} onChange={event => setLicenceUrl(event.target.value)} placeholder="https://…"/></label>
          <label>Notes (optional)<textarea value={notes} onChange={event => setNotes(event.target.value)} rows={2} placeholder="Species identity, lookalike source, AI tool/prompt, review notes…"/></label>
          {existing?.previous_image_url && <button className="aa-admin-photo-restore" type="button" onClick={() => void restorePrevious()} disabled={busy}><RotateCcw size={15}/> Restore previous image and metadata</button>}
          <button className="primary-button aa-admin-photo-save" type="submit" disabled={!canSubmit || busy}>{busy ? 'Uploading and saving…' : <><Upload size={16}/> {uploadMode === 'additional' ? 'Add additional photo' : 'Replace main photo'}</>}</button>
        </form>
        {message && <div className="aa-admin-photo-success" role="status">{message}</div>}
        {error && <div className="auth-error" role="alert">{error}</div>}
        <small className="aa-admin-photo-footnote">The photo displays temporarily while automatic GitHub processing runs. It is marked synced only after the GitHub commit, Pages deployment and live image-byte verification succeed.</small>
      </section>}
    </div>
  );
}
