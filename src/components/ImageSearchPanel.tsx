import { useState } from 'react';
import { Search, Image as ImageIcon, ExternalLink, AlertCircle } from 'lucide-react';
import { supabase } from '../auth/supabase';
import { useAuth } from '../auth/AuthContext';

type Candidate = {
  imageUrl: string;
  observationUrl: string;
  attribution: string;
  licenseCode: string;
  licenseLabel: string;
  licenseUrl: string;
  observedOn?: string | null;
  taxonName: string;
  commonName?: string | null;
  scientificName: string;
  observer?: string;
  observationId: number;
  status: string;
};
type SearchResponse = {
  candidates?: Candidate[];
  taxon?: { id: number; name: string; preferredCommonName?: string | null; rank?: string };
  suggestions?: { id: number; name: string; preferredCommonName?: string | null; rank?: string }[];
  message?: string;
  error?: string;
};

export default function ImageSearchPanel({ onRequireSignIn }: { onRequireSignIn: () => void }) {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<Candidate[]>([]);
  const [taxon, setTaxon] = useState<SearchResponse['taxon']>();
  const [suggestions, setSuggestions] = useState<NonNullable<SearchResponse['suggestions']>>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const searchImages = async () => {
    if (!user) { onRequireSignIn(); return; }
    if (!query.trim() || busy) return;
    setBusy(true); setError(''); setMessage(''); setItems([]); setTaxon(undefined); setSuggestions([]);
    try {
      const { data, error: invokeError } = await supabase.functions.invoke('aa-ai', {
        body: { task: 'aquarium_image_search', query: query.trim(), maxResults: 8 },
      });
      if (invokeError || data?.error) throw new Error(data?.error || invokeError?.message || 'Image search failed.');
      const result = data as SearchResponse;
      setItems(Array.isArray(result.candidates) ? result.candidates : []);
      setTaxon(result.taxon);
      setSuggestions(result.suggestions || []);
      setMessage(result.message || '');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image search could not be completed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="ai-image-search" style={{ marginTop: 28, padding: 20, border: '1px solid var(--border, #d8e2df)', borderRadius: 18, background: 'var(--surface, #fff)' }}>
      <span className="eyebrow">IMAGE RESEARCH · INATURALIST</span>
      <h3 style={{ margin: '8px 0' }}>Find real species photographs</h3>
      <p>Search by common or scientific name. Only CC0, CC BY and CC BY-SA photo licences are returned as candidates. Every result keeps its observation link, photographer credit and licence.</p>
      <label className="search-box"><Search size={18}/><input value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') void searchImages(); }} placeholder="e.g. Tiger barb or Puntigrus tetrazona"/></label>
      <div className="ai-search-actions">
        <button className="primary-button" onClick={() => void searchImages()} disabled={busy || !query.trim()}>{busy ? 'Searching photographs…' : 'Search iNaturalist photos'} <ImageIcon size={16}/></button>
        <span>{user ? 'Authenticated search' : 'Sign in to search'}</span>
      </div>
      {error && <div className="auth-error" role="alert">{error}</div>}
      {taxon && <p style={{ marginTop: 14 }}><strong>Matched taxon:</strong> {taxon.preferredCommonName || 'Common name not recorded'} · {taxon.rank || 'taxon'}</p>}
      {suggestions.length > 0 && <div style={{ marginTop: 12 }}><strong>Possible taxon matches — choose a more exact name and search again:</strong><ul>{suggestions.map(item => <li key={item.id}>{item.preferredCommonName || 'Common name not recorded'}</li>)}</ul></div>}
      {message && <p role="status" style={{ marginTop: 12 }}>{message}</p>}
      {items.length > 0 && <div className="ai-image-results" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 14, marginTop: 16 }}>
        {items.map(item => <article key={item.observationId + '-' + item.imageUrl} style={{ border: '1px solid var(--border, #d8e2df)', borderRadius: 12, overflow: 'hidden', minWidth: 0 }}>
          <img src={item.imageUrl} alt={item.commonName || item.scientificName} loading="lazy" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', background: '#edf2ef' }}/>
          <div style={{ padding: 12 }}>
            <strong>{item.commonName || 'Common name not recorded'}</strong>
            <details style={{ marginTop: 6 }}><summary>Research and identification</summary><p><strong>Scientific name:</strong> <em>{item.scientificName}</em></p></details>
            <p style={{ fontSize: 12, margin: '8px 0' }}>{item.attribution}</p>
            <p style={{ fontSize: 12, margin: '6px 0' }}>Licence: <a href={item.licenseUrl} target="_blank" rel="noreferrer">{item.licenseLabel}</a></p>
            {item.observedOn && <p style={{ fontSize: 12, margin: '6px 0' }}>Observed: {item.observedOn}</p>}
            <a href={item.observationUrl} target="_blank" rel="noreferrer">View original observation <ExternalLink size={12}/></a>
            <small style={{ display: 'block', marginTop: 8, color: '#8a5b21' }}>Candidate only — species identity and image rights must be checked before catalogue use.</small>
          </div>
        </article>)}
      </div>}
      <div className="cross-note" style={{ marginTop: 16 }}><AlertCircle size={17}/> iNaturalist observations are community-submitted. A research-grade observation and an allowed licence are useful screening signals, not a guarantee that the pictured organism or photograph is suitable for publication. Nothing is automatically added to the public catalogue.</div>
    </section>
  );
}
