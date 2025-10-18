# SRT Converter

Profesjonalna aplikacja desktopowa do konwersji plików napisów .srt na .txt z automatycznym filtrowaniem i regułami modyfikacji.

## ✨ Funkcje

- 🎯 **Drag & Drop** - Przeciągnij plik .srt bezpośrednio na okno aplikacji
- 🔧 **System Reguł** - Wbudowane i niestandardowe reguły filtrowania
- 👁️ **Live Preview** - Podgląd zmian przed eksportem w czasie rzeczywistym
- 🎨 **Profesjonalny UI** - Nowoczesny design z Chakra UI
- 🌓 **Dark Mode** - Automatyczne przełączanie trybu jasnego/ciemnego
- ⚡ **Szybkie Działanie** - Natychmiastowa konwersja nawet dużych plików

## 📋 Wbudowane Reguły

1. **Usuń numery sekwencji** - Usuwa numery linii napisów (1, 2, 3, ...)
2. **Usuń znaczniki czasu** - Usuwa znaczniki czasu (00:00:00,000 --> 00:00:00,000)
3. **Usuń linie zaczynające się od cyfry** - Usuwa wszystkie linie tekstu rozpoczynające się od cyfry
4. **Usuń puste linie** - Usuwa puste linie i linie zawierające tylko białe znaki
5. **Usuń tagi HTML** - Usuwa tagi HTML jak &lt;i&gt;, &lt;b&gt;, &lt;u&gt; itp.

## 🚀 Instalacja

### Wymagania
- Node.js 18+ (https://nodejs.org/)
- npm 9+

### Kroki instalacji

1. **Sklonuj repozytorium** (lub rozpakuj archiwum)
```bash
cd srt-converter
```

2. **Zainstaluj zależności**
```bash
npm install
```

3. **Uruchom aplikację w trybie deweloperskim**
```bash
npm run dev
```

## 🏗️ Budowanie dla Windows

### Build aplikacji

```bash
# Zbuduj aplikację
npm run build

# Stwórz pakiet instalacyjny dla Windows
npm run make
```

Instalator pojawi się w folderze `out/make/squirrel.windows/x64/`.

## 📖 Jak Używać

1. **Otwórz aplikację**
2. **Wczytaj plik SRT:**
   - Przeciągnij plik .srt na okno aplikacji, LUB
   - Kliknij "Wybierz plik" i wybierz plik z dysku
3. **Dostosuj reguły:**
   - Zaznacz/odznacz reguły według potrzeb
   - Podgląd zmian jest aktualizowany automatycznie
4. **Eksportuj wynik:**
   - Kliknij "Eksportuj do TXT"
   - Wybierz lokalizację i nazwę pliku

## 🛠️ Struktura Projektu

```
srt-converter/
├── src/
│   ├── main/              # Electron Main Process (Backend)
│   │   ├── main.ts        # Entry point aplikacji
│   │   ├── preload.ts     # Preload script
│   │   ├── srt-parser.ts  # Parser plików SRT
│   │   ├── rule-engine.ts # Silnik reguł
│   │   └── ...
│   ├── renderer/          # React Frontend
│   │   ├── components/    # Komponenty React
│   │   ├── store/         # State management (Zustand)
│   │   ├── hooks/         # Custom React hooks
│   │   └── App.tsx        # Główny komponent
│   └── shared/            # Współdzielone typy
├── package.json
└── README.md
```

## 🧪 Testowanie

Przykładowy plik SRT znajduje się w `examples/test.srt`.

Możesz go użyć do przetestowania aplikacji.

## 🔧 Rozwój

### Dodawanie Nowych Reguł

Reguły można dodawać w pliku `src/renderer/store/rulesStore.ts`:

```typescript
{
  id: 'my-custom-rule',
  name: 'Moja Reguła',
  type: 'builtin', // lub 'regex', 'replace'
  action: 'remove',
  enabled: true,
  order: 5,
  description: 'Opis reguły',
}
```

Implementację logiki reguły dodaj w `src/main/rule-engine.ts`.

### Dostępne Skrypty

- `npm run dev` - Uruchom aplikację w trybie deweloperskim
- `npm run build` - Zbuduj projekt
- `npm run make` - Stwórz instalator
- `npm run lint` - Sprawdź kod pod kątem błędów

## 🐛 Znane Problemy

- Na Windows Defender może wymagać potwierdzenia przy pierwszym uruchomieniu (standardowe dla aplikacji Electron)

## 📝 Licencja

MIT

## 👨‍💻 Autor

Twoja Aplikacja SRT Converter

## 🙏 Podziękowania

- [Electron](https://www.electronjs.org/)
- [React](https://reactjs.org/)
- [Chakra UI](https://chakra-ui.com/)
- [TypeScript](https://www.typescriptlang.org/)

---

**Wersja:** 1.0.0  
**Ostatnia aktualizacja:** 2024


