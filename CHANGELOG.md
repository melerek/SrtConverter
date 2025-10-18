# Changelog

Wszystkie istotne zmiany w projekcie będą dokumentowane w tym pliku.

## [1.0.0] - 2024-10-18

### ✨ Dodano
- Podstawową funkcjonalność konwersji SRT → TXT
- Drag & Drop dla plików .srt
- System reguł filtrowania:
  - Usuń numery sekwencji
  - Usuń znaczniki czasu
  - Usuń linie zaczynające się od cyfry
  - Usuń puste linie
  - Usuń tagi HTML
- Live preview (podgląd przed/po)
- Export do pliku .txt
- Profesjonalny UI z Chakra UI
- Dark mode z automatycznym przełączaniem
- Aplikacja desktopowa na Windows (Electron)

### 🎨 Design
- Nowoczesny, profesjonalny interfejs
- Responsywny layout
- Smooth animations i transitions
- Accessibility support

### 📦 Technologie
- Electron 27
- React 18
- TypeScript 5
- Chakra UI 2
- Zustand (state management)

### 📝 Dokumentacja
- README.md z pełną dokumentacją
- INSTRUKCJA.md z krokami instalacji
- QUICK_START.md z szybkim startem
- Przykładowy plik test.srt

## [Planowane na v2.0]

### 🚀 Funkcje
- [ ] Batch processing (wiele plików naraz)
- [ ] Custom regex rules przez UI
- [ ] Import/Export zestawów reguł
- [ ] Historia konwersji
- [ ] Statystyki tekstu (liczba słów, znaków)
- [ ] Obsługa innych formatów (ASS, VTT)
- [ ] Keyboard shortcuts
- [ ] Auto-update

### 🎨 UI/UX
- [ ] Rule editor modal
- [ ] Advanced settings panel
- [ ] Tooltips i help popups
- [ ] Onboarding tutorial

### 🔧 Technical
- [ ] Unit tests
- [ ] E2E tests
- [ ] CI/CD pipeline
- [ ] Auto-updater
- [ ] Error reporting


