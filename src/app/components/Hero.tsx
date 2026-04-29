export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="sw-hero">
      {/* Background image overlay */}
      <div className="sw-hero-bg">
        <div className="sw-hero-image bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950"></div>
        <div className="sw-hero-stars" aria-hidden="true"></div>
        <div className="sw-hero-glitter" aria-hidden="true"></div>
        <div className="sw-hero-hyperlane" aria-hidden="true"></div>
        <div className="sw-hero-overlay"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 border border-cyan-300/20 rounded-full"></div>
      <div className="absolute bottom-1/3 right-20 w-32 h-32 border border-cyan-300/15 rounded-full"></div>

      <div className="sw-hero-content">
        <p className="sw-hero-eyebrow animate-fade-in">
          KANON // ARCHIWUM HOLONETU // SEKTOR CORE WORLDS
        </p>

        <h1 className="sw-hero-title animate-fade-in sw-hero-title--glow">
          Holopedia Star Wars
        </h1>

        <p className="sw-hero-subtitle animate-fade-in delay-200">
          Galaktyczne archiwum kanonu
        </p>

        <p className="sw-hero-lead animate-fade-in delay-400">
          Otwórz indeks planet, postaci, frakcji i wydarzeń od Starej Republiki po erę
          Nowego Ładu. Jedno miejsce, w którym galaktyczna historia układa się w czytelną chronologię.
        </p>

        {/* Info cards */}
        <div className="sw-info-grid animate-fade-in delay-600">
          <div className="sw-info-card">
            <p className="sw-info-label">Rekordy</p>
            <p className="text-white">12 800+ wpisów</p>
          </div>
          <div className="sw-info-card">
            <p className="sw-info-label">Sekcje archiwum</p>
            <p className="text-white">Planety, postacie, bitwy</p>
          </div>
          <div className="sw-info-card">
            <p className="sw-info-label">Stan archiwum</p>
            <p className="text-white">Zsynchronizowane na 26.04.2026</p>
          </div>
        </div>

        <div className="sw-hero-actions animate-fade-in delay-600">
          <button
            onClick={() => scrollToSection('reservation')}
            className="sw-hero-primary"
          >
            Otwórz indeks
          </button>
          <button
            onClick={() => scrollToSection('menu')}
            className="sw-hero-secondary"
          >
            Przejdź do chronologii
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="sw-scroll-indicator">
        <div className="sw-scroll-shell">
          <div className="sw-scroll-dot"></div>
        </div>
      </div>
    </section>
  );
}
