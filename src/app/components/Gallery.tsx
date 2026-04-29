export function Gallery() {
  const dishes = [
    {
      title: 'Luke Skywalker',
      category: 'Jedi',
      image: '/luke.jpg'
    },
    {
      title: 'Darth Vader',
      category: 'Sith',
      image: '/vader.jpg'
    },
    {
      title: 'Ahsoka Tano',
      category: 'Była Jedi',
      image: '/ahsoka.jpg'
    },
    {
      title: 'Coruscant',
      category: 'Planeta-miasto',
      image: '/coruscant.jpg'
    },
    {
      title: 'Mandalore',
      category: 'Planeta',
      image: '/mandalore.jpg'
    },
    {
      title: 'Gwiazda Śmierci',
      category: 'Superbroń',
      image: '/deathstar.jpg'
    }
  ];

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
          {dishes.map((dish, index) => (
            <article
              key={index}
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
