import { useEffect, useState } from 'react';

type GalleryItem = {
  id: number;
  title: string;
  category: string;
  image: string;
};

export function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiBaseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

    fetch(`${apiBaseUrl}/api/gallery`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Nie udalo sie pobrac galerii.');
        }

        return response.json();
      })
      .then((data: GalleryItem[]) => {
        setItems(data);
      })
      .catch((fetchError: Error) => {
        setError(fetchError.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section id="gallery" className="sw-section-dark">
      <div className="sw-container">
        <div className="sw-header">
          <h2 className="sw-title-light">
            Archiwum Haseł
          </h2>
          <div className="sw-divider"></div>
          <p className="sw-subtitle-light">
            Przykładowe wpisy o postaciach, planetach i kluczowych artefaktach galaktyki.
          </p>
        </div>

        <div className="sw-gallery-grid">
          {loading && Array.from({ length: 6 }).map((_, index) => (
            <article key={index} className="sw-card-image animate-pulse">
              <div className="aspect-square bg-white/10"></div>
            </article>
          ))}

          {error && !loading && (
            <article className="sw-card-image">
              <div className="p-6 text-red-300">Backend offline: {error}</div>
            </article>
          )}

          {!loading && !error && items.map((dish) => (
            <article
              key={dish.id}
              className="sw-card-image group"
            >
              <div className="aspect-square overflow-hidden bg-neutral-900">
                <img
                  src={dish.image}
                  alt={`${dish.title} - ${dish.category}`}
                  width={900}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <p className="text-cyan-300 text-sm uppercase tracking-wider mb-2">
                    {dish.category}
                  </p>
                  <h3 className="text-white text-xl md:text-2xl font-serif">
                    {dish.title}
                  </h3>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-cyan-500 text-slate-950 px-3 py-1 rounded-full text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">
                Otwórz hasło
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/80 mb-6">Materiały ilustracyjne reprezentują klimat kosmicznego archiwum</p>
          <button className="sw-button-outline">
            Przeglądaj wszystkie wpisy
          </button>
        </div>
      </div>
    </section>
  );
}
