import { useEffect, useMemo, useState } from 'react';
import {
  Fish, Leaf, Search, Shell, Waves, Plus, ChevronRight, Droplets,
  Menu, X, Sparkles, FlaskConical, AlertCircle, ArrowLeft, HeartPulse,
  Utensils, BookOpen, Layers3,
} from 'lucide-react';
import {
  CHEMISTRY_TOPICS, WATER_TYPE_LABELS,
  WATER_TYPE_CATEGORIES, type WaterType,
} from './domain/taxonomy';

type Tank = { id: string; name: string; waterType: string; volume: string };
type Page = 'Home' | 'Fresh Water' | 'Marine Water' | 'Brackish Water' | 'Chemistry' | 'Food' | 'AI Search' | 'My Aquarium' | 'Fault Finding' | 'Compatibility Checker';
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

function App() {
  const [active, setActive] = useState<Page>('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [waterType, setWaterType] = useState<WaterType | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [compatibilitySpecies, setCompatibilitySpecies] = useState(['', '']);
  const [compatibilityMessage, setCompatibilityMessage] = useState('');
  const [tanks, setTanks] = useState<Tank[]>([]);
  const [tankName, setTankName] = useState('');
  const [tankWaterType, setTankWaterType] = useState('Freshwater');
  const [tankVolume, setTankVolume] = useState('');
  const [tankMessage, setTankMessage] = useState('');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('aa-preview-tanks-v1');
      if (saved) setTanks(JSON.parse(saved) as Tank[]);
    } catch {
      setTankMessage('Saved preview tanks could not be loaded from this browser.');
    }
  }, []);

  const savePreviewTanks = (next: Tank[]) => {
    setTanks(next);
    try {
      window.localStorage.setItem('aa-preview-tanks-v1', JSON.stringify(next));
      setTankMessage('Tank saved on this device for preview testing.');
    } catch {
      setTankMessage('Tank added for this session, but this browser could not save it locally.');
    }
  };

  const addPreviewTank = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!tankName.trim()) {
      setTankMessage('Please enter a name for your tank.');
      return;
    }
    const next = [...tanks, { id: String(Date.now()) + '-' + Math.random().toString(36).slice(2, 8), name: tankName.trim(), waterType: tankWaterType, volume: tankVolume.trim() }];
    savePreviewTanks(next);
    setTankName('');
    setTankVolume('');
  };

  const navigate = (page: Page) => {
    setActive(page);
    setWaterType(pageWater[page] ?? null);
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setCompatibilitySpecies(['', '']);
    setCompatibilityMessage('');
    setSearch('');
    setMenuOpen(false);
  };
  const currentWaterType = pageWater[active] ?? waterType;
  const categories = currentWaterType ? WATER_TYPE_CATEGORIES[currentWaterType] : [];
  const currentCategory = categories.find(item => item.label === selectedCategory);
  const filteredCategories = useMemo(
    () => categories.filter(item => item.label.toLowerCase().includes(search.toLowerCase())),
    [categories, search],
  );

  const descriptions: Partial<Record<Page, string>> = {
    'Fresh Water': 'Choose an organism group, then explore its subcategories. Species appear here only when freshwater suitability has been researched and verified.',
    'Marine Water': 'Explore marine life by organism group. Corals and anemones are separate groups; species-level care and suitability require evidence review.',
    'Brackish Water': 'Choose an organism group, then explore organisms with evidence-supported brackish tolerance. Salinity and life-stage needs matter.',
    Chemistry: 'Learn how water chemistry works across freshwater, brackish and marine systems. Interpret readings in context.',
    Food: 'Explore food categories and feeding guidance linked to the needs of individual species. Product and retailer listings are not connected yet.',
    'AI Search': 'Search by common name, scientific name, synonym, trade name or natural-language question.',
    'My Aquarium': 'Manage separate aquarium workspaces, inhabitants, water readings and maintenance. Saving data is not connected in this preview.',
    'Fault Finding': 'Describe symptoms and a timeline. Diagnostic guidance should explain possible causes and uncertainty.',
    'Compatibility Checker': 'Compare two or more organisms and understand the reasons behind compatibility risks. The live evidence engine is not connected yet.',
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
        <span className="topbar-note">DEVELOPMENT PREVIEW · Work in progress</span>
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
          <button className={`nav-item ${active === 'Compatibility Checker' ? 'selected' : ''}`} onClick={() => navigate('Compatibility Checker')}><HeartPulse size={18} /><span>Compatibility Checker</span></button>
          <button className={`nav-item ${active === 'AI Search' ? 'selected' : ''}`} onClick={() => navigate('AI Search')}><Search size={18} /><span>AI Search</span></button>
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
                  <button className="primary-button" onClick={() => navigate('Fresh Water')}>Explore the catalogue <ChevronRight size={17} /></button>
                </div>
                <div className="welcome-art" aria-hidden="true">
                  <div className="sun-glow" /><div className="plant plant-one" /><div className="plant plant-two" />
                  <div className="fish-shape fish-one" /><div className="fish-shape fish-two" />
                  <div className="sand" /><span className="bubble bubble-one" /><span className="bubble bubble-two" />
                </div>
              </section>
              <section className="section-block">
                <div className="section-heading"><div><span className="eyebrow">DISCOVER</span><h2>Explore Aquarium Adventures</h2></div><span className="subtle">Five primary selections</span></div>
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
              <h1>{active}</h1>
              <p className="page-intro">{descriptions[active]}</p>

              {currentWaterType && (
                <div className="selection-block">
                  {!currentCategory ? (
                    <>
                      <div className="selection-title"><div><h2>{WATER_TYPE_LABELS[currentWaterType]}</h2><p>Choose an organism category</p></div></div>
                      <div className="category-grid">
                        {filteredCategories.map((category, index) => (
                          <button className="category-card" key={category.id} onClick={() => { setSelectedCategory(category.label); setSelectedSubcategory(null); }}>
                            <span className={`category-icon tone-${index % 5}`}>{category.id.includes('plant') ? <Leaf size={21} /> : category.id.includes('snail') || category.id.includes('mollusc') ? <Shell size={21} /> : category.id.includes('crust') || category.id.includes('shrimp') ? <Droplets size={21} /> : <Fish size={21} />}</span>
                            <strong>{category.label}</strong><span>{category.description}</span><ChevronRight className="card-arrow" size={17} />
                          </button>
                        ))}
                      </div>
                    </>
                  ) : !selectedSubcategory ? (
                    <>
                      <button className="back-button" onClick={() => setSelectedCategory(null)}><ArrowLeft size={15} /> All {WATER_TYPE_LABELS[currentWaterType]} categories</button>
                      <div className="selection-title"><div><h2>{currentCategory.label}</h2><p>Choose a group to explore</p></div></div>
                      <div className="group-dashboard">
                        {currentCategory.subcategories.map((item, index) => (
                          <button className="dashboard-tile" key={item} onClick={() => setSelectedSubcategory(item)}>
                            <span className="dashboard-number">{String(index + 1).padStart(2, '0')}</span><span><strong>{item}</strong><small>Open this group</small></span><ChevronRight size={17} />
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <button className="back-button" onClick={() => setSelectedSubcategory(null)}><ArrowLeft size={15} /> Back to {currentCategory.label}</button>
                      <div className="selection-title"><div><h2>{selectedSubcategory}</h2><p>{currentCategory.label} · {WATER_TYPE_LABELS[currentWaterType]}</p></div></div>
                      <div className="directory-next-level">
                        <span className="empty-icon"><BookOpen size={24} /></span>
                        <h3>Explore {selectedSubcategory}</h3>
                        <p>This has its own directory page. Further subgroups can appear as another dashboard once their structure has been researched and approved. Verified species profiles will appear here when connected.</p>
                        <span className="directory-note">No species records or suitability claims are being invented for this preview.</span>
                      </div>
                    </>
                  )}
                  <div className="cross-note"><Layers3 size={17} /> The same canonical species record will be discoverable through every verified applicable water type; categories do not create duplicate species records.</div>
                </div>
              )}

              {active === 'Chemistry' && (
                <div className="selection-block">
                  <h2>Water chemistry topics</h2>
                  <div className="topic-grid">{CHEMISTRY_TOPICS.map(topic => <button className="topic-chip" key={topic} onClick={() => setSelectedSubcategory(topic)}>{topic}</button>)}</div>
                  {selectedSubcategory && CHEMISTRY_TOPICS.includes(selectedSubcategory) && <div className="empty-state compact-empty"><span className="empty-icon"><FlaskConical size={24} /></span><h2>{selectedSubcategory}</h2><p>Topic structure reserved for evidence-based explanations, test interpretation, interactions, safe actions and source references.</p></div>}
                </div>
              )}

              {active === 'Food' && (
                <div className="selection-block">
                  <h2>Food categories</h2>
                  <p>Feeding guidance will be linked to species profiles and life stages. These are planned navigation groups, not product recommendations.</p>
                  <div className="group-grid">{['Flakes and micro-granules','Sinking pellets and wafers','Frozen foods','Live foods','Freeze-dried foods','Gel foods','Algae and vegetable foods','Specialist and species-specific diets'].map(item => <button className={`group-chip ${selectedSubcategory === item ? 'active' : ''}`} key={item} onClick={() => setSelectedSubcategory(item)}>{item}<ChevronRight size={15} /></button>)}</div>
                  {selectedSubcategory && <div className="empty-state compact-empty"><h2>{selectedSubcategory}</h2><p>Food information and species-specific feeding records are not connected yet.</p></div>}
                </div>
              )}

              {active === 'Compatibility Checker' && (
                <div className="selection-block compatibility-panel">
                  <h2>Compare aquarium species</h2>
                  <p>Enter at least two fish or other aquatic species to compare. The finished checker will explain compatibility risks and the conditions that affect them.</p>
                  <div className="species-compare-grid">
                    {compatibilitySpecies.map((species, index) => (
                      <label className="species-entry" key={index}>
                        <span>{index === 0 ? 'Species 1' : index === 1 ? 'Species 2' : `Species ${index + 1}`}</span>
                        <input value={species} onChange={event => { const next = [...compatibilitySpecies]; next[index] = event.target.value; setCompatibilitySpecies(next); setCompatibilityMessage(''); }} placeholder="Enter a fish or species name" />
                      </label>
                    ))}
                  </div>
                  <div className="compare-actions">
                    {compatibilitySpecies.length < 4 && <button className="secondary-button" onClick={() => setCompatibilitySpecies([...compatibilitySpecies, ''])}><Plus size={15} /> Add another species</button>}
                    <button className="primary-button" disabled={compatibilitySpecies.filter(x => x.trim()).length < 2} onClick={() => setCompatibilityMessage('Your species have been entered, but the evidence-backed comparison engine and species catalogue are not connected in this preview yet. No compatibility verdict can be calculated reliably at this stage.')}>Compare species <ChevronRight size={16} /></button>
                  </div>
                  {compatibilityMessage && <div className="cross-note"><AlertCircle size={17} /> {compatibilityMessage}</div>}
                  <div className="compatibility-checklist">
                    <h3>What the comparison will assess</h3>
                    <div className="group-grid">{['Aggression and territorial behaviour','Fin-nipping and harassment','Predation and prey size','Competition for food and space','Adult size and tank footprint','Water parameters and habitat','Group size, age and sex','Breeding behaviour and individual variation'].map(item => <span className="group-chip static-chip" key={item}>{item}</span>)}</div>
                  </div>
                  <div className="setup-link"><HeartPulse size={16} /> The separate My Aquarium checker will also use each tank's actual inhabitants, quantities, dimensions and water conditions.</div>
                </div>
              )}

              {active === 'AI Search' && (
                <div className="selection-block">
                  <h2>Search Aquarium Adventures</h2>
                  <p>Common names are primary. Search must also recognise scientific names, synonyms, trade names and spelling variations without creating duplicate species records.</p>
                  <label className="search-box"><Search size={18} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Try a common name, scientific name or aquarium question…" /></label>
                  <div className="cross-note"><AlertCircle size={17} /> Search interface foundation only. It is not connected to a live catalogue or external research service yet.</div>
                </div>
              )}

              {active === 'My Aquarium' && (
                <div className="my-aquarium-panel">
                  <div className="tank-preview-notice"><AlertCircle size={17} /><span><strong>Development preview:</strong> tanks are saved only in this browser on this device. They are not linked to an account or cloud backup yet. You can create tanks before adding any fish.</span></div>
                  <div className="selection-block tank-create-panel">
                    <h2>Add your aquarium</h2>
                    <p>Create the tank first. Fish, plants, snails, readings and maintenance can be added to each tank in later build stages.</p>
                    <form className="tank-form" onSubmit={addPreviewTank}>
                      <label>Tank name<input value={tankName} onChange={event => setTankName(event.target.value)} placeholder="e.g. Living room tank" required /></label>
                      <label>Water type<select value={tankWaterType} onChange={event => setTankWaterType(event.target.value)}><option>Freshwater</option><option>Marine</option><option>Brackish</option></select></label>
                      <label>Tank volume (optional)<input value={tankVolume} onChange={event => setTankVolume(event.target.value)} placeholder="e.g. 120 litres" /></label>
                      <button className="primary-button" type="submit"><Plus size={17} /> Create tank</button>
                    </form>
                    {tankMessage && <div className="cross-note"><AlertCircle size={16} /> {tankMessage}</div>}
                  </div>
                  <div className="tank-list-panel">
                    <div className="selection-title"><div><h2>My tanks</h2><p>{tanks.length} {tanks.length === 1 ? 'tank' : 'tanks'} created in this browser</p></div></div>
                    {tanks.length === 0 ? <div className="tank-empty"><Waves size={24} /><strong>No tanks added yet</strong><span>Your new tanks will appear here.</span></div> : <div className="tank-card-list">{tanks.map(tank => <article className="tank-card" key={tank.id}><span className="tank-card-icon"><Waves size={21} /></span><div><strong>{tank.name}</strong><span>{tank.waterType}{tank.volume ? ' · ' + tank.volume : ''}</span><small>No inhabitants added yet</small></div></article>)}</div>}
                  </div>
                  <div className="setup-link"><BookOpen size={16} /> Beginner Setups will be added as a guided setup journey inside My Aquarium.</div>
                </div>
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
