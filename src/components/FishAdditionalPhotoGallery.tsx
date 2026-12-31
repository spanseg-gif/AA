import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useAuth } from '../auth/AuthContext';
import { supabase } from '../auth/supabase';

type FishRecord = { id: string; commonName: string };
type AdditionalPhoto = {
  photo_id: string;
  fish_id: string;
  common_name: string;
  storage_path: string;
  public_url: string;
  attribution: string;
  source_url: string | null;
  licence_name: string;
  licence_url: string | null;
  image_kind: 'photograph' | 'ai_generated';
  match_type: 'exact' | 'lookalike';
  notes: string | null;
  sort_order: number;
  sync_status: 'pending' | 'synced' | 'failed';
};
const ADMIN_EMAIL = 'spanseg@gmail.com';
const BUCKET = 'aa-catalogue-images';
const MAX_ADDITIONAL = 5;
const AI_CREDIT = 'Aquarium Adventures (AI-generated)';
const AI_PERMISSION = 'Reuse permission granted by Aquarium Adventures — may be reused anywhere, at any time.';

async function prepareWebImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1600 / bitmap.width, 1200 / bitmap.height);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Your browser could not prepare this photo.');
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Photo compression failed.')), 'image/webp', 0.82);
    });
  } finally {
    bitmap.close();
  }
}

