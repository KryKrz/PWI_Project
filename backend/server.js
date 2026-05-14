import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const dbPath = path.join(__dirname, 'data.db');

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database connection error:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

const seedServices = [
  {
    title: 'Ery i Chronologia',
    description: 'Kluczowe epoki od Starej Republiki do Ruchu Oporu.',
    highlights: [
      'Stara Republika i Wojny Mandalorianskie',
      'Wojny Klonow i upadek Jedi',
      'Galaktyczna Wojna Domowa',
      'Era Ruchu Oporu i Najwyzszego Porzadku'
    ],
    stats: '3240 hasel'
  },
  {
    title: 'Postacie i Frakcje',
    description: 'Bohaterowie, Sithowie, Jedi i uklady polityczne.',
    highlights: [
      'Luke Skywalker, Leia Organa, Han Solo',
      'Darth Vader, Palpatine, Kylo Ren',
      'Jedi Order, Sith Eternal, Mandalorianie',
      'Rebelia, Imperium i Nowa Republika'
    ],
    stats: '5970 hasel'
  },
  {
    title: 'Technologia i Planety',
    description: 'Floty, droidy, uzbrojenie i swiaty galaktyki.',
    highlights: [
      'Gwiazda Smierci, niszczyciele i mysliwce',
      'R2-D2, C-3PO, BB-8 i jednostki bojowe',
      'Tatooine, Coruscant, Naboo, Hoth',
      'Szlaki nadprzestrzenne i sektory galaktyki'
    ],
    stats: '3610 hasel'
  },
  {
    title: 'Bitwy i Kampanie',
    description: 'Najwazniejsze konflikty i punkty zwrotne historii.',
    highlights: [
      'Bitwa o Yavin',
      'Bitwa o Hoth',
      'Bitwa o Endor',
      'Bitwa o Exegol'
    ],
    stats: '1480 hasel'
  },
  {
    title: 'Zakon Jedi',
    description: 'Mistrzowie, padawani i nauki Mocy.',
    highlights: [
      'Rada Jedi i jej rola',
      'Swiatynie Jedi',
      'Kodeks Jedi',
      'Slynne pojedynki Jedi'
    ],
    stats: '2140 hasel'
  },
  {
    title: 'Dziedzictwo Sithow',
    description: 'Ciemna strona, rytualy i linie mistrz-uczen.',
    highlights: [
      'Regula dwoch',
      'Sith Holocrons',
      'Imperium Sithow',
      'Sith Eternal'
    ],
    stats: '1870 hasel'
  },
  {
    title: 'Floty i Okrety',
    description: 'Najbardziej rozpoznawalne jednostki kosmiczne.',
    highlights: [
      'Star Destroyer',
      'X-Wing i TIE Fighter',
      'Millennium Falcon',
      'Mon Calamari Cruiser'
    ],
    stats: '1290 hasel'
  },
  {
    title: 'Droidy i AI',
    description: 'Protokol, astromech, bojowe i specjalistyczne droidy.',
    highlights: [
      'Droidy protokolarne',
      'Droidy astromechaniczne',
      'Droidy bojowe Separatystow',
      'Droidy medyczne i techniczne'
    ],
    stats: '1110 hasel'
  },
  {
    title: 'Planety Zewnetrznych Rubiezy',
    description: 'Swiaty pogranicza i szlaki handlowe.',
    highlights: [
      'Tatooine',
      'Mandalore',
      'Lothal',
      'Jedha'
    ],
    stats: '930 hasel'
  },
  {
    title: 'Artefakty i Holocrony',
    description: 'Przedmioty o znaczeniu historycznym i symbolicznym.',
    highlights: [
      'Miecze swietlne',
      'Holocrony Jedi i Sith',
      'Mapy gwiezdne',
      'Relikwie starej republiki'
    ],
    stats: '760 hasel'
  }
];

