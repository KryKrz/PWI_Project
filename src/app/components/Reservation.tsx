import { useState } from 'react';

export function Reservation() {
  const [formData, setFormData] = useState({
    query: '',
    email: '',
    category: '',
    era: '',
    faction: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormData({ query: '', email: '', category: '', era: '', faction: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    { label: 'Kanał redakcji', value: 'Rada Archiwistów Holopedii' },
    { label: 'Email', value: 'editorial@holopedia.local' },
    { label: 'Dostęp', value: 'Sektor Core Worlds / HoloNet' }
  ];

  return (
    <section id="reservation" className="sw-section-mid">
      <div className="sw-container">
        <div className="sw-header">
          <h2 className="sw-title-light">
            Wyszukiwarka HoloNet
          </h2>
          <div className="sw-divider"></div>
          <p className="sw-subtitle-light">
            Przefiltruj hasła według kategorii, ery i frakcji. Zostaw kontakt, aby otrzymywać aktualizacje archiwum.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Search Form */}
          <div className="sw-panel-large">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="query" className="block mb-2 text-white">
                    Fraza wyszukiwania *
                  </label>
                  <input
                    type="text"
                    id="query"
                    name="query"
                    value={formData.query}
                    onChange={handleChange}
                    required
                    className="sw-field"
                    placeholder="np. Skywalker, Coruscant, Wojny Klonów"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block mb-2 text-white">
                    Email do powiadomień
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="sw-field"
                    placeholder="twoj@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="category" className="block mb-2 text-white flex items-center gap-2">
                    Kategoria *
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="sw-field"
                  >
                    <option value="">Wybierz</option>
                    <option value="characters">Postacie</option>
                    <option value="planets">Planety</option>
                    <option value="factions">Frakcje</option>
                    <option value="technology">Technologia</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="era" className="block mb-2 text-white flex items-center gap-2">
                    Era *
                  </label>
                  <select
                    id="era"
                    name="era"
                    value={formData.era}
                    onChange={handleChange}
                    required
                    className="sw-field"
                  >
                    <option value="">Wybierz</option>
                    <option value="old-republic">Stara Republika</option>
                    <option value="prequel">Wojny Klonów</option>
                    <option value="original">Galaktyczna Wojna Domowa</option>
                    <option value="new-republic">Nowa Republika</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="faction" className="block mb-2 text-white flex items-center gap-2">
                    Frakcja
                  </label>
                  <select
                    id="faction"
                    name="faction"
                    value={formData.faction}
                    onChange={handleChange}
                    className="sw-field"
                  >
                    <option value="">Dowolna</option>
                    <option value="jedi">Zakon Jedi</option>
                    <option value="sith">Sith</option>
                    <option value="empire">Imperium</option>
                    <option value="rebel">Sojusz Rebeliantów</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block mb-2 text-white">
                  Komentarz redakcyjny
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="sw-field resize-none"
                  placeholder="Dodaj uwagi o brakujących źródłach, błędach lub nowych hasłach..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="sw-primary-btn-wide group"
              >
                Uruchom wyszukiwanie
              </button>

              <p className="text-white/75 text-sm text-center">
                * Pola oznaczone gwiazdką są wymagane. Formularz działa demonstracyjnie bez podłączonego API.
              </p>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="sw-panel">
              <h3 className="sw-heading-3">Kontakt</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div>
                      <div className="text-sm text-white/80 mb-1 uppercase tracking-wider">
                        {info.label}
                      </div>
                      <div className="text-lg text-white">{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sw-panel">
              <h3 className="text-xl mb-4 text-white font-serif flex items-center gap-2">
                Popularne ścieżki
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-white/80 pb-3 border-b border-white/10">
                  <span>Postacie według ery</span>
                  <span className="text-cyan-300">Top 1</span>
                </div>
                <div className="flex justify-between text-white/80 pb-3 border-b border-white/10">
                  <span>Planety i sektory</span>
                  <span className="text-cyan-300">Top 2</span>
                </div>
                <div className="flex justify-between text-white/80 pb-3 border-b border-white/10">
                  <span>Linie czasowe bitew</span>
                  <span className="text-cyan-300">Top 3</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span>Mapy hyperprzestrzeni</span>
                  <span className="text-white/40">W przygotowaniu</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-8 rounded-2xl text-slate-950">
              <h4 className="text-xl mb-3 font-serif">Wytyczne redakcyjne</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-100 mt-1">•</span>
                  <span>Każde hasło powinno zawierać źródła</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-100 mt-1">•</span>
                  <span>Oddzielaj canon od legend</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-100 mt-1">•</span>
                  <span>Używaj osi czasu dla kontekstu wydarzeń</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-100 mt-1">•</span>
                  <span>Aktualizuj powiązane artykuły po edycji</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