export default function FishAdditionalPhotoGallery({ record, hasPrimary = true }: { record: FishRecord; hasPrimary?: boolean }) {
  const { user } = useAuth();
  const isAdmin = (user?.email || '').toLowerCase() === ADMIN_EMAIL;
  const [photos, setPhotos] = useState<AdditionalPhoto[]>([]);
  const [failed, setFailed] = useState<string[]>([]);
  const [actionPhoto, setActionPhoto] = useState<AdditionalPhoto | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [replacePhoto, setReplacePhoto] = useState<AdditionalPhoto | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [credit, setCredit] = useState(AI_CREDIT);
  const [sourceUrl, setSourceUrl] = useState('');
  const [licence, setLicence] = useState(AI_PERMISSION);
  const [licenceUrl, setLicenceUrl] = useState('');
  const [kind, setKind] = useState<'photograph' | 'ai_generated'>('ai_generated');
  const [match, setMatch] = useState<'exact' | 'lookalike'>('exact');
  const [notes, setNotes] = useState('');
  const [rightsConfirmed, setRightsConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const refresh = async () => {
    const { data, error: readError } = await supabase.from('catalogue_fish_additional_photos')
      .select('*').eq('fish_id', record.id).eq('is_active', true)
      .order('sort_order', { ascending: true }).order('created_at', { ascending: true });
    if (readError) { setError(readError.message); return; }
    setPhotos((data || []) as AdditionalPhoto[]);
  };

  useEffect(() => { void refresh(); }, [record.id]);
  useEffect(() => {
    const open = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail !== record.id || !isAdmin) return;
      if (photos.length >= MAX_ADDITIONAL) { setMessage('This fish already has the maximum of five additional photos.'); return; }
      setActionPhoto(null); setReplacePhoto(null); setUploadOpen(true);
    };
    window.addEventListener('aa-additional-photo-open', open);
    return () => window.removeEventListener('aa-additional-photo-open', open);
  }, [record.id, isAdmin, photos.length]);

  useEffect(() => {
    if (!file) { setPreview(''); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const closeUpload = () => {
    setUploadOpen(false); setReplacePhoto(null); setFile(null); setPreview('');
    setCredit(AI_CREDIT); setSourceUrl(''); setLicence(AI_PERMISSION);
    setLicenceUrl(''); setKind('ai_generated'); setMatch('exact'); setNotes('AI-generated image; reuse permission granted by Aquarium Adventures.'); setRightsConfirmed(false);
    setError(''); setMessage('');
  };

  const chooseFile = (next: File | null) => {
    setError(''); setMessage('');
    if (!next) { setFile(null); return; }
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(next.type)) {
      setError('Choose a JPG, PNG, WebP or AVIF image.'); return;
    }
    if (next.size > 20 * 1024 * 1024) { setError('The original photo must be 20 MB or smaller.'); return; }
    setFile(next);
  };

  const savePhoto = async (event: FormEvent) => {
    event.preventDefault();
    if (!isAdmin || !user?.email || !file || busy) return;
    if (!credit.trim() || !licence.trim() || !rightsConfirmed) {
      setError('Enter the creator credit and image rights, then confirm that you own the image or have permission to use it.'); return;
    }
    if (!replacePhoto && photos.length >= MAX_ADDITIONAL) {
      setError('This fish already has the maximum of five additional photos.'); return;
    }
    setBusy(true); setError(''); setMessage('');
    let uploadedPath = '';
    try {
      const blob = await prepareWebImage(file);
      const safeId = record.id.toLowerCase().replace(/[^a-z0-9-]/g, '-');
      uploadedPath = user.id + '/' + safeId + '/additional-' + crypto.randomUUID() + '.webp';
      const { error: uploadError } = await supabase.storage.from(BUCKET).upload(uploadedPath, blob, {
        contentType: 'image/webp', cacheControl: '31536000', upsert: false,
      });
      if (uploadError) throw uploadError;
      const { data: publicData } = supabase.storage.from(BUCKET).getPublicUrl(uploadedPath);
      const values = {
        common_name: record.commonName, storage_path: uploadedPath, public_url: publicData.publicUrl,
        attribution: credit.trim(), source_url: sourceUrl.trim() || null,
        licence_name: licence.trim(), licence_url: licenceUrl.trim() || null,
        image_kind: kind, match_type: match, notes: notes.trim() || null,
        uploaded_by: user.email.toLowerCase(), sync_status: 'pending',
        github_commit_sha: null, github_image_path: null, synced_at: null,
        updated_at: new Date().toISOString(),
      };
      const result = replacePhoto
        ? await supabase.from('catalogue_fish_additional_photos').update(values).eq('photo_id', replacePhoto.photo_id)
        : await supabase.from('catalogue_fish_additional_photos').insert({
            ...values, fish_id: record.id, sort_order: photos.length,
          });
      if (result.error) throw result.error;
      await refresh();
      closeUpload();
      setMessage('Photo saved. GitHub processing and live image verification are queued.');
    } catch (err) {
      if (uploadedPath) await supabase.storage.from(BUCKET).remove([uploadedPath]);
      setError(err instanceof Error ? err.message : 'The photo could not be saved.');
    } finally { setBusy(false); }
  };

  const removePhoto = async (photo: AdditionalPhoto) => {
    if (!isAdmin || busy) return;
    setBusy(true); setError('');
    const { error: removeError } = await supabase.from('catalogue_fish_additional_photos')
      .update({ is_active: false, updated_at: new Date().toISOString() }).eq('photo_id', photo.photo_id);
    if (removeError) setError(removeError.message);
    else { setPhotos(current => current.filter(item => item.photo_id !== photo.photo_id)); setActionPhoto(null); }
    setBusy(false);
  };

  const visiblePhotos = useMemo(() => photos.filter(photo =>
    photo.public_url && photo.attribution && photo.licence_name && !failed.includes(photo.photo_id)
  ), [photos, failed]);

  if (!visiblePhotos.length && !isAdmin) return null;
  return (
    <section className={'fish-additional-gallery total-' + (visiblePhotos.length + (hasPrimary ? 1 : 0))} aria-label={'Additional photographs of ' + record.commonName}>
      {message && <p role="status" className="fish-additional-gallery-status">{message}</p>}
      {error && !uploadOpen && <p role="alert" className="fish-additional-gallery-status">{error}</p>}
      {visiblePhotos.length > 0 && (
        <div className={'fish-additional-gallery-grid count-' + visiblePhotos.length}>
          {visiblePhotos.map(photo => (
            isAdmin
              ? <button type="button" className="fish-additional-photo-tile" key={photo.photo_id}
                  onClick={() => setActionPhoto(photo)} aria-label={'Manage additional photo for ' + record.commonName}>
                  <img src={photo.public_url} alt={record.commonName + ' — additional view'} loading="lazy"
                    onError={() => setFailed(current => [...current, photo.photo_id])}/>
                  <small>{photo.image_kind === 'ai_generated' ? 'AI-generated' : photo.attribution + ' · ' + photo.licence_name}</small>
                </button>
              : <figure className="fish-additional-photo-tile" key={photo.photo_id}>
                  <img src={photo.public_url} alt={record.commonName + ' — additional view'} loading="lazy"
                    onError={() => setFailed(current => [...current, photo.photo_id])}/>
                  <figcaption>{photo.attribution} · {photo.licence_name}</figcaption>
                </figure>
          ))}
        </div>
      )}

      {isAdmin && actionPhoto && (
        <div className="fish-photo-dialog-backdrop" role="presentation" onClick={() => setActionPhoto(null)}>
          <section className="fish-photo-action-dialog" role="dialog" aria-modal="true" aria-label="Additional photo actions" onClick={event => event.stopPropagation()}>
            <button type="button" className="fish-photo-dialog-close" onClick={() => setActionPhoto(null)} aria-label="Close">×</button>
            <h4>{record.commonName}</h4>
            {photos.length < MAX_ADDITIONAL && <button type="button" className="primary-button" onClick={() => { setActionPhoto(null); setReplacePhoto(null); setUploadOpen(true); }}>Add another photo</button>}
            <button type="button" className="secondary-button" onClick={() => { setReplacePhoto(actionPhoto); setActionPhoto(null); setUploadOpen(true); }}>Replace this photo</button>
            <button type="button" className="secondary-button" disabled={busy} onClick={() => void removePhoto(actionPhoto)}>Remove this photo</button>
            <button type="button" className="secondary-button" onClick={() => setActionPhoto(null)}>Cancel</button>
          </section>
        </div>
      )}

      {isAdmin && uploadOpen && (
        <div className="fish-photo-dialog-backdrop" role="presentation" onClick={closeUpload}>
          <form className="fish-additional-upload-dialog" role="dialog" aria-modal="true" aria-label={replacePhoto ? 'Replace additional photo' : 'Add another photo'} onSubmit={savePhoto} onClick={event => event.stopPropagation()}>
            <div className="fish-photo-upload-dialog-heading">
              <strong>{replacePhoto ? 'Replace additional photo' : 'Add another photo'} — {record.commonName}</strong>
              <button type="button" className="fish-photo-dialog-close" onClick={closeUpload} aria-label="Close">×</button>
            </div>
            <label>Choose photo<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={event => chooseFile(event.target.files?.[0] || null)}/></label>
            {preview && <img className="fish-additional-upload-preview" src={preview} alt="Photo preview"/>}
            <label>Photographer / creator credit<input value={credit} onChange={event => setCredit(event.target.value)} required/></label>
            <label>Original source URL (optional)<input type="url" value={sourceUrl} onChange={event => setSourceUrl(event.target.value)}/></label>
            <label>Image rights / licence<input value={licence} onChange={event => setLicence(event.target.value)} required/></label>
            <label>Licence URL (optional)<input type="url" value={licenceUrl} onChange={event => setLicenceUrl(event.target.value)}/></label>
            <label>Image type<select value={kind} onChange={event => { const next = event.target.value as 'photograph' | 'ai_generated'; setKind(next); if (next === 'ai_generated') { setCredit(AI_CREDIT); setLicence(AI_PERMISSION); setSourceUrl(''); setNotes('AI-generated image; reuse permission granted by Aquarium Adventures.'); } else { setCredit(''); setLicence(''); setSourceUrl(''); setNotes(''); } }}><option value="photograph">Photograph</option><option value="ai_generated">AI-generated artwork</option></select></label>
            <label>Species match<select value={match} onChange={event => setMatch(event.target.value as 'exact' | 'lookalike')}><option value="exact">Exact species</option><option value="lookalike">Lookalike — label as such</option></select></label>
            <label>Notes (optional)<textarea value={notes} onChange={event => setNotes(event.target.value)} rows={2}/></label>
            <label className="fish-additional-rights-confirm"><input type="checkbox" checked={rightsConfirmed} onChange={event => setRightsConfirmed(event.target.checked)}/> I own this image or have permission to use it in Aquarium Adventures, and the selected species match is accurate to the best of my knowledge.</label>
            {error && <p role="alert">{error}</p>}
            {message && <p role="status">{message}</p>}
            <button type="submit" className="primary-button" disabled={busy || !file}>{busy ? 'Saving photo…' : 'Save photo'}</button>
          </form>
        </div>
      )}
    </section>
  );
}
