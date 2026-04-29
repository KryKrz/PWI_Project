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

## Krótka analiza UX

Problem użytkownika jest prosty: szybko znaleźć uporządkowaną wiedzę o uniwersum Star Wars bez klikania między wieloma stronami. Grupa docelowa to osoby szukające szybkiego przeglądu lore, nowych użytkowników i fanów chcących odświeżyć informacje.

Układ one-page wspiera skanowanie treści i skraca drogę do informacji. Najważniejsze sekcje są ułożone logicznie: hero wprowadza temat, następnie użytkownik dostaje kontekst w `About`, potem próbki treści w `Menu` i `Gallery`, a na końcu `Reservation` jako punkt kontaktowy lub przyszły formularz.

Kolorystyka opiera się na ciemnym tle, cyan/gold akcentach i wysokim kontraście, co pasuje do kosmicznego klimatu, a jednocześnie zachowuje czytelność. Układ sekcji wykorzystuje grid i flex, więc skaluje się od telefonu do desktopu bez poziomego przewijania.

## Materiały do oddania

- pliki źródłowe projektu,
- ten README z opisem i instrukcją uruchomienia,
- link do projektu Figma - do uzupełnienia przed oddaniem.