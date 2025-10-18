# Plan Aplikacji do Konwersji SRT → TXT

## 1. Przegląd Projektu

### Cel
Profesjonalna aplikacja desktopowa do konwersji plików napisów .srt na .txt z możliwością automatycznego filtrowania i modyfikacji treści według zdefiniowanych reguł.

### Platforma Docelowa
Windows (z możliwością łatwej rozbudowy na macOS/Linux)

---

## 2. Stos Technologiczny

### Rekomendacja: **Electron + React + TypeScript**

**Uzasadnienie:**
- ✅ Najlepsza elastyczność w tworzeniu nowoczesnego, profesjonalnego UI
- ✅ Szybki rozwój dzięki ekosystemowi React
- ✅ TypeScript zapewnia bezpieczeństwo typów i łatwiejsze utrzymanie
- ✅ Łatwe tworzenie instalatorów dla Windows (.exe, .msi)
- ✅ Dostęp do API systemowych przez Electron
- ✅ Bogaty wybór bibliotek UI (Material-UI, Ant Design, Chakra UI)

### Alternatywne Opcje:
1. **Tauri + React** (lżejsza alternatywa, jeśli rozmiar aplikacji ma znaczenie)
2. **Python + PyQt6** (szybsza wydajność, natywny wygląd)

---

## 3. Architektura Aplikacji

```
┌─────────────────────────────────────────────┐
│           FRONTEND (React + TS)             │
│  ┌─────────────────────────────────────┐   │
│  │  • File Upload Component            │   │
│  │  • Rules Manager                    │   │
│  │  • Preview Panel                    │   │
│  │  • Settings Panel                   │   │
│  └─────────────────────────────────────┘   │
└──────────────────┬──────────────────────────┘
                   │ IPC Communication
┌──────────────────▼──────────────────────────┐
│        BACKEND (Electron Main Process)      │
│  ┌─────────────────────────────────────┐   │
│  │  • File System Handler              │   │
│  │  • SRT Parser                       │   │
│  │  • Rule Engine                      │   │
│  │  • Text Processor                   │   │
│  │  • Export Manager                   │   │
│  └─────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

---

## 4. Główne Funkcjonalności

### 4.1 Zarządzanie Plikami
- **Drag & Drop:** Przeciągnij plik .srt na okno aplikacji
- **File Picker:** Przycisk "Wybierz plik"
- **Obsługa błędów:** Walidacja formatu pliku
- **Wielokrotne pliki:** Przetwarzanie batch (opcjonalne v2.0)

### 4.2 System Reguł

#### Wbudowane Reguły:
1. ✅ Usuń linie zaczynające się od cyfry
2. ✅ Usuń znaczniki czasu SRT (00:00:00,000 --> 00:00:00,000)
3. ✅ Usuń numery sekwencji napisów
4. ✅ Usuń puste linie

#### Niestandardowe Reguły:
- **Regex patterns:** Zaawansowane wzorce do filtrowania
- **Replace rules:** Zamiana tekstu (np. "..." → "…")
- **Case transformations:** Wielkie/małe litery
- **Trim rules:** Usuwanie białych znaków

### 4.3 Interfejs Użytkownika

#### Główny Ekran:
```
┌────────────────────────────────────────────────┐
│  SRT → TXT Converter                      ⚙ ✕  │
├────────────────────────────────────────────────┤
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │                                          │ │
│  │     📁 Przeciągnij plik .srt tutaj      │ │
│  │              lub                         │ │
│  │        [  Wybierz plik  ]               │ │
│  │                                          │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  ┌─ Aktywne Reguły ────────────────────────┐  │
│  │  ☑ Usuń linie zaczynające się od cyfry  │  │
│  │  ☑ Usuń znaczniki czasu                 │  │
│  │  ☑ Usuń numery sekwencji                │  │
│  │  ☐ Usuń puste linie                     │  │
│  │                                          │  │
│  │  [+ Dodaj Regułę]  [✏ Zarządzaj]       │  │
│  └──────────────────────────────────────────┘  │
│                                                │
│  ┌─ Podgląd ───────────────────────────────┐  │
│  │ Oryginał (SRT)  │  Wynik (TXT)         │  │
│  │─────────────────┼──────────────────────│  │
│  │ 1              │  Hello world         │  │
│  │ 00:00:01 -->   │  This is a test      │  │
│  │ Hello world    │  Some text here      │  │
│  │                │                      │  │
│  │ 2              │                      │  │
│  │ 00:00:03 -->   │                      │  │
│  │ This is test   │                      │  │
│  └──────────────────────────────────────────┘  │
│                                                │
│            [  Eksportuj do TXT  ]             │
│                                                │
└────────────────────────────────────────────────┘
```

### 4.4 Panel Zarządzania Regułami

```
┌────────────────────────────────────────────────┐
│  Zarządzanie Regułami                      ✕    │
├────────────────────────────────────────────────┤
│                                                │
│  ┌─ Moje Reguły ──────────────────────────┐   │
│  │                                         │   │
│  │  [✏] Usuń numery         [↑] [↓] [🗑]  │   │
│  │  [✏] Custom regex         [↑] [↓] [🗑]  │   │
│  │  [✏] Zamień ... na …      [↑] [↓] [🗑]  │   │
│  │                                         │   │
│  │  [+ Nowa Reguła]                        │   │
│  └─────────────────────────────────────────┘   │
│                                                │
│  ┌─ Edycja Reguły ────────────────────────┐   │
│  │  Nazwa: ___________________________     │   │
│  │                                         │   │
│  │  Typ: [Regex Pattern ▼]                │   │
│  │                                         │   │
│  │  Pattern: ^[0-9].*$                     │   │
│  │                                         │   │
│  │  Akcja: [Usuń linię ▼]                 │   │
│  │                                         │   │
│  │  ☑ Aktywna domyślnie                   │   │
│  │                                         │   │
│  │       [Zapisz]  [Anuluj]               │   │
│  └─────────────────────────────────────────┘   │
│                                                │
└────────────────────────────────────────────────┘
```

---

## 5. Struktura Projektu

```
srt-converter/
├── package.json
├── tsconfig.json
├── electron.config.js
├── .gitignore
├── README.md
│
├── src/
│   ├── main/                    # Electron Main Process
│   │   ├── main.ts              # Entry point
│   │   ├── ipc-handlers.ts      # IPC communication
│   │   ├── file-handler.ts      # File operations
│   │   ├── srt-parser.ts        # SRT parsing logic
│   │   ├── rule-engine.ts       # Rule processing
│   │   └── text-processor.ts    # Text transformations
│   │
│   ├── renderer/                # React Frontend
│   │   ├── App.tsx
│   │   ├── index.tsx
│   │   ├── components/
│   │   │   ├── FileUpload.tsx
│   │   │   ├── RulesPanel.tsx
│   │   │   ├── RuleEditor.tsx
│   │   │   ├── PreviewPanel.tsx
│   │   │   ├── ExportButton.tsx
│   │   │   └── Settings.tsx
│   │   ├── hooks/
│   │   │   ├── useFileHandler.ts
│   │   │   ├── useRules.ts
│   │   │   └── usePreview.ts
│   │   ├── store/               # State management (Zustand/Redux)
│   │   │   ├── rulesStore.ts
│   │   │   └── fileStore.ts
│   │   ├── styles/
│   │   │   └── theme.ts         # Material-UI/Chakra theme
│   │   └── types/
│   │       └── index.ts
│   │
│   └── shared/                  # Shared types
│       └── types.ts
│
├── public/
│   ├── icon.png
│   └── index.html
│
└── dist/                        # Build output
    └── installer/
