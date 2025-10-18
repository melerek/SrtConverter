# 🚀 Instrukcja Instalacji i Uruchomienia

## Krok 1: Instalacja Node.js

1. Pobierz Node.js ze strony: https://nodejs.org/
2. Zainstaluj wersję LTS (Long Term Support) - zalecana wersja 18 lub nowsza
3. Zweryfikuj instalację otwierając PowerShell i wpisując:
```bash
node --version
npm --version
```

## Krok 2: Instalacja Zależności

Otwórz PowerShell w folderze z projektem i wykonaj:

```bash
npm install
```

⏱️ To może potrwać 2-5 minut przy pierwszej instalacji.

## Krok 3: Uruchomienie Aplikacji

### Opcja A: Tryb Deweloperski (Testowanie)

```bash
npm run build
npm start
```

### Opcja B: Kompilacja Webpack Renderer

Jeśli chcesz zobaczyć aplikację z hot-reload:

W pierwszym terminalu PowerShell:
```bash
npm run watch:renderer
```

W drugim terminalu PowerShell:
```bash
npm run build:main
npm start
```

## Krok 4: Budowanie Instalatora Windows

Aby stworzyć plik .exe:

```bash
npm run build
npm run make
```

Instalator będzie w folderze: `out/make/squirrel.windows/x64/`

## ❓ Rozwiązywanie Problemów

### Problem: "npm nie jest rozpoznawany jako polecenie"
**Rozwiązanie:** Zainstaluj Node.js i uruchom ponownie PowerShell

### Problem: Błąd podczas npm install
**Rozwiązanie:** 
```bash
# Wyczyść cache
npm cache clean --force

# Usuń node_modules i zainstaluj ponownie
Remove-Item -Recurse -Force node_modules
npm install
```

### Problem: Aplikacja się nie uruchamia
**Rozwiązanie:**
```bash
# Sprawdź czy build się powiódł
npm run build:main

# Sprawdź logi w konsoli
```

### Problem: TypeScript errors podczas build
**Rozwiązanie:** Upewnij się że wszystkie pliki są na miejscu i wykonaj:
```bash
npm install --save-dev typescript @types/node
npm run build
```

## 📝 Pierwsze Uruchomienie

Po uruchomieniu aplikacji:

1. ✅ Powinna się otworzyć aplikacja z ciemnym interfejsem
2. ✅ Zobaczysz duże pole "Przeciągnij plik .srt tutaj"
3. ✅ Po lewej stronie będą checkboxy z regułami
4. ✅ Możesz przetestować z plikiem `examples/test.srt`

## 🎯 Szybki Test

1. Uruchom aplikację
2. Kliknij "Wybierz plik"
3. Wybierz `examples/test.srt`
4. Zobacz podgląd po prawej stronie
5. Kliknij "Eksportuj do TXT"
6. Zapisz plik i sprawdź wynik

## 💡 Wskazówki

- Użyj **Ctrl + Shift + I** aby otworzyć DevTools (w trybie deweloperskim)
- Dark mode przełącza się automatycznie z systemem lub klawiszem w prawym górnym rogu
- Każda zmiana w regułach automatycznie aktualizuje podgląd

## 📞 Pomoc

Jeśli masz problemy:
1. Sprawdź konsolę w DevTools (F12)
2. Sprawdź logi w PowerShell gdzie uruchomiłeś aplikację
3. Upewnij się że masz Node.js 18+


