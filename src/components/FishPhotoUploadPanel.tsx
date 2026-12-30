import { useEffect, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { supabase } from '../auth/supabase';

type FishPhotoRecord = {
  id: string;
  commonName: string;
  imageUrl?: string;
  imageSourceUrl?: string;
  imageCredit?: string;
  imageLicense?: string;
  imageStatus?: string;
  imageNotes?: string;
};

type StoredOverride = {
  fish_id: string;
  common_name: string;
  storage_path: string | null;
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
  previous_attribution: string | null;
  previous_source_url: string | null;
  previous_licence_name: string | null;
  previous_licence_url: string | null;
  previous_image_kind: string | null;
  previous_match_type: string | null;
  previous_notes: string | null;
  sync_status: 'pending' | 'synced' | 'failed';
};

const ADMIN_EMAIL = 'spanseg@gmail.com';
const BUCKET = 'aa-catalogue-images';
const MAX_ORIGINAL_BYTES = 20 * 1024 * 1024;
const AI_CREDIT = 'Aquarium Adventures (AI-generated)';
const AI_PERMISSION = 'Reuse permission granted by Aquarium Adventures — may be reused anywhere, at any time.';

async function prepareWebImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1600 / bitmap.width, 1200 / bitmap.height);
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Your browser could not prepare this photo.');
    context.drawImage(bitmap, 0, 0, width, height);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(result => result ? resolve(result) : reject(new Error('Photo compression failed.')), 'image/webp', 0.82);
    });
    return blob;
  } finally {
    bitmap.close();
  }
}

