export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: 'Facebook', href: '#' },
    { label: 'Twitter', href: '#' },
    { label: 'Instagram', href: '#' }
  ];

  const footerLinks = {
    restaurant: [
      { label: 'Uniwersum', href: '#about' },
      { label: 'Ery', href: '#menu' },
      { label: 'Archiwum', href: '#gallery' },
      { label: 'HoloNet', href: '#reservation' }
    ],
    info: [
      { label: 'Canon vs Legends', href: '#' },
      { label: 'Linia czasu', href: '#' },
      { label: 'Mapa galaktyki', href: '#' },
      { label: 'Archiwa frakcji', href: '#' }
    ],
    legal: [
      { label: 'Polityka prywatności', href: '#' },
      { label: 'Warunki korzystania', href: '#' },
      { label: 'Cookies', href: '#' },
      { label: 'Licencje treści', href: '#' }
    ]
  };

  return (
    <footer className="sw-footer">
      <div className="sw-container">
        <div className="sw-footer-grid">
          {/* Restaurant Info */}
          <div>
            <h3 className="sw-footer-title">Holopedia</h3>
            <p className="text-white/85 mb-6 leading-relaxed">
              Niezależna baza wiedzy o uniwersum Star Wars. Odkrywaj postacie, planety, wydarzenia i technologie w jednym miejscu.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="sw-social-btn"
                >
                  {social.label.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>

          {/* Restaurant Links */}
          <div>
            <h4 className="sw-footer-heading">Holopedia</h4>
            <ul className="space-y-3">
              {footerLinks.restaurant.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="sw-footer-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Links */}
          <div>
            <h4 className="sw-footer-heading">Informacje</h4>
            <ul className="space-y-3">
              {footerLinks.info.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="sw-footer-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="sw-footer-heading">Kontakt</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/85">
                <span>Sektor Core Worlds<br />Stacja Danych Aurek-9</span>
              </li>
              <li className="sw-contact-item">
                <a href="tel:+48000000000" className="sw-footer-link">
                  +48 000 000 000
                </a>
              </li>
              <li className="sw-contact-item">
                <a href="mailto:contact@holopedia.local" className="sw-footer-link">
                  contact@holopedia.local
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/80 text-sm">
            <p>&copy; {currentYear} Holopedia. Wszelkie prawa zastrzeżone.</p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="sw-footer-link"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <p className="mt-4 text-center text-white/70 text-xs">
            Fanowski projekt edukacyjny | Star Wars jest znakiem towarowym Lucasfilm Ltd.
          </p>
        </div>
      </div>
    </footer>
  );
}
