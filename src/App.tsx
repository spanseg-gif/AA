import { useState } from 'react';
import {
  BookOpen, Fish, Leaf, Search, Shell, Shrimp, Waves,
  Plus, ChevronRight, Droplets, Menu, X, Sparkles,
} from 'lucide-react';

type Section = 'Home' | 'Fish' | 'Crustaceans' | 'Snails' | 'Plants' | 'My Aquarium';

const sections: { name: Section; icon: typeof Fish; description: string }[] = [
  { name: 'Fish', icon: Fish, description: 'Explore freshwater and marine fish profiles.' },
  { name: 'Crustaceans', icon: Shrimp, description: 'Discover shrimp and other aquatic crustaceans.' },
  { name: 'Snails', icon: Shell, description: 'Identify snails and learn their care needs.' },
  { name: 'Plants', icon: Leaf, description: 'Find aquatic plants for your aquarium.' },
  { name: 'My Aquarium', icon: Waves, description: 'Keep your tanks and livestock organised.' },
];

function App() {
  const [active, setActive] = useState<Section>('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');

  const navigate = (section: Section) => {
    setActive(section);
    setMenuOpen(false);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <button className="brand" onClick={() => navigate('Home')} aria-label="Aquarium Adventures home">
          <span className="brand-mark"><Waves size={23} /></span>
          <span><strong>Aquarium</strong><small>ADVENTURES</small></span>
        </button>
        <span className="topbar-note">Your aquarium companion</span>
      </header>

      <div className="layout">
        <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
          <div className="nav-label">EXPLORE</div>
          <button className={`nav-item ${active === 'Home' ? 'selected' : ''}`} onClick={() => navigate('Home')}>
            <Waves size={18} /> <span>Home</span>
          </button>
          {sections.map(({ name, icon: Icon }) => (
            <button key={name} className={`nav-item ${active === name ? 'selected' : ''}`} onClick={() => navigate(name)}>
              <Icon size={18} /> <span>{name}</span>
            </button>
          ))}
          <div className="sidebar-foot"><span className="status-dot" /> Early development preview</div>
        </aside>

        <main className="main-content">
          {active === 'Home' ? (
            <>
              <section className="welcome">
                <div className="welcome-copy">
                  <span className="eyebrow"><Sparkles size={14} /> A HEALTHIER AQUARIUM STARTS HERE</span>
                  <h1>Make every tank<br /><em>a thriving world.</em></h1>
                  <p>Explore aquatic life, learn what it needs, and make more confident choices for your aquarium.</p>
                  <button className="primary-button" onClick={() => navigate('Fish')}>Explore the catalogue <ChevronRight size={17} /></button>
                </div>
                <div className="welcome-art" aria-hidden="true">
                  <div className="sun-glow" /><div className="plant plant-one" /><div className="plant plant-two" />
                  <div className="fish-shape fish-one" /><div className="fish-shape fish-two" />
                  <div className="sand" /><span className="bubble bubble-one" /><span className="bubble bubble-two" />
                </div>
              </section>

              <section className="section-block">
                <div className="section-heading"><div><span className="eyebrow">DISCOVER</span><h2>Explore the aquarium</h2></div><span className="subtle">Choose a category to get started</span></div>
                <div className="category-grid">
                  {sections.slice(0, 4).map(({ name, icon: Icon, description }, index) => (
                    <button className="category-card" key={name} onClick={() => navigate(name)}>
                      <span className={`category-icon tone-${index}`}><Icon size={22} /></span>
                      <strong>{name}</strong><span>{description}</span><ChevronRight className="card-arrow" size={17} />
                    </button>
                  ))}
                </div>
              </section>

              <section className="aquarium-promo">
                <div className="promo-icon"><Droplets size={23} /></div>
                <div><span className="eyebrow">YOUR AQUARIUM</span><h3>Bring your tank details together</h3><p>My Aquarium will help you keep track of your setup and the species living in it.</p></div>
                <button className="secondary-button" onClick={() => navigate('My Aquarium')}>Open My Aquarium <ChevronRight size={16} /></button>
              </section>
            </>
          ) : (
            <section className="section-page">
              <span className="eyebrow">AQUARIUM ADVENTURES / {active.toUpperCase()}</span>
              <h1>{active}</h1>
              <p className="page-intro">{sections.find(s => s.name === active)?.description}</p>
              {active === 'My Aquarium' ? (
                <div className="empty-state"><span className="empty-icon"><Waves size={27} /></span><h2>Your aquarium space</h2><p>Tank creation and livestock tracking are planned next. This preview does not yet save aquarium data.</p><button className="primary-button" disabled><Plus size={17} /> Add an aquarium <span className="coming">Coming next</span></button></div>
              ) : (
                <>
                  <label className="search-box"><Search size={19} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder={`Search ${active.toLowerCase()} by common or scientific name…`} /></label>
                  <div className="empty-state"><span className="empty-icon"><BookOpen size={27} /></span><h2>{search ? 'Search is not connected yet' : `The ${active.toLowerCase()} catalogue is being prepared`}</h2><p>Species records, trusted care information and source references will appear here after the catalogue and data layer are built. No species have been invented or loaded as placeholders.</p></div>
                </>
              )}
            </section>
          )}
          <footer>© Aquarium Adventures <span>•</span> Development preview — information and tools are not yet live.</footer>
        </main>
      </div>
      {menuOpen && <button className="scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
    </div>
  );
}

export default App;
