export function About() {
  const achievements = [
    { number: '12k+', label: 'Zweryfikowanych artykułów' },
    { number: '190+', label: 'Opisanych planet' },
    { number: '800+', label: 'Pojazdów i okrętów' }
  ];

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
              Poznaj <span className="text-cyan-700">Uniwersum</span>
            </h2>
            <div className="sw-divider-left"></div>

            <h3 className="text-2xl md:text-3xl mb-6 font-serif text-slate-800">
              Galaktyka Gwiezdnych Wojen
            </h3>

            <p className="sw-subtitle-dark mb-6">
              Star Wars to rozległe uniwersum science fiction obejmujące filmy, seriale, powieści, komiksy i gry. Jego osią stanowi konflikt pomiędzy Jasną i Ciemną Stroną Mocy oraz polityczna walka o losy galaktyki.
            </p>

            <p className="sw-subtitle-dark mb-8">
              Holopedia porządkuje wiedzę o wydarzeniach, postaciach i technologiach, umożliwiając szybkie odkrywanie powiązań między epokami i frakcjami. To encyklopedyczny punkt startowy dla nowych fanów i zaawansowanych lore-masterów.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="text-center">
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
              "Niech Moc będzie z tobą" to nie tylko cytat, ale kulturowy symbol jednej z najbardziej wpływowych sag w historii kina.
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
