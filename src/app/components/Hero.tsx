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
        <div className="sw-hero-overlay"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 border border-cyan-300/20 rounded-full"></div>
      <div className="absolute bottom-1/3 right-20 w-32 h-32 border border-cyan-300/15 rounded-full"></div>

      <div className="sw-hero-content">
        <h1 className="sw-hero-title animate-fade-in">
          Star Wars Wiki
        </h1>

        <p className="sw-hero-subtitle animate-fade-in delay-200">
          Holopedia Galaktycznych Danych
        </p>

        <p className="sw-hero-lead animate-fade-in delay-400">
          Przeglądaj planety, postacie, frakcje i wydarzenia od czasów Starej Republiki
          aż po erę Nowego Ładu. Jedno miejsce dla całej galaktycznej wiedzy.
        </p>

        {/* Info cards */}
        <div className="sw-info-grid animate-fade-in delay-600">
          <div className="sw-info-card">
            <p className="sw-info-label">Hasła</p>
            <p className="text-white">12 800+ wpisów</p>
          </div>
          <div className="sw-info-card">
            <p className="sw-info-label">Bazy danych</p>
            <p className="text-white">Planety, postacie, bitwy</p>
          </div>
          <div className="sw-info-card">
            <p className="sw-info-label">Aktualizacja</p>
            <p className="text-white">26.04.2026</p>
          </div>
        </div>

        <div className="sw-hero-actions animate-fade-in delay-600">
          <button
            onClick={() => scrollToSection('reservation')}
            className="sw-hero-primary"
          >
            Przeglądaj hasła
          </button>
          <button
            onClick={() => scrollToSection('menu')}
            className="sw-hero-secondary"
          >
            Poznaj ery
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
