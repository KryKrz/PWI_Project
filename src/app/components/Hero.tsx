import { useEffect, useState } from 'react';

type HeroContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  lead: string;
  recordsLabel: string;
  recordsValue: string;
  sectionsLabel: string;
  sectionsValue: string;
  statusLabel: string;
  statusValue: string;
};

const initialHeroContent: HeroContent = {
  eyebrow: 'KANON // ARCHIWUM HOLONETU // SEKTOR CORE WORLDS',
  title: 'Holopedia Star Wars',
  subtitle: 'Galaktyczne archiwum kanonu',
  lead: 'Otworz indeks planet, postaci, frakcji i wydarzen od Starej Republiki po ere Nowego Ladu. Jedno miejsce, w ktorym galaktyczna historia uklada sie w czytelna chronologie.',
  recordsLabel: 'Rekordy',
  recordsValue: '12 800+ wpisow',
  sectionsLabel: 'Sekcje archiwum',
  sectionsValue: 'Planety, postacie, bitwy',
  statusLabel: 'Stan archiwum',
  statusValue: 'Zsynchronizowane na 26.04.2026'
};

export function Hero() {
  const [content, setContent] = useState<HeroContent | null>(initialHeroContent);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiBaseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

    fetch(`${apiBaseUrl}/api/hero`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Nie udalo sie pobrac sekcji hero.');
        }

        return response.json();
      })
      .then((data: HeroContent) => {
        setContent(data);
      })
      .catch((fetchError: Error) => {
        setError(fetchError.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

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
          {content?.eyebrow}
        </p>

        <h1 className="sw-hero-title animate-fade-in sw-hero-title--glow">
          {content?.title}
        </h1>

        <p className="sw-hero-subtitle animate-fade-in delay-200">
          {content?.subtitle}
        </p>

        <p className="sw-hero-lead animate-fade-in delay-400">
          {content?.lead}
        </p>

        {error && !loading && (
          <p className="text-red-300 mt-4">
            Backend offline: {error}
          </p>
        )}

        {/* Info cards */}
        <div className="sw-info-grid animate-fade-in delay-600">
          <div className="sw-info-card">
            <p className="sw-info-label">{content?.recordsLabel}</p>
            <p className="text-white">{content?.recordsValue}</p>
          </div>
          <div className="sw-info-card">
            <p className="sw-info-label">{content?.sectionsLabel}</p>
            <p className="text-white">{content?.sectionsValue}</p>
          </div>
          <div className="sw-info-card">
            <p className="sw-info-label">{content?.statusLabel}</p>
            <p className="text-white">{content?.statusValue}</p>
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
