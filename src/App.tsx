import { useMemo, useState } from 'react';
import {
  BookOpen, Fish, Leaf, Search, Shell, Shrimp, Waves, Plus,
  ChevronRight, Droplets, Menu, X, Sparkles, FlaskConical,
  AlertCircle, ArrowLeft, Sprout, Layers3,
} from 'lucide-react';

type Page = 'Home' | 'Fish' | 'Shrimp' | 'Plants' | 'Snails' | 'Chemistry' | 'AI Search' | 'My Aquarium' | 'Fault Finding';
type WaterType = 'Freshwater' | 'Brackish' | 'Marine';
const primaryPages: { name: Page; icon: typeof Fish; description: string }[] = [
  { name: 'Fish', icon: Fish, description: 'Explore freshwater, brackish and marine fish.' },
  { name: 'Shrimp', icon: Shrimp, description: 'Explore shrimp and the wider crustacean directory.' },
  { name: 'Plants', icon: Leaf, description: 'Find aquatic plants for their suitable water types.' },
  { name: 'Snails', icon: Shell, description: 'Explore freshwater, brackish and marine snails.' },
  { name: 'Chemistry', icon: FlaskConical, description: 'Understand water types, tests and aquarium chemistry.' },
];
const waterTypes: WaterType[] = ['Freshwater', 'Brackish', 'Marine'];
const fishGroups: Record<WaterType, string[]> = {
  Freshwater: ['Catfish', 'Cichlids', 'Livebearers', 'Tetras', 'Barbs', 'Gouramis', 'Bettas', 'Rasboras', 'Loaches', 'Puffers', 'Goldfish', 'Other freshwater fish'],
  Brackish: ['Livebearers', 'Gobies', 'Puffers', 'Archerfish', 'Other brackish fish'],
  Marine: ['Reef fish', 'Damselfish', 'Clownfish', 'Tangs and surgeonfish', 'Wrasses', 'Gobies', 'Other marine fish'],
};
const crustaceanGroups = ['Shrimp', 'Crayfish', 'Crabs', 'Other crustaceans'];
const marineOrganisms = ['Marine fish', 'Shrimp and other crustaceans', 'Snails and other molluscs', 'Soft corals', 'LPS corals', 'SPS corals', 'Other validated coral groups', 'Anemones (separate from corals)', 'Marine algae and plants', 'Other marine invertebrates'];
const chemistryTopics = ['pH', 'Ammonia', 'Nitrite', 'Nitrate', 'GH', 'KH / Alkalinity', 'Chlorine and chloramine', 'Temperature', 'Dissolved oxygen', 'Salinity / specific gravity', 'TDS / conductivity', 'Phosphate', 'Calcium and magnesium', 'CO₂'];