const seedGalleryItems = [
  { title: 'Luke Skywalker', category: 'Jedi', image: '/luke.jpg' },
  { title: 'Darth Vader', category: 'Sith', image: '/vader.jpg' },
  { title: 'Ahsoka Tano', category: 'Byla Jedi', image: '/ahsoka.jpg' },
  { title: 'Coruscant', category: 'Planeta-miasto', image: '/coruscant.jpg' },
  { title: 'Mandalore', category: 'Planeta', image: '/mandalore.jpg' },
  { title: 'Gwiazda Smierci', category: 'Superbron', image: '/deathstar.jpg' }
];

const seedHeroContent = {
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

const seedAboutContent = {
  title: 'Poznaj',
  highlightedTitle: 'Uniwersum',
  heading: 'Galaktyka Gwiezdnych Wojen',
  paragraphOne: 'Star Wars to rozlegle uniwersum science fiction obejmujace filmy, seriale, powiesci, komiksy i gry. Jego os stanowi konflikt pomiedzy Jasna i Ciemna Strona Mocy oraz polityczna walka o losy galaktyki.',
  paragraphTwo: 'Holopedia porzadkuje wiedze o wydarzeniach, postaciach i technologiach, umozliwiajac szybkie odkrywanie powiazan miedzy epokami i frakcjami. To encyklopedyczny punkt startowy dla nowych fanow i badaczy kanonu.',
  quote: 'Niech Moc bedzie z toba to nie tylko cytat, ale kulturowy symbol jednej z najbardziej wplywowych sag w historii kina.',
  achievements: [
    { number: '12k+', label: 'Zweryfikowanych artykulow' },
    { number: '190+', label: 'Opisanych planet' },
    { number: '800+', label: 'Pojazdow i okretow' }
  ]
};

function initializeDatabase() {
  db.serialize(() => {
    db.run(
      `CREATE TABLE IF NOT EXISTS services (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        highlights TEXT NOT NULL,
        stats TEXT NOT NULL
      )`
    );

    db.run(
      `CREATE TABLE IF NOT EXISTS gallery_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        image TEXT NOT NULL
      )`
    );

    db.run(
      `CREATE TABLE IF NOT EXISTS hero_content (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        eyebrow TEXT NOT NULL,
        title TEXT NOT NULL,
        subtitle TEXT NOT NULL,
        lead TEXT NOT NULL,
        records_label TEXT NOT NULL,
        records_value TEXT NOT NULL,
        sections_label TEXT NOT NULL,
        sections_value TEXT NOT NULL,
        status_label TEXT NOT NULL,
        status_value TEXT NOT NULL
      )`
    );

    db.run(
      `CREATE TABLE IF NOT EXISTS about_content (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        title TEXT NOT NULL,
        highlighted_title TEXT NOT NULL,
        heading TEXT NOT NULL,
        paragraph_one TEXT NOT NULL,
        paragraph_two TEXT NOT NULL,
        quote TEXT NOT NULL,
        achievements TEXT NOT NULL
      )`
    );

    db.get('SELECT COUNT(*) as count FROM services', (countErr, row) => {
      if (countErr) {
        console.error('Error checking services table:', countErr.message);
        return;
      }

      if (row.count > 0) {
        return;
      }

      const stmt = db.prepare(
        'INSERT INTO services (title, description, highlights, stats) VALUES (?, ?, ?, ?)'
      );

      seedServices.forEach((service) => {
        stmt.run(
          service.title,
          service.description,
          JSON.stringify(service.highlights),
          service.stats
        );
      });

      stmt.finalize((finalizeErr) => {
        if (finalizeErr) {
          console.error('Error seeding services:', finalizeErr.message);
          return;
        }

        console.log(`Seeded ${seedServices.length} service records.`);
      });
    });

    db.get('SELECT COUNT(*) as count FROM gallery_items', (countErr, row) => {
      if (countErr) {
        console.error('Error checking gallery_items table:', countErr.message);
        return;
      }

      if (row.count > 0) {
        return;
      }

      const stmt = db.prepare(
        'INSERT INTO gallery_items (title, category, image) VALUES (?, ?, ?)'
      );

      seedGalleryItems.forEach((item) => {
        stmt.run(item.title, item.category, item.image);
      });

      stmt.finalize((finalizeErr) => {
        if (finalizeErr) {
          console.error('Error seeding gallery_items:', finalizeErr.message);
          return;
        }

        console.log(`Seeded ${seedGalleryItems.length} gallery records.`);
      });
    });

    db.get('SELECT COUNT(*) as count FROM hero_content', (countErr, row) => {
      if (countErr) {
        console.error('Error checking hero_content table:', countErr.message);
        return;
      }

      if (row.count > 0) {
        return;
      }

      db.run(
        `INSERT INTO hero_content (
          id,
          eyebrow,
          title,
          subtitle,
          lead,
          records_label,
          records_value,
          sections_label,
          sections_value,
          status_label,
          status_value
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          1,
          seedHeroContent.eyebrow,
          seedHeroContent.title,
          seedHeroContent.subtitle,
          seedHeroContent.lead,
          seedHeroContent.recordsLabel,
          seedHeroContent.recordsValue,
          seedHeroContent.sectionsLabel,
          seedHeroContent.sectionsValue,
          seedHeroContent.statusLabel,
          seedHeroContent.statusValue
        ],
        (insertErr) => {
          if (insertErr) {
            console.error('Error seeding hero_content:', insertErr.message);
            return;
          }

          console.log('Seeded hero content.');
        }
      );
    });

    db.get('SELECT COUNT(*) as count FROM about_content', (countErr, row) => {
      if (countErr) {
        console.error('Error checking about_content table:', countErr.message);
        return;
      }

      if (row.count > 0) {
        return;
      }

      db.run(
        `INSERT INTO about_content (
          id,
          title,
          highlighted_title,
          heading,
          paragraph_one,
          paragraph_two,
          quote,
          achievements
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          1,
          seedAboutContent.title,
          seedAboutContent.highlightedTitle,
          seedAboutContent.heading,
          seedAboutContent.paragraphOne,
          seedAboutContent.paragraphTwo,
          seedAboutContent.quote,
          JSON.stringify(seedAboutContent.achievements)
        ],
        (insertErr) => {
          if (insertErr) {
            console.error('Error seeding about_content:', insertErr.message);
            return;
          }

          console.log('Seeded about content.');
        }
      );
    });
  });
}

initializeDatabase();

app.get('/api/services', (req, res) => {
  db.all('SELECT id, title, description, highlights, stats FROM services ORDER BY id ASC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database query failed' });
    }

    const services = rows.map((row) => ({
      ...row,
      highlights: JSON.parse(row.highlights)
    }));

    return res.json(services);
  });
});

