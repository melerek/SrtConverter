# 🎉 Witaj w SRT Converter!

## ⚡ Szybki Start (2 minuty)

### Windows - Podwójne kliknięcie:
```
🖱️ Kliknij dwukrotnie: start.bat
```

### Lub w PowerShell:
```powershell
npm install
npm run build
npm start
```

## 📚 Dokumentacja

**Zacznij tutaj:** [INDEX.md](INDEX.md) - Kompletny indeks dokumentacji

### Top 3 Dokumenty:

1. 🚀 **[QUICK_START.md](QUICK_START.md)** - Start w 5 minut
2. 📖 **[README.md](README.md)** - Pełna dokumentacja
3. 🆘 **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Rozwiązywanie problemów

## ✨ Co To Jest?

**SRT Converter** to profesjonalna aplikacja desktopowa do konwersji plików napisów .srt na .txt z automatycznym filtrowaniem.

### Główne Funkcje:
- ✅ Drag & Drop plików .srt
- ✅ 5 wbudowanych reguł filtrowania
- ✅ Live preview przed/po konwersji
- ✅ Profesjonalny UI z dark mode
- ✅ Export do .txt jednym kliknięciem

## 🎯 Główna Funkcjonalność

> **"Jeśli linijka tekstu zaczyna się od cyfry, usuwa całą linijkę"**

✅ To jest domyślnie włączona reguła!

## 📂 Struktura Projektu

```
srt-converter/
├── 📄 START_HERE.md ............. TEN PLIK - zacznij tutaj
├── 📚 INDEX.md .................. Indeks dokumentacji
├── 🚀 QUICK_START.md ............ Start w 5 minut
├── 📖 README.md ................. Główna dokumentacja
├── 🔧 INSTRUKCJA.md ............. Instalacja krok po kroku
├── 🏗️ ARCHITECTURE.md ........... Architektura techniczna
├── 🆘 TROUBLESHOOTING.md ........ Rozwiązywanie problemów
├── 📋 PLAN_PROJEKTU.md .......... Oryginalny plan
├── ✅ PODSUMOWANIE.md ........... Status projektu
├── 📝 CHANGELOG.md .............. Historia zmian
├── 🤝 CONTRIBUTING.md ........... Przewodnik kontrybutora
│
├── 💻 src/ ...................... Kod źródłowy
├── 📦 examples/ ................. Przykładowe pliki
├── 🎨 assets/ ................... Ikony i zasoby
└── 🚀 start.bat ................. Quick start script
```

## 🎬 Pierwsze Kroki

### 1. Instalacja (1 minuta)
```powershell
npm install
```

### 2. Build (30 sekund)
```powershell
npm run build
```

### 3. Uruchomienie (5 sekund)
```powershell
npm start
```

### 4. Test (1 minuta)
1. Kliknij "Wybierz plik"
2. Wybierz `examples\test.srt`
3. Zobacz podgląd
4. Kliknij "Eksportuj do TXT"
5. Gotowe! ✅

## 💡 Potrzebujesz Pomocy?

### Problemy z Instalacją?
→ [INSTRUKCJA.md](INSTRUKCJA.md) + [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

### Jak Używać?
→ [README.md](README.md)

### Jak Działa?
→ [ARCHITECTURE.md](ARCHITECTURE.md)

### Chcę Rozwijać?
→ [CONTRIBUTING.md](CONTRIBUTING.md)

### Wszystkie Dokumenty
→ [INDEX.md](INDEX.md)

## 🎨 Screenshot (Conceptual)

```
┌─────────────────────────────────────────────┐
│  SRT → TXT Converter              🌙 ✕     │
├─────────────────────────────────────────────┤
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │  📁 Przeciągnij plik .srt tutaj      │ │
│  │         [ Wybierz plik ]             │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  ┌─ Aktywne Reguły ──────────────────────┐ │
│  │  ☑ Usuń numery sekwencji              │ │
│  │  ☑ Usuń znaczniki czasu                │ │
│  │  ☑ Usuń linie z cyframi ⭐            │ │
│  │  ☐ Usuń puste linie                    │ │
│  └────────────────────────────────────────┘ │
│                                             │
│  ┌─ Podgląd ──────────────────────────────┐ │
│  │ Oryginał │ Wynik                       │ │
│  │──────────┼─────────────────────────────│ │
│  │ ...      │ ...                         │ │
│  └────────────────────────────────────────┘ │
│                                             │
│       [    Eksportuj do TXT    ]           │
└─────────────────────────────────────────────┘
```

## 🚀 Roadmap

### v1.0 (Current) ✅
- [x] Podstawowa konwersja SRT → TXT
- [x] 5 wbudowanych reguł
- [x] Live preview
- [x] Profesjonalny UI
- [x] Dark mode

### v2.0 (Planned) 📅
- [ ] Custom regex rules przez UI
- [ ] Batch processing
- [ ] History funkcjonalność
- [ ] Keyboard shortcuts
- [ ] Auto-updates

Zobacz [CHANGELOG.md](CHANGELOG.md) dla pełnej listy.

## 📊 Status

| Feature | Status |
|---------|--------|
| Core Functionality | ✅ 100% |
| UI/UX | ✅ 100% |
| Documentation | ✅ 100% |
| Build System | ✅ 100% |
| Tests | ⏳ Planned v2.0 |

## 🎯 Tech Stack

- **Frontend:** React 18 + TypeScript + Chakra UI
- **Backend:** Electron 27 + Node.js
- **State:** Zustand
- **Build:** Webpack + TypeScript + Electron Builder

## 📜 Licencja

MIT License - Zobacz [LICENSE](LICENSE)

## 🙏 Podziękowania

- Electron
- React
- Chakra UI
- TypeScript
- Wszyscy kontrybutorzy!

---

## 🎉 Gotowy do Startu?

### Opcja 1: Quick (Dla użytkowników)
```
🖱️ Dwukrotne kliknięcie na: start.bat
```

### Opcja 2: Dokumentacja (Dla dociekliwych)
```
📖 Otwórz: INDEX.md
```

### Opcja 3: Kod (Dla developerów)
```
💻 Zobacz: src/
📐 Czytaj: ARCHITECTURE.md
```

---

**Pytania?** → [TROUBLESHOOTING.md](TROUBLESHOOTING.md)  
**Pomoc?** → Otwórz GitHub Issue  
**Kontrybuować?** → [CONTRIBUTING.md](CONTRIBUTING.md)

**Powodzenia! 🚀**