function App() {
  const [active, setActive] = useState<Page>('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [waterType, setWaterType] = useState<WaterType | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);

  const navigate = (page: Page) => {
    setActive(page);
    setWaterType(null);
    setSelectedGroup(null);
    setSearch('');
    setMenuOpen(false);
  };
  const chooseWaterType = (type: WaterType) => {
    setWaterType(type);
    setSelectedGroup(null);
  };
  const currentGroups = useMemo(() => {
    if (active === 'Fish' && waterType) return fishGroups[waterType];
    if (active === 'Plants' && waterType) return waterType === 'Marine' ? ['Macroalgae', 'Seagrasses and other validated marine plants'] : ['Rhizome plants', 'Rosette plants', 'Stem plants', 'Floating plants', 'Mosses', 'Carpeting plants', 'Bulb and tuber plants', 'Other validated aquatic plants'];
    if (active === 'Snails' && waterType) return waterType === 'Marine' ? ['Nerites and other marine gastropods', 'Other marine snails and molluscs'] : ['Nerite-type snails', 'Mystery / apple snails', 'Rabbit snails', 'Ramshorn snails', 'Bladder and pond snails', 'Malaysian trumpet snails', 'Other validated snails'];
    return [];
  }, [active, waterType]);

  const isWaterDirectory = active === 'Fish' || active === 'Plants' || active === 'Snails';
  const filteredGroups = currentGroups.filter(group => group.toLowerCase().includes(search.toLowerCase()));
  const pageDescription: Partial<Record<Page, string>> = {
    Fish: 'Fish are organised by water type first. Choose an environment to explore its groups.',
    Shrimp: 'The wider Crustaceans directory includes shrimp, crayfish, crabs and other crustaceans.',
    Plants: 'Plants remain a dedicated directory and are also discoverable under every water type they are verified to tolerate.',
    Snails: 'Snails remain a dedicated directory and are also discoverable under every water type they are verified to tolerate.',
    Chemistry: 'Learn how water chemistry works in freshwater, brackish and marine systems. Values must be interpreted in context.',
    'AI Search': 'Search the AA catalogue by common name, scientific name, synonym or natural-language question. Live catalogue search is not connected yet.',
    'My Aquarium': 'Your tanks will have separate workspaces and records. This preview does not yet save aquarium data.',
    'Fault Finding': 'Describe what is happening in your aquarium. Diagnostic guidance must consider the full context and uncertainty.',
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="icon-button mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <button className="brand" onClick={() => navigate('Home')} aria-label="Aquarium Adventures home">
          <span className="brand-mark"><Waves size={23} /></span>
          <span><strong>Aquarium</strong><small>ADVENTURES</small></span>
        </button>
        <span className="topbar-note">Your aquarium companion</span>
        <button className="topbar-search" onClick={() => navigate('AI Search')}><Search size={16} /> AI Search</button>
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
          <div className="nav-divider" />
          <div className="nav-label">YOUR AQUARIUM</div>
          <button className={`nav-item ${active === 'My Aquarium' ? 'selected' : ''}`} onClick={() => navigate('My Aquarium')}><Waves size={18} /><span>My Aquarium</span></button>
          <button className={`nav-item ${active === 'Fault Finding' ? 'selected' : ''}`} onClick={() => navigate('Fault Finding')}><AlertCircle size={18} /><span>Fault Finding</span></button>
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
                  <button className="primary-button" onClick={() => navigate('Fish')}>Explore the catalogue <ChevronRight size={17} /></button>
                </div>
                <div className="welcome-art" aria-hidden="true">
                  <div className="sun-glow" /><div className="plant plant-one" /><div className="plant plant-two" />
                  <div className="fish-shape fish-one" /><div className="fish-shape fish-two" />
                  <div className="sand" /><span className="bubble bubble-one" /><span className="bubble bubble-two" />
                </div>
              </section>
              <section className="section-block">
                <div className="section-heading"><div><span className="eyebrow">DISCOVER</span><h2>Explore the aquarium</h2></div><span className="subtle">Five primary directories</span></div>
                <div className="category-grid category-grid-five">
                  {primaryPages.map(({ name, icon: Icon, description }, index) => (
                    <button className="category-card" key={name} onClick={() => navigate(name)}>
                      <span className={`category-icon tone-${index}`}><Icon size={22} /></span>
                      <strong>{name}</strong><span>{description}</span><ChevronRight className="card-arrow" size={17} />
                    </button>
                  ))}
                </div>
              </section>
              <section className="aquarium-promo">
                <div className="promo-icon"><Droplets size={23} /></div>
                <div><span className="eyebrow">YOUR AQUARIUM</span><h3>Bring your tank details together</h3><p>Manage multiple tanks, inhabitants, water readings and maintenance in one place.</p></div>
                <button className="secondary-button" onClick={() => navigate('My Aquarium')}>Open My Aquarium <ChevronRight size={16} /></button>
              </section>
            </>
          ) : (
            <section className="section-page">
              <button className="back-button" onClick={() => navigate('Home')}><ArrowLeft size={15} /> Home</button>
              <span className="eyebrow">AQUARIUM ADVENTURES / {active.toUpperCase()}</span>
              <h1>{active === 'Shrimp' ? 'Crustaceans' : active}</h1>
              <p className="page-intro">{pageDescription[active]}</p>

              {isWaterDirectory && !waterType && (
                <div className="selection-block">
                  <h2>Choose water type</h2>
                  <p>Only organisms with researched suitability should appear in each water-type view.</p>
                  <div className="water-grid">
                    {waterTypes.map(type => <button className="water-card" key={type} onClick={() => chooseWaterType(type)}><span><Droplets size={19} /></span><strong>{type === 'Marine' ? 'Marine / Saltwater' : type}</strong><ChevronRight size={17} /></button>)}
                  </div>
                </div>
              )}

              {active === 'Shrimp' && (
                <div className="selection-block">
                  <h2>Crustacean groups</h2>
                  <p>The homepage entry is Shrimp; the catalogue structure retains the broader Crustaceans scope.</p>
                  <div className="group-grid">{crustaceanGroups.map(group => <button className={`group-chip ${selectedGroup === group ? 'active' : ''}`} key={group} onClick={() => setSelectedGroup(group)}>{group}<ChevronRight size={15} /></button>)}</div>
                  <div className="cross-note"><Layers3 size={17} /> Each record will also carry its verified water-type classification.</div>
                  {selectedGroup && <div className="empty-state compact-empty"><span className="empty-icon"><BookOpen size={24} /></span><h2>{selectedGroup}</h2><p>Category structure only. Verified records and research status will be connected after the catalogue data layer is built.</p></div>}
                </div>
              )}

              {isWaterDirectory && waterType && (
                <div className="selection-block">
                  <div className="selection-title"><div><h2>{waterType === 'Marine' ? 'Marine / Saltwater' : waterType}</h2><p>Directory groups for this environment</p></div><button className="text-button" onClick={() => setWaterType(null)}>Change water type</button></div>
                  <div className="group-grid">{filteredGroups.map(group => <button className={`group-chip ${selectedGroup === group ? 'active' : ''}`} key={group} onClick={() => setSelectedGroup(group)}>{group}<ChevronRight size={15} /></button>)}</div>
                  {waterType === 'Marine' && active === 'Plants' && <p className="cross-note"><Sprout size={17} /> Marine algae and seagrasses are distinguished from freshwater aquatic plants.</p>}
                  {selectedGroup && <div className="empty-state compact-empty"><span className="empty-icon"><BookOpen size={24} /></span><h2>{selectedGroup}</h2><p>This group is part of the directory structure. Verified profiles and research status will be connected after the catalogue data layer is built.</p></div>}
                </div>
              )}

              {active === 'Chemistry' && (
                <>
                  <div className="selection-block">
                    <h2>Water environments</h2>
                    <div className="water-grid">{waterTypes.map(type => <button className="water-card" key={type} onClick={() => chooseWaterType(type)}><span><Droplets size={19} /></span><strong>{type === 'Marine' ? 'Marine / Saltwater' : type}</strong><ChevronRight size={17} /></button>)}</div>
                    {waterType === 'Marine' && <div className="marine-list"><h3>Marine organism directory</h3><p>Marine content includes these groups. Anemones are not classified as corals.</p><div className="group-grid">{marineOrganisms.map(item => <span className="group-chip static-chip" key={item}>{item}</span>)}</div></div>}
                  </div>
                  <div className="selection-block">
                    <h2>Water chemistry topics</h2>
                    <div className="topic-grid">{chemistryTopics.map(topic => <button className="topic-chip" key={topic} onClick={() => setSelectedGroup(topic)}>{topic}</button>)}</div>
                    {selectedGroup && chemistryTopics.includes(selectedGroup) && <div className="empty-state compact-empty"><span className="empty-icon"><FlaskConical size={24} /></span><h2>{selectedGroup}</h2><p>Topic structure reserved for evidence-based explanations, test interpretation, interactions, safe actions and source references.</p></div>}
                  </div>
                </>
              )}

              {active === 'AI Search' && (
                <div className="selection-block">
                  <h2>Search Aquarium Adventures</h2>
                  <p>Search will recognise common names, scientific names, synonyms, trade names and spelling variations. Results will distinguish published profiles from research candidates.</p>
                  <label className="search-box"><Search size={18} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Try a common name, scientific name or aquarium question…" /></label>
                  <div className="cross-note"><AlertCircle size={17} /> Search interface foundation only. It is not connected to a live catalogue or external research service yet.</div>
                </div>
              )}

              {active === 'My Aquarium' && (
                <div className="empty-state"><span className="empty-icon"><Waves size={27} /></span><h2>Your aquarium space</h2><p>Multiple tank workspaces, tank-specific information and inhabitant tracking are planned. This GitHub preview does not yet save personal aquarium data.</p><button className="primary-button" disabled><Plus size={17} /> Add an aquarium</button><div className="setup-link"><BookOpen size={16} /> Beginner Setups belongs inside My Aquarium and will be added as a guided setup journey.</div></div>
              )}
              {active === 'Fault Finding' && (
                <div className="empty-state"><span className="empty-icon"><AlertCircle size={27} /></span><h2>Describe the problem</h2><p>Fault Finding will accept ordinary-language observations, a timeline and optional water readings. It will explain possible causes and uncertainty rather than claim an unverified diagnosis.</p><label className="search-box"><Search size={18} /><input placeholder="Describe what is happening in your aquarium…" /></label></div>
              )}
            </section>
          )}
          <footer>© Aquarium Adventures <span>•</span> GitHub development preview — catalogue records and personal data are not connected yet.</footer>
        </main>
      </div>
      {menuOpen && <button className="scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
    </div>
  );
}

export default App;
