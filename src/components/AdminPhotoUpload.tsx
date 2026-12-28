import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { ImagePlus, X, Upload, RotateCcw, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { supabase } from '../auth/supabase';

const ADMIN_EMAIL = 'spanseg@gmail.com';
const BUCKET = 'aa-catalogue-images';
const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

type ExistingOverride = {
  fish_id: string;
  common_name: string;
  storage_path: string;
  public_url: string;
  previous_image_url: string | null;
  previous_storage_path: string | null;
  attribution: string;
  source_url: string | null;
  licence_name: string;
  licence_url: string | null;
  image_kind: 'ai_generated' | 'photograph';
  match_type: 'exact' | 'lookalike';
  notes: string | null;
  uploaded_by: string;
};

export default function AdminPhotoUpload() {
  const { user } = useAuth();
  const isAdmin = user?.email?.trim().toLowerCase() === ADMIN_EMAIL;
  const [open, setOpen] = useState(false);
  const [fishId, setFishId] = useState('');
  const [commonName, setCommonName] = useState('');
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [attribution, setAttribution] = useState('Created by Aquarium Adventures administrator');
  const [sourceUrl, setSourceUrl] = useState('');
  const [licenceName, setLicenceName] = useState('AI-generated image — creator/tool terms apply');
  const [licenceUrl, setLicenceUrl] = useState('');
  const [imageKind, setImageKind] = useState<'ai_generated' | 'photograph'>('ai_generated');
  const [matchType, setMatchType] = useState<'exact' | 'lookalike'>('exact');
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [existing, setExisting] = useState<ExistingOverride | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const canSubmit = useMemo(() => Boolean(
    fishId.trim() && /^[a-z0-9][a-z0-9-]*$/i.test(fishId.trim()) &&
    commonName.trim() && file && attribution.trim() && licenceName.trim()
  ), [fishId, commonName, file, attribution, licenceName]);

  useEffect(() => {
    if (!file) { setPreviewUrl(''); return; }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    if (!isAdmin || !open || !fishId.trim() || !/^[a-z0-9][a-z0-9-]*$/i.test(fishId.trim())) {
      setExisting(null);
      return;
    }
    let active = true;
    const timer = window.setTimeout(async () => {
      const { data } = await supabase.from('catalogue_image_overrides')
        .select('*').eq('fish_id', fishId.trim()).maybeSingle();
      if (active) {
        setExisting(data as ExistingOverride | null);
        if (data?.public_url) setMessage('An uploaded image already exists for this fish. A new upload will keep its current image as the previous version.');
      }
    }, 350);
    return () => { active = false; window.clearTimeout(timer); };
  }, [fishId, isAdmin, open]);

  if (!isAdmin) return null;

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.files?.[0] || null;
    setError('');
    setMessage('');
    if (!next) { setFile(null); return; }
    if (!ALLOWED_TYPES.includes(next.type)) {
      setFile(null);
      setError('Choose a JPEG, PNG, WebP or AVIF image.');
      event.target.value = '';
      return;
    }
    if (next.size > MAX_BYTES) {
      setFile(null);
      setError('The image is larger than 10 MB. Please choose a smaller image.');
      event.target.value = '';
      return;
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
      const extension = file!.type === 'image/jpeg' ? 'jpg' : file!.type.split('/')[1];
      const safeName = file!.name.replace(/[^a-zA-Z0-9._-]/g, '-').slice(-70);
      uploadedPath = id + '/' + Date.now() + '-' + safeName.replace(/\.[^.]+$/, '') + '.' + extension;
      const { error: uploadError } = await supabase.storage.from(BUCKET).upload(uploadedPath, file!, {
        contentType: file!.type,
        cacheControl: '31536000',
        upsert: false,
      });
      if (uploadError) throw uploadError;
      const { data: publicData } = supabase.storage.from(BUCKET).getPublicUrl(uploadedPath);
      const oldUrl = existing?.public_url || currentImageUrl.trim() || null;
      const record = {
        fish_id: id,
        common_name: commonName.trim(),
        storage_path: uploadedPath,
        public_url: publicData.publicUrl,
        previous_image_url: oldUrl,
        previous_storage_path: existing?.storage_path || null,
        attribution: attribution.trim(),
        source_url: sourceUrl.trim() || null,
        licence_name: licenceName.trim(),
        licence_url: licenceUrl.trim() || null,
        image_kind: imageKind,
        match_type: matchType,
        notes: notes.trim() || null,
        uploaded_by: user.email.toLowerCase(),
        updated_at: new Date().toISOString(),
      };
      const { error: saveError } = await supabase.from('catalogue_image_overrides').upsert(record, { onConflict: 'fish_id' });
      if (saveError) throw saveError;
      setExisting(record as ExistingOverride);
      setCurrentImageUrl(publicData.publicUrl);
      setFile(null);
      setMessage('Photo uploaded and saved. The image and its attribution are stored against this fish ID. Catalogue display integration and GitHub repository sync are still pending.');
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
    const { error: restoreError } = await supabase.from('catalogue_image_overrides').update({
      public_url: existing.previous_image_url,
      previous_image_url: existing.public_url,
      storage_path: existing.previous_storage_path || existing.storage_path,
      previous_storage_path: existing.storage_path,
      updated_at: new Date().toISOString(),
    }).eq('fish_id', existing.fish_id);
    if (restoreError) setError(restoreError.message);
    else {
      setExisting({ ...existing, public_url: existing.previous_image_url, previous_image_url: existing.public_url, storage_path: existing.previous_storage_path || existing.storage_path, previous_storage_path: existing.storage_path });
      setMessage('Previous image restored in the saved override record.');
    }
    setBusy(false);
  };

  return (
    <div className="aa-admin-photo-root">
      <button className="aa-admin-photo-launcher" type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label="Open administrator photo uploader">
        <ImagePlus size={19}/><span>Replace Photo</span>
      </button>
      {open && <section className="aa-admin-photo-panel" aria-label="Administrator photo replacement">
        <header className="aa-admin-photo-header">
          <div><span className="eyebrow">ADMINISTRATOR ONLY</span><h2>Replace a fish photo</h2><p><ShieldCheck size={14}/> Signed in as {user?.email}</p></div>
          <button type="button" className="aa-admin-photo-close" onClick={() => setOpen(false)} aria-label="Close photo uploader"><X size={18}/></button>
        </header>
        <div className="aa-admin-photo-notice"><AlertCircle size={16}/> Uploads are restricted to your administrator account. Images are stored as new versions so the previous file is not overwritten.</div>
        <form onSubmit={save}>
          <label>Fish catalogue ID<input value={fishId} onChange={e=>setFishId(e.target.value)} placeholder="e.g. peckoltia-compta" required pattern="[A-Za-z0-9][A-Za-z0-9-]*"/></label>
          <label>Common name<input value={commonName} onChange={e=>setCommonName(e.target.value)} placeholder="e.g. Leopard Frog Pleco" required/></label>
          {existing && <div className="aa-admin-photo-existing"><CheckCircle2 size={15}/> Saved image found for {existing.common_name}. A replacement will retain the previous URL.</div>}
          <label>Choose image from phone or computer<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={handleFile} required/><small>JPEG, PNG, WebP or AVIF · maximum 10 MB</small></label>
          {previewUrl && <div className="aa-admin-photo-preview"><img src={previewUrl} alt="Selected photo preview"/><span>{file?.name}</span></div>}
          <label>Image type<select value={imageKind} onChange={e=>setImageKind(e.target.value as 'ai_generated'|'photograph')}><option value="ai_generated">AI-generated image</option><option value="photograph">Photograph</option></select></label>
          <label>Species match<select value={matchType} onChange={e=>setMatchType(e.target.value as 'exact'|'lookalike')}><option value="exact">Exact species / form</option><option value="lookalike">Lookalike — clearly labelled</option></select></label>
          <label>Creator / photographer credit<input value={attribution} onChange={e=>setAttribution(e.target.value)} required/></label>
          <label>Image rights / AI tool terms<input value={licenceName} onChange={e=>setLicenceName(e.target.value)} required placeholder="Record the applicable licence or AI tool terms"/></label>
          <label>Licence / terms URL (optional)<input type="url" value={licenceUrl} onChange={e=>setLicenceUrl(e.target.value)} placeholder="https://…"/></label>
          <label>Original source URL (optional)<input type="url" value={sourceUrl} onChange={e=>setSourceUrl(e.target.value)} placeholder="https://…"/></label>
          <label>Notes (optional)<textarea value={notes} onChange={e=>setNotes(e.target.value)} rows={2} placeholder="AI tool, prompt notes, exact identity checks…"/></label>
          <label>Current image URL (only if no saved override exists)<input type="url" value={currentImageUrl} onChange={e=>setCurrentImageUrl(e.target.value)} placeholder="Paste existing image URL if known"/></label>
          {existing?.previous_image_url && <button className="aa-admin-photo-restore" type="button" onClick={()=>void restorePrevious()} disabled={busy}><RotateCcw size={15}/> Restore previous saved image</button>}
          <button className="primary-button aa-admin-photo-save" type="submit" disabled={!canSubmit || busy}>{busy ? 'Uploading and saving…' : <><Upload size={16}/> Upload and save photo</>}</button>
        </form>
        {message && <div className="aa-admin-photo-success" role="status">{message}</div>}
        {error && <div className="auth-error" role="alert">{error}</div>}
        <small className="aa-admin-photo-footnote">This first stage saves the image and its record in AA's secure media store. It does not yet update the fish profile display or commit the image into the GitHub repository.</small>
      </section>}
    </div>
  );
}
