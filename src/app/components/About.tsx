import { useEffect, useState } from 'react';

type Achievement = {
  number: string;
  label: string;
};

type AboutContent = {
  title: string;
  highlightedTitle: string;
  heading: string;
  paragraphOne: string;
  paragraphTwo: string;
  quote: string;
  achievements: Achievement[];
};

export function About() {
  const [content, setContent] = useState<AboutContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiBaseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

    fetch(`${apiBaseUrl}/api/about`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Nie udalo sie pobrac sekcji about.');
        }

        return response.json();
      })
      .then((data: AboutContent) => {
        setContent(data);
      })
      .catch((fetchError: Error) => {
        setError(fetchError.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section id="about" className="sw-section-light">
      <div className="sw-container">
        <div className="sw-grid-2">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-[4/5] bg-gradient-to-br from-cyan-100 via-slate-100 to-blue-100 rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/scarif.jpg"
                  alt="Widok planety z orbity, symbolizujący rozległość uniwersum Star Wars"
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-cyan-600 text-slate-950 p-8 rounded-2xl shadow-xl">
                <p className="text-4xl font-serif mb-1">1977+</p>
                <p className="text-sm uppercase tracking-wider font-semibold">Lata historii sagi</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="sw-title-dark">
              {content?.title ?? 'Poznaj'} <span className="text-cyan-700">{content?.highlightedTitle ?? 'Uniwersum'}</span>
            </h2>
            <div className="sw-divider-left"></div>

            <h3 className="text-2xl md:text-3xl mb-6 font-serif text-slate-800">
              {content?.heading ?? 'Galaktyka Gwiezdnych Wojen'}
            </h3>

            <p className="sw-subtitle-dark mb-6">
              {content?.paragraphOne ?? 'Ladowanie tresci z backendu...'}
            </p>

            <p className="sw-subtitle-dark mb-8">
              {content?.paragraphTwo ?? 'Ladowanie tresci z backendu...'}
            </p>

            {error && !loading && (
              <p className="text-red-500 mb-6">Backend offline: {error}</p>
            )}

            <div className="grid grid-cols-3 gap-6 mb-8">
              {(content?.achievements ?? [
                { number: '---', label: 'Ladowanie' },
                { number: '---', label: 'Ladowanie' },
                { number: '---', label: 'Ladowanie' }
              ]).map((achievement, index) => (
                <div key={index} className={`text-center ${loading ? 'animate-pulse' : ''}`}>
                  <div className="text-3xl md:text-4xl mb-1 font-serif text-slate-800">
                    {achievement.number}
                  </div>
                  <div className="text-xs text-slate-600 uppercase tracking-wide">
                    {achievement.label}
                  </div>
                </div>
              ))}
            </div>

            <blockquote className="border-l-4 border-cyan-500 pl-6 italic text-slate-700">
              "{content?.quote ?? 'Ladowanie cytatu z API...'}"
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
