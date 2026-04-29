export function Menu() {
  const menuCategories = [
    {
      title: 'Ery i Chronologia',
      description: 'Kluczowe epoki i wydarzenia od Starej Republiki po Najwyższy Porządek',
      dishes: [
        'Stara Republika i Wojny Mandaloriańskie',
        'Wojny Klonów i upadek Jedi',
        'Galaktyczna Wojna Domowa',
        'Era Ruchu Oporu i Najwyższego Porządku'
      ],
      price: '3 240 haseł'
    },
    {
      title: 'Postacie i Frakcje',
      description: 'Bohaterowie, Sithowie, Jedi, łowcy nagród i polityczne sojusze',
      dishes: [
        'Luke Skywalker, Leia Organa, Han Solo',
        'Darth Vader, Palpatine, Kylo Ren',
        'Jedi Order, Sith Eternal, Mandalorianie',
        'Rebelia, Imperium i Nowa Republika'
      ],
      price: '5 970 haseł'
    },
    {
      title: 'Technologia i Planety',
      description: 'Floty, droidy, uzbrojenie i światy zamieszkujące galaktykę',
      dishes: [
        'Gwiazda Śmierci, niszczyciele i myśliwce',
        'R2-D2, C-3PO, BB-8 i jednostki bojowe',
        'Tatooine, Coruscant, Naboo, Hoth',
        'Szlaki nadprzestrzenne i sektory galaktyki'
      ],
      price: '3 610 haseł'
    }
  ];

  return (
    <section id="menu" className="sw-section-mid">
      <div className="sw-container">
        <div className="sw-header">
          <h2 className="sw-title-light">
            Katalog Wiedzy
          </h2>
          <div className="sw-divider"></div>
          <p className="sw-subtitle-light">
            Najważniejsze obszary archiwum Holopedii. Każda kategoria zawiera profile, osi czasu i powiązane źródła.
          </p>
        </div>

        {/* Three column layout */}
        <div className="sw-grid-3-responsive">
          {menuCategories.map((category, index) => (
            <article
              key={index}
              className="sw-card-panel group"
            >
              <h3 className="text-2xl md:text-3xl mb-3 text-white font-serif group-hover:text-cyan-300 transition-colors">
                {category.title}
              </h3>
              <p className="text-white/60 mb-6 leading-relaxed italic">
                {category.description}
              </p>
              <ul className="space-y-3 mb-6">
                {category.dishes.map((dish, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-white/80">
                    <span className="w-1.5 h-1.5 bg-cyan-300 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{dish}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-cyan-300/20">
                <p className="text-cyan-300 font-semibold">{category.price}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/60 mb-6">Aktualizowane przez redaktorów społeczności i moderatorów archiwum</p>
          <button className="sw-primary-btn">
            Otwórz indeks A-Z
          </button>
        </div>
      </div>
    </section>
  );
}
