import { useEffect, useState } from 'react';

type Service = {
  id: number;
  title: string;
  description: string;
  highlights: string[];
  stats: string;
};

export function Menu() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiBaseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

    fetch(`${apiBaseUrl}/api/services`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Nie udalo sie pobrac danych.');
        }
        return response.json();
      })
      .then((data: Service[]) => {
        setServices(data);
      })
      .catch((fetchError: Error) => {
        setError(fetchError.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section id="menu" className="sw-section-mid">
      <div className="sw-container">
        <div className="sw-header">
          <h2 className="sw-title-light">
            Katalog Wiedzy
          </h2>
          <div className="sw-divider"></div>
          <p className="sw-subtitle-light">
            Najważniejsze obszary archiwum Holopedii. Każda kategoria zawiera profile, osie czasu i powiązane źródła.
          </p>
        </div>

        <div className="sw-grid-3-responsive">
          {loading && Array.from({ length: 3 }).map((_, index) => (
            <article key={index} className="sw-card-panel animate-pulse">
              <div className="h-8 w-2/3 rounded bg-white/10 mb-4"></div>
              <div className="h-4 w-full rounded bg-white/10 mb-2"></div>
              <div className="h-4 w-5/6 rounded bg-white/10 mb-6"></div>
              <div className="space-y-3 mb-6">
                <div className="h-3 w-full rounded bg-white/10"></div>
                <div className="h-3 w-4/5 rounded bg-white/10"></div>
                <div className="h-3 w-3/4 rounded bg-white/10"></div>
              </div>
              <div className="h-5 w-1/3 rounded bg-cyan-300/20"></div>
            </article>
          ))}

          {error && !loading && (
            <article className="sw-card-panel">
              <p className="text-red-300">Blad: {error}</p>
            </article>
          )}

          {!loading && !error && services.map((service) => (
            <article
              key={service.id}
              className="sw-card-panel group"
            >
              <h3 className="text-2xl md:text-3xl mb-3 text-white font-serif group-hover:text-cyan-300 transition-colors">
                {service.title}
              </h3>
              <p className="text-white/60 mb-6 leading-relaxed italic">
                {service.description}
              </p>
              <ul className="space-y-3 mb-6">
                {service.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm text-white/80">
                    <span className="w-1.5 h-1.5 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-cyan-300/20">
                <p className="text-cyan-300 font-semibold">{service.stats}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/60 mb-6">Aktualizowane przez redakcję i opiekunów kanonu</p>
          <button className="sw-primary-btn">
            Otwórz indeks A-Z
          </button>
        </div>
      </div>
    </section>
  );
}
