# PWI_Project

Responsywna, one-page strona informacyjna o uniwersum Star Wars zbudowana w React + Vite. Projekt pokazuje strukturę gotową do rozbudowy o backend, np. API, formularz kontaktowy lub dynamiczne dane.

## Uruchomienie

```bash
npm install
npm run build
npm run dev
```

W trybie `dev` uruchamiany jest podgląd produkcyjny na `http://localhost:5173/`. Jeśli chcesz klasyczny HMR, użyj `npm run dev:hot`.

## Struktura projektu

- `src/app/App.tsx` - układ strony i lazy loading sekcji
- `src/app/components/` - sekcje strony, nawigacja i wspólne komponenty
- `src/styles/` - zmienne CSS, responsywność i styl globalny
- `public/` - zoptymalizowane obrazy statyczne

## Dodatkowa dokumentacja

- [Analiza UX](UX_ANALYSIS.md)
- [Dokumentacja projektu](PROJECT_DOCUMENTATION.md)

## Główne komponenty

- `Navigation` - menu one-page z hamburgerem mobilnym
- `Hero` - sekcja otwierająca z CTA
- `About` - sekcja w układzie dwóch kolumn z obrazem
- `Menu` - sekcja treści w układzie kartowym
- `Gallery` - galeria wpisów z obrazami
- `Reservation` - formularz kontaktowy / przyszły punkt integracji z backendem
- `Footer` - stopka z linkami i kontaktem

## Przygotowanie pod backend

Struktura jest gotowa do późniejszego podłączenia API w kilku miejscach:

- formularz w `Reservation` może wysyłać dane do endpointu,
- dane sekcji mogą być pobierane dynamicznie zamiast być zapisane na sztywno,
- galeria i menu mogą zostać zasilone z CMS lub API,
- podział na sekcje i komponenty pozwala dodać routing lub dodatkowe widoki bez przebudowy całości.

## Materiały do oddania

- pliki źródłowe projektu,
- ten README z opisem i instrukcją uruchomienia,
- link do projektu Figma - do uzupełnienia przed oddaniem.