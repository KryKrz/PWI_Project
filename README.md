# PWI_Project

Projekt prezentuje strone frontendowa React + Vite rozszerzona o backend Node.js (Express) i baze SQLite.

Frontend pobiera dane przez HTTP z endpointow API i wyswietla je dynamicznie w sekcjach Hero, Katalog Wiedzy, O Projekcie i Galeria.

## Zastosowane technologie

- Frontend: React, Vite, TypeScript
- Backend: Node.js, Express
- Baza danych: SQLite (`backend/data.db`)
- Komunikacja: `fetch()` (frontend -> backend), JSON

## Funkcjonalnosci (czesc II)

- dzialajacy backend HTTP,
- integracja backendu z baza SQLite,
- endpointy API `GET /api/services`, `GET /api/hero`, `GET /api/about`, `GET /api/gallery`,
- dynamiczne pobieranie danych przez frontend,
- dynamiczne wyswietlanie danych na stronie (`Hero`, `Menu`, `About`, `Gallery`).

## Struktura projektu

- `backend/server.js` - serwer Express, inicjalizacja i seed bazy SQLite, endpointy API
- `backend/data.db` - plik bazy SQLite (tworzony automatycznie przy starcie backendu)
- `src/app/components/Hero.tsx` - pobieranie danych naglowkowych strony z API
- `src/app/components/Menu.tsx` - pobieranie danych z API i render kart
- `src/app/components/About.tsx` - pobieranie tresci sekcji informacyjnej z API
- `src/app/components/Gallery.tsx` - pobieranie elementow galerii z API
- `src/app/App.tsx` - uklad strony
- `src/styles/` - style globalne i sekcyjne

## Endpoint API

- `GET /api/services` - zwraca liste kategorii z bazy danych w formacie JSON
- `GET /api/hero` - zwraca dynamiczna tresc sekcji Hero
- `GET /api/about` - zwraca dynamiczna tresc sekcji About
- `GET /api/gallery` - zwraca elementy galerii
- `GET /api/health` - prosty endpoint statusu backendu

Przykladowa odpowiedz `GET /api/services`:

```json
[
	{
		"id": 1,
		"title": "Ery i Chronologia",
		"description": "Kluczowe epoki od Starej Republiki do Ruchu Oporu.",
		"highlights": ["..."],
		"stats": "3240 hasel"
	}
]
```

## Baza danych

Tabele wykorzystywane przez aplikacje:

- `services`:
	- `id` (INTEGER, PK)
	- `title` (TEXT)
	- `description` (TEXT)
	- `highlights` (TEXT, JSON string)
	- `stats` (TEXT)

- `hero_content`:
	- `id` (INTEGER, PK, stale 1)
	- `eyebrow` (TEXT)
	- `title` (TEXT)
	- `subtitle` (TEXT)
	- `lead` (TEXT)
	- `records_label`, `records_value` (TEXT)
	- `sections_label`, `sections_value` (TEXT)
	- `status_label`, `status_value` (TEXT)

- `about_content`:
	- `id` (INTEGER, PK, stale 1)
	- `title`, `highlighted_title`, `heading` (TEXT)
	- `paragraph_one`, `paragraph_two`, `quote` (TEXT)
	- `achievements` (TEXT, JSON string)

- `gallery_items`:
	- `id` (INTEGER, PK)
	- `title` (TEXT)
	- `category` (TEXT)
	- `image` (TEXT)

Po pierwszym uruchomieniu backend automatycznie tworzy tabele i dodaje rekordy startowe.

## Instrukcja uruchomienia

Wymagania:

- Node.js 18+ (zalecane LTS)

Instalacja zaleznosci:

```bash
npm install
```

Uruchom backend (terminal 1):

```bash
npm run backend
```

Backend startuje na: `http://localhost:3001`

Uruchom frontend z HMR (terminal 2):

```bash
npm run dev:hot
```

Frontend startuje na: `http://localhost:5173`

Opcjonalnie podglad buildu produkcyjnego:

```bash
npm run build
npm run dev
```

## Komunikacja frontend-backend

Komponenty wykonuja zapytania:

- `fetch(${VITE_API_URL || 'http://localhost:3001'}/api/services)`
- `fetch(${VITE_API_URL || 'http://localhost:3001'}/api/hero)`
- `fetch(${VITE_API_URL || 'http://localhost:3001'}/api/about)`
- `fetch(${VITE_API_URL || 'http://localhost:3001'}/api/gallery)`

Mozesz ustawic zmienna srodowiskowa `VITE_API_URL`, jezeli backend dziala pod innym adresem.

## Materialy do oddania

- pliki zrodlowe frontendu,
- pliki backendu (`backend/server.js`),
- baza danych (`backend/data.db`, tworzona automatycznie) lub kod inicjalizujacy baze,
- README z instrukcja uruchamiania i opisem technologii.