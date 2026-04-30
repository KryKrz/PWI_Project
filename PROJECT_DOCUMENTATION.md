# Dokumentacja projektu

## Struktura folderów projektu
- `src/` - kod aplikacji
- `src/app/` - główny komponent aplikacji i logika układu
- `src/app/components/` - sekcje strony oraz wspólne komponenty
- `src/app/components/figma/` - komponenty pomocnicze związane z obrazami
- `src/images/` - zasoby graficzne używane w projekcie
- `src/styles/` - pliki CSS z podziałem na styl globalny, motyw i typografię
- `public/` - pliki statyczne

## Podział plików HTML, CSS i JS
- `index.html` - pojedynczy plik wejściowy HTML
- `src/main.tsx` i pliki w `src/app/` - logika aplikacji oraz komponenty w React
- `src/styles/*.css` - style globalne, motyw i layout strony

## Główne komponenty strony
- `Navigation` - nawigacja one-page
- `Hero` - sekcja otwierająca z CTA
- `About` - sekcja wprowadzająca
- `Menu` - sekcja treści w układzie kartowym
- `Gallery` - galeria obrazów i wpisów
- `Reservation` - formularz kontaktowy / punkt integracji
- `Footer` - stopka

## Przygotowanie pod przyszłą integrację z backendem
Projekt jest zorganizowany tak, aby można było łatwo podłączyć backend bez przebudowy całej aplikacji. Formularz w `Reservation` może wysyłać dane do API, treści sekcji mogą być pobierane dynamicznie, a galeria i menu mogą zostać zasilone z CMS lub bazy danych. Podział na komponenty ułatwia też dodanie routingu, autoryzacji lub dodatkowych widoków w przyszłości.