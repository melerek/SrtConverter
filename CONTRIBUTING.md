# Przewodnik Kontrybutora

Dziękujemy za zainteresowanie współtworzeniem SRT Converter! 

## 🚀 Jak Zacząć

1. **Fork repozytorium**
2. **Sklonuj swój fork:**
   ```bash
   git clone https://github.com/your-username/srt-converter.git
   cd srt-converter
   ```
3. **Zainstaluj zależności:**
   ```bash
   npm install
   ```
4. **Utwórz branch dla swojej funkcji:**
   ```bash
   git checkout -b feature/nazwa-funkcji
   ```

## 📝 Standardy Kodowania

### TypeScript
- Używaj strict mode
- Zawsze definiuj typy
- Unikaj `any` (używaj tylko gdy absolutnie konieczne)

### React
- Używaj functional components
- Używaj hooks zamiast class components
- Komponenty w osobnych plikach

### Nazewnictwo
- Pliki: `PascalCase.tsx` dla komponentów, `camelCase.ts` dla utilities
- Komponenty: `PascalCase`
- Funkcje i zmienne: `camelCase`
- Stałe: `UPPER_SNAKE_CASE`

### Formatowanie
- Używaj ESLint
- Sprawdź przed commitem:
  ```bash
  npm run lint
  ```

## 🧪 Testowanie

Przed wysłaniem PR:
1. Przetestuj aplikację lokalnie
2. Sprawdź czy build działa:
   ```bash
   npm run build
   ```
3. Przetestuj z różnymi plikami .srt

## 📤 Wysyłanie PR

1. Commit z opisową wiadomością:
   ```bash
   git commit -m "feat: Dodaj funkcję X"
   ```
   
   Prefixy:
   - `feat:` - nowa funkcja
   - `fix:` - bugfix
   - `docs:` - dokumentacja
   - `style:` - formatowanie
   - `refactor:` - refaktoryzacja
   - `test:` - testy
   - `chore:` - maintenance

2. Push do swojego forka:
   ```bash
   git push origin feature/nazwa-funkcji
   ```

3. Otwórz Pull Request na GitHubie

## 💡 Pomysły na Kontrybucje

### Łatwe (Good First Issue)
- Poprawki w dokumentacji
- Dodanie nowych przykładowych plików
- Tłumaczenia UI
- Poprawki błędów w regex patterns

### Średnie
- Nowe wbudowane reguły filtrowania
- Poprawa UX/UI
- Dodanie keyboard shortcuts
- Optymalizacja wydajności

### Zaawansowane
- UI do tworzenia custom regex rules
- Batch processing
- Obsługa innych formatów napisów
- Unit i E2E testy
- CI/CD pipeline

## 🐛 Zgłaszanie Błędów

Używaj GitHub Issues z szablonem:

**Opis problemu:**
[Jasny opis co się stało]

**Kroki do reprodukcji:**
1. Krok 1
2. Krok 2
3. ...

**Oczekiwane zachowanie:**
[Co powinno się stać]

**Aktualne zachowanie:**
[Co się faktycznie dzieje]

**Środowisko:**
- Windows wersja:
- Node.js wersja:
- Wersja aplikacji:

**Zrzuty ekranu:**
[Jeśli applicable]

## ❓ Pytania

Masz pytania? Otwórz GitHub Discussion lub issue z tagiem `question`.

## 📜 Licencja

Kontrybuując do tego projektu, zgadzasz się że twój kod będzie na licencji MIT.

---

**Dziękujemy za twoją pomoc w ulepszaniu SRT Converter!** 🎉