```

---

## 6. Kluczowe Komponenty - Specyfikacja

### 6.1 SRT Parser

```typescript
interface SRTEntry {
  index: number;
  timestamp: string;
  text: string[];
}

class SRTParser {
  parse(content: string): SRTEntry[]
  validate(content: string): boolean
}
```

### 6.2 Rule Engine

```typescript
interface Rule {
  id: string;
  name: string;
  type: 'regex' | 'replace' | 'transform';
  pattern: string;
  action: 'remove' | 'replace' | 'transform';
  replacement?: string;
  enabled: boolean;
  order: number;
}

class RuleEngine {
  applyRules(text: string[], rules: Rule[]): string[]
  validateRule(rule: Rule): boolean
}
```

### 6.3 Text Processor

```typescript
class TextProcessor {
  process(entries: SRTEntry[], rules: Rule[]): string
  removeNumberedLines(text: string[]): string[]
  removeTimestamps(text: string[]): string[]
  removeEmptyLines(text: string[]): string[]
}
```

---

## 7. Biblioteki UI i Design System

### Rekomendowane: **Chakra UI**
- Nowoczesny, profesjonalny wygląd
- Łatwa customizacja
- Świetna dokumentacja
- Dark mode out of the box
- Accessibility built-in

### Alternatywy:
- **Material-UI (MUI):** Standard branżowy, bardzo profesjonalny
- **Ant Design:** Enterprise-grade, bogaty w komponenty

### Ikony:
- **React Icons:** Unified icon library (FontAwesome, Material Icons, etc.)

---

## 8. Plan Implementacji (Fazy)

### Faza 1: MVP (Minimum Viable Product)
**Czas: 2-3 dni**

- [ ] Setup projektu Electron + React + TypeScript
- [ ] Podstawowy UI (file upload, simple layout)
- [ ] SRT parser
- [ ] Podstawowa konwersja do TXT
- [ ] Reguła: usuń linie zaczynające się od cyfry
- [ ] Export do pliku .txt

### Faza 2: System Reguł
**Czas: 2-3 dni**

- [ ] Wbudowane reguły (timestamps, numery, puste linie)
- [ ] UI do włączania/wyłączania reguł
- [ ] Preview panel (split view)
- [ ] Zapisywanie ustawień reguł

### Faza 3: Niestandardowe Reguły
**Czas: 3-4 dni**

- [ ] Panel zarządzania regułami
- [ ] Tworzenie własnych reguł
- [ ] Edycja reguł
- [ ] Import/Export zestawów reguł
- [ ] Walidacja regex patterns

### Faza 4: Polish & UX
**Czas: 2-3 dni**

- [ ] Profesjonalny design system
- [ ] Animacje i transitions
- [ ] Dark mode
- [ ] Keyboard shortcuts
- [ ] Drag & drop polish
- [ ] Error handling i user feedback
- [ ] Loading states

### Faza 5: Package & Deploy
**Czas: 1-2 dni**

- [ ] Windows installer (electron-builder)
- [ ] App icon i branding
- [ ] Auto-updater (opcjonalnie)
- [ ] Testing na różnych wersjach Windows
- [ ] Documentation użytkownika

---

## 9. Funkcje Zaawansowane (v2.0)

### Nice-to-have features:
- **Batch processing:** Przetwarzanie wielu plików naraz
- **History:** Historia konwersji
- **Templates:** Szablony zestawów reguł
- **Cloud sync:** Synchronizacja reguł między urządzeniami
- **Format support:** Obsługa innych formatów (ASS, VTT)
- **Text analysis:** Statystyki (liczba słów, znaków, etc.)
- **Search & Replace:** Interaktywne wyszukiwanie w tekście
- **Undo/Redo:** Historia zmian

---

## 10. Wydajność i Optymalizacja

### Performance Considerations:
- Lazy loading dla dużych plików
- Virtual scrolling dla preview (React Window)
- Web Workers dla przetwarzania reguł
- Memoization (React.memo, useMemo)
- Debouncing dla live preview

### File Size Optimization:
- Code splitting
- Tree shaking
- Compression w instalatorze

---

## 11. Testowanie

### Jednostkowe:
- SRT Parser
- Rule Engine
- Text Processor

### Integracyjne:
- End-to-end flow konwersji
- IPC communication

### E2E:
- Playwright lub Spectron
- Testowanie UI i user flows

---

## 12. Szacowany Czas Rozwoju

| Faza | Czas | Cumulative |
|------|------|------------|
| Setup i konfiguracja | 0.5 dnia | 0.5 dnia |
| Faza 1: MVP | 2-3 dni | 3.5 dni |
| Faza 2: System Reguł | 2-3 dni | 6.5 dni |
| Faza 3: Custom Rules | 3-4 dni | 10.5 dni |
| Faza 4: Polish | 2-3 dni | 13.5 dni |
| Faza 5: Package | 1-2 dni | 15.5 dni |
| **TOTAL** | **~3 tygodnie** | |

*(przy pracy full-time pojedynczego developera)*

---

## 13. Następne Kroki

### Aby Rozpocząć Implementację:

1. **Potwierdź stos technologiczny:**
   - Czy Electron + React jest OK?
   - Preferencje co do biblioteki UI?

2. **Priorytetyzacja funkcji:**
   - Czy wszystkie wymienione funkcje są potrzebne w MVP?
   - Jakie funkcje są must-have?

3. **Rozpocznij od:**
   ```bash
   # Utworzenie projektu
   npm create electron-app@latest srt-converter -- --template=webpack-typescript
   
   # lub alternatywnie
   npx create-react-app srt-converter --template typescript
   # + dodanie Electron później
   ```

4. **Mockupy/Wireframes:**
   - Czy potrzebujesz wizualnych mockupów przed kodowaniem?
   - Mogę wygenerować bardziej szczegółowe projekty UI

---

## 14. Uwagi Końcowe

### Zalety Proponowanego Rozwiązania:
✅ Profesjonalny, nowoczesny wygląd
✅ Wysoka wydajność
✅ Łatwa rozbudowa o nowe funkcje
✅ Cross-platform (Windows + bonus macOS/Linux)
✅ Aktywne community i wsparcie
✅ Łatwa dystrybucja (single .exe installer)

### Potencjalne Wyzwania:
⚠️ Rozmiar aplikacji (Electron ~100-150MB)
⚠️ Zużycie pamięci (Chromium)
⚠️ Czas uruchamiania aplikacji

### Mitigacje:
- Rozważ Tauri zamiast Electron (rozmiar ~5-10MB)
- Lazy loading i code splitting
- Optymalizacja bundla

---

**Gotowy do rozpoczęcia implementacji?**
Powiedz mi, czy chcesz:
- A) Rozpocząć implementację od razu (zacznę od setup projektu)
- B) Dostosować plan (zmienić technologie, funkcje, etc.)
- C) Zobaczyć mockupy/prototypy UI najpierw