export default function FishPhotoUploadPanel({ record }: { record: FishPhotoRecord }) {
  const { user } = useAuth();
  const isAdmin = (user?.email || '').toLowerCase() === ADMIN_EMAIL;
  const [stored, setStored] = useState<StoredOverride | null>(null);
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

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    void supabase.from('catalogue_image_overrides').select('*').eq('fish_id', record.id).maybeSingle()
      .then(({ data }) => { if (active) setStored((data || null) as StoredOverride | null); });
    return () => { active = false; };
  }, [isAdmin, record.id]);

  useEffect(() => {
    if (!file) { setPreview(''); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    if (!isAdmin || !stored || stored.sync_status !== 'pending') return;
    let active = true;
    const refresh = async () => {
      const { data, error: refreshError } = await supabase.from('catalogue_image_overrides').select('*').eq('fish_id', record.id).maybeSingle();
      if (!active || refreshError || !data) return;
      const next = data as StoredOverride; setStored(next);
      if (next.sync_status === 'synced') setMessage('Verified: committed to GitHub and published image bytes match the upload.');
      else if (next.sync_status === 'failed') setMessage('GitHub processing failed. The uploaded photo is retained for recovery; do not upload it again.');
    };
    const timer = window.setInterval(() => { void refresh(); }, 15000);
    return () => { active = false; window.clearInterval(timer); };
  }, [isAdmin, record.id, stored?.sync_status]);

  if (!isAdmin) return null;

  const chooseFile = (next: File | null) => {
    setError('');
    setMessage('');
    if (!next) { setFile(null); return; }
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(next.type)) {
      setError('Choose a JPG, PNG, WebP or AVIF image.');
      return;
    }
    if (next.size > MAX_ORIGINAL_BYTES) {
      setError('The original photo must be 20 MB or smaller. Large phone photos are compressed automatically after selection.');
      return;
    }
    setFile(next);
  };

  const savePhoto = async () => {
    if (!user?.email || !file || busy) return;
    if (!credit.trim() || !licence.trim() || !rightsConfirmed) {
      setError('Enter the photographer/creator credit and image rights, then confirm that you own the image or have permission to use it.');
      return;
    }
    setBusy(true); setError(''); setMessage('');
    let uploadedPath = '';
    try {
      const webImage = await prepareWebImage(file);
      const safeId = record.id.toLowerCase().replace(/[^a-z0-9-]/g, '-');
      uploadedPath = `${user.id}/${safeId}/${Date.now()}.webp`;
      const { error: uploadError } = await supabase.storage.from(BUCKET).upload(uploadedPath, webImage, {
        contentType: 'image/webp', cacheControl: '31536000', upsert: false,
      });
      if (uploadError) throw uploadError;
      const { data: publicData } = supabase.storage.from(BUCKET).getPublicUrl(uploadedPath);
      const { data: oldRow, error: readError } = await supabase.from('catalogue_image_overrides')
        .select('*').eq('fish_id', record.id).maybeSingle();
      if (readError) throw readError;
      const previous = oldRow as StoredOverride | null;
      const row = {
        fish_id: record.id,
        common_name: record.commonName,
        storage_path: uploadedPath,
        public_url: publicData.publicUrl,
        previous_image_url: previous?.public_url || record.imageUrl || null,
        previous_storage_path: previous?.storage_path || null,
        previous_attribution: previous?.attribution || record.imageCredit || null,
        previous_source_url: previous?.source_url || record.imageSourceUrl || null,
        previous_licence_name: previous?.licence_name || record.imageLicense || null,
        previous_licence_url: previous?.licence_url || null,
        previous_image_kind: previous?.image_kind || (record.imageStatus === 'generated_ai_pending_visual_review' ? 'ai_generated' : 'photograph'),
        previous_match_type: previous?.match_type || 'exact',
        previous_notes: previous?.notes || record.imageNotes || null,
        attribution: credit.trim(),
        source_url: sourceUrl.trim() || null,
        licence_name: licence.trim(),
        licence_url: licenceUrl.trim() || null,
        image_kind: kind,
        match_type: match,
        notes: notes.trim() || null,
        uploaded_by: user.email.toLowerCase(),
        sync_status: 'pending',
        github_commit_sha: null,
        github_image_path: null,
        synced_at: null,
        updated_at: new Date().toISOString(),
      };
      const { error: saveError } = await supabase.from('catalogue_image_overrides').upsert(row, { onConflict: 'fish_id' });
      if (saveError) throw saveError;
      const { data: savedRow } = await supabase.from('catalogue_image_overrides').select('*').eq('fish_id', record.id).maybeSingle();
      setStored((savedRow || row) as StoredOverride);
      window.dispatchEvent(new Event('aa-image-overrides-changed'));
      setFile(null); setCredit(AI_CREDIT); setSourceUrl(''); setLicence(AI_PERMISSION);
      setLicenceUrl(''); setKind('ai_generated'); setMatch('exact'); setNotes('AI-generated image; reuse permission granted by Aquarium Adventures.'); setRightsConfirmed(false);
      setMessage('Photo saved. Automatic GitHub processing, deployment and live image verification are queued.');
    } catch (err) {
      if (uploadedPath) await supabase.storage.from(BUCKET).remove([uploadedPath]);
      setError(err instanceof Error ? err.message : 'The photo could not be saved.');
    } finally {
      setBusy(false);
    }
  };

  const restorePrevious = async () => {
    if (!stored?.previous_image_url || busy) return;
    setBusy(true); setError(''); setMessage('');
    try {
      const { error: restoreError } = await supabase.from('catalogue_image_overrides').update({
        public_url: stored.previous_image_url,
        storage_path: stored.previous_storage_path,
        previous_image_url: stored.public_url,
        previous_storage_path: stored.storage_path,
        attribution: stored.previous_attribution || 'Credit not recorded',
        source_url: stored.previous_source_url,
        licence_name: stored.previous_licence_name || 'Licence not recorded',
        licence_url: stored.previous_licence_url,
        image_kind: stored.previous_image_kind === 'ai_generated' ? 'ai_generated' : 'photograph',
        match_type: stored.previous_match_type === 'lookalike' ? 'lookalike' : 'exact',
        notes: stored.previous_notes,
        previous_attribution: stored.attribution,
        previous_source_url: stored.source_url,
        previous_licence_name: stored.licence_name,
        previous_licence_url: stored.licence_url,
        previous_image_kind: stored.image_kind,
        previous_match_type: stored.match_type,
        previous_notes: stored.notes,
        sync_status: 'pending',
        github_commit_sha: null,
        github_image_path: null,
        synced_at: null,
        updated_at: new Date().toISOString(),
      }).eq('fish_id', record.id);
      if (restoreError) throw restoreError;
      const { data } = await supabase.from('catalogue_image_overrides').select('*').eq('fish_id', record.id).maybeSingle();
      setStored((data || null) as StoredOverride | null);
      window.dispatchEvent(new Event('aa-image-overrides-changed'));
      setMessage('Previous photo and its attribution/licence metadata restored. GitHub canonical sync is pending.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The previous photo could not be restored.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section style={{ marginTop: 18, padding: 16, border: '1px solid #cbded8', borderRadius: 14, background: '#f8fcfa' }}>
      <span className="eyebrow">ADMIN · CATALOGUE PHOTO</span>
      <h4 style={{ margin: '6px 0' }}>{stored?.public_url || record.imageUrl ? 'Replace Photo' : 'Add Photo'} — {record.commonName}</h4>
      <p style={{ margin: '6px 0 12px' }}>Choose a photo from your phone or computer. Large images are resized to a maximum of 1600 × 1200, converted to WebP and stripped of embedded metadata before upload.</p>
      {stored?.public_url && <p style={{ fontSize: 13 }}>A replacement photo is saved for this fish. <a href={stored.public_url} target="_blank" rel="noreferrer">View saved image</a></p>}
      <label style={{ display: 'block', margin: '10px 0' }}>Choose photo
        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={event => chooseFile(event.target.files?.[0] || null)} style={{ display: 'block', marginTop: 6, maxWidth: '100%' }}/>
      </label>
      {preview && <img src={preview} alt={record.commonName + ' upload preview'} style={{ display: 'block', width: '100%', maxWidth: 520, maxHeight: 300, objectFit: 'contain', margin: '8px 0', background: '#eaf0ed', borderRadius: 8 }}/>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 10 }}>
        <label>Photographer / creator credit<input value={credit} onChange={e => setCredit(e.target.value)} placeholder="Name or agreed credit" style={{ display: 'block', width: '100%' }}/></label>
        <label>Original source URL (optional)<input value={sourceUrl} onChange={e => setSourceUrl(e.target.value)} placeholder="https://…" style={{ display: 'block', width: '100%' }}/></label>
        <label>Image rights / licence<input value={licence} onChange={e => setLicence(e.target.value)} style={{ display: 'block', width: '100%' }}/></label>
        <label>Licence URL (optional)<input value={licenceUrl} onChange={e => setLicenceUrl(e.target.value)} placeholder="https://…" style={{ display: 'block', width: '100%' }}/></label>
        <label>Image type<select value={kind} onChange={e => { const next = e.target.value as 'photograph' | 'ai_generated'; setKind(next); if (next === 'ai_generated') { setCredit(AI_CREDIT); setLicence(AI_PERMISSION); setSourceUrl(''); setNotes('AI-generated image; reuse permission granted by Aquarium Adventures.'); } else { setCredit(''); setLicence(''); setSourceUrl(''); setNotes(''); } }} style={{ display: 'block', width: '100%' }}><option value="photograph">Photograph</option><option value="ai_generated">AI-generated artwork</option></select></label>
        <label>Species match<select value={match} onChange={e => setMatch(e.target.value as 'exact' | 'lookalike')} style={{ display: 'block', width: '100%' }}><option value="exact">Exact species</option><option value="lookalike">Lookalike — label as such</option></select></label>
      </div>
      <label style={{ display: 'block', marginTop: 10 }}>Notes (optional)<textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} style={{ display: 'block', width: '100%' }}/></label>
      <label style={{ display: 'flex', gap: 8, alignItems: 'flex-start', margin: '12px 0' }}><input type="checkbox" checked={rightsConfirmed} onChange={e => setRightsConfirmed(e.target.checked)}/> I own this image or have permission to use it in Aquarium Adventures, and the species match selected above is accurate to the best of my knowledge.</label>
      {error && <p role="alert" style={{ color: '#a12b2b' }}>{error}</p>}
      {message && <p role="status" style={{ color: '#176b4a' }}>{message}</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" className="primary-button" onClick={() => void savePhoto()} disabled={busy || !file}>{busy ? 'Saving photo…' : 'Save photo to catalogue'}</button>
        {stored?.previous_image_url && <button type="button" className="text-button" onClick={() => void restorePrevious()} disabled={busy}>Restore previous photo</button>}
      </div>
      <small style={{ display: 'block', marginTop: 10 }}>Your upload displays temporarily while automatic GitHub processing runs. It is marked synced only after the GitHub commit, Pages deployment and live image-byte verification succeed.</small>
    </section>
  );
}