app.get('/api/gallery', (req, res) => {
  db.all('SELECT id, title, category, image FROM gallery_items ORDER BY id ASC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database query failed' });
    }

    return res.json(rows);
  });
});

app.get('/api/hero', (req, res) => {
  db.get(
    `SELECT
      eyebrow,
      title,
      subtitle,
      lead,
      records_label as recordsLabel,
      records_value as recordsValue,
      sections_label as sectionsLabel,
      sections_value as sectionsValue,
      status_label as statusLabel,
      status_value as statusValue
    FROM hero_content
    WHERE id = 1`,
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Database query failed' });
      }

      if (!row) {
        return res.status(404).json({ error: 'Hero content not found' });
      }

      return res.json(row);
    }
  );
});

app.get('/api/about', (req, res) => {
  db.get(
    `SELECT
      title,
      highlighted_title as highlightedTitle,
      heading,
      paragraph_one as paragraphOne,
      paragraph_two as paragraphTwo,
      quote,
      achievements
    FROM about_content
    WHERE id = 1`,
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Database query failed' });
      }

      if (!row) {
        return res.status(404).json({ error: 'About content not found' });
      }

      return res.json({
        ...row,
        achievements: JSON.parse(row.achievements)
      });
    }
  );
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    }
    process.exit(0);
  });
});
