# 🔧 Rozwiązywanie Problemów

## 🚨 Najczęstsze Problemy

### 1. Aplikacja się nie uruchamia

#### Problem: "Cannot find module"
```
Error: Cannot find module './dist/main/main.js'
```

**Rozwiązanie:**
```bash
npm run build:main
npm run build:preload
```

#### Problem: "Renderer nie ładuje się"
```
Failed to load resource: net::ERR_FILE_NOT_FOUND
```

**Rozwiązanie:**
```bash
npm run build:renderer
```

#### Problem: Czarny ekran po uruchomieniu

**Rozwiązanie:**
```bash
# Usuń cache i przebuduj
Remove-Item -Recurse -Force dist
npm run build
npm start
```

### 2. Problemy z Instalacją

#### Problem: npm install się zawiesza

**Rozwiązanie:**
```bash
# Wyczyść cache npm
npm cache clean --force

# Usuń node_modules
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json

# Zainstaluj ponownie
npm install
```

#### Problem: EACCES errors na Windows

**Rozwiązanie:**
```bash
# Uruchom PowerShell jako Administrator
# lub zmień npm prefix:
npm config set prefix C:\Users\<YourUsername>\AppData\Roaming\npm
```

#### Problem: Python errors podczas instalacji

**Rozwiązanie:**
```bash
# Zainstaluj Windows Build Tools
npm install --global windows-build-tools

# lub użyj --ignore-scripts
npm install --ignore-scripts
```

### 3. Problemy z TypeScript

#### Problem: "Cannot find type definition file"

**Rozwiązanie:**
```bash
npm install --save-dev @types/node @types/react @types/react-dom
```

#### Problem: TypeScript compilation errors

**Rozwiązanie:**
```bash
# Sprawdź wersję TypeScript
npx tsc --version

# Zainstaluj poprawną wersję
npm install --save-dev typescript@5.2.2

# Wyczyść build
Remove-Item -Recurse -Force dist
npm run build
```

### 4. Problemy z Electron

#### Problem: "Electron failed to install correctly"

**Rozwiązanie:**
```bash
# Reinstaluj Electron
Remove-Item -Recurse -Force node_modules/electron
npm install electron --save-dev

# lub
npm rebuild electron
```

#### Problem: White screen w aplikacji

**Rozwiązanie:**
1. Otwórz DevTools: Ctrl + Shift + I
2. Sprawdź Console tab dla błędów
3. Sprawdź czy webpack dev server działa (port 3000)
4. Sprawdź Network tab dla failed requests

### 5. Problemy z Plikami SRT

#### Problem: "Invalid SRT format"

**Sprawdź format pliku:**
```
Poprawny format:
1
00:00:01,000 --> 00:00:04,000
Text here

2
00:00:05,000 --> 00:00:08,000
More text
```

**Częste błędy:**
- ❌ Brak pustych linii między entry
- ❌ Złe formatowanie czasu (. zamiast ,)
- ❌ Brak numerów sekwencji
- ❌ Niewłaściwe kodowanie (użyj UTF-8)

#### Problem: Plik się nie wczytuje

**Rozwiązanie:**
1. Sprawdź czy plik to faktycznie .srt
2. Otwórz w Notepad++ i sprawdź encoding (powinno być UTF-8)
3. Sprawdź czy plik nie jest pusty
4. Sprawdź DevTools Console dla szczegółów błędu

### 6. Problemy z Regułami

#### Problem: Reguły nie działają

**Rozwiązanie:**
1. Sprawdź czy reguła jest włączona (checkbox)
2. Kliknij ponownie checkbox aby wymusić reconvert
3. Sprawdź Console dla błędów w regex
4. Sprawdź czy plik został wczytany poprawnie

#### Problem: Nieprawidłowy wynik konwersji

**Debug steps:**
1. Sprawdź podgląd "Oryginał" - czy to jest poprawny tekst?
2. Wyłącz wszystkie reguły i zobacz czy problem występuje
3. Włączaj reguły po kolei aby znaleźć problematyczną
4. Sprawdź Console w DevTools

### 7. Problemy z Zapisywaniem

#### Problem: "Failed to save file"

**Rozwiązanie:**
1. Sprawdź uprawnienia do folderu
2. Nie zapisuj na chronionych lokalizacjach (C:\Windows, C:\Program Files)
3. Sprawdź czy masz wolne miejsce na dysku
4. Użyj innej nazwy pliku (możliwe że jest zablokowany)

#### Problem: Plik się zapisuje ale jest pusty

**Rozwiązanie:**
1. Sprawdź czy konwersja się powiodła (patrz Preview)
2. Sprawdź DevTools Console dla błędów
3. Spróbuj ponownie wczytać i skonwertować plik

### 8. Problemy z Budowaniem

#### Problem: npm run build fails

**Rozwiązanie:**
```bash
# Sprawdź każdy build osobno
npm run build:main
# Jeśli błąd, sprawdź TypeScript errors

npm run build:preload
# Sprawdź preload.ts

npm run build:renderer
# Sprawdź Webpack errors
```

#### Problem: webpack errors

**Rozwiązanie:**
```bash
# Sprawdź czy wszystkie dependencies są zainstalowane
npm install

# Sprawdź czy webpack.renderer.config.js jest OK
# Sprawdź czy src/renderer/index.html exists
```

#### Problem: electron-builder fails

**Rozwiązanie:**
```bash
# Upewnij się że build został wykonany
npm run build

# Sprawdź czy dist/ folder exists i ma zawartość
ls dist/

# Sprawdź logi electron-builder
npm run package -- --config.compression=store
```

### 9. Performance Issues

#### Problem: Aplikacja działa wolno

**Rozwiązanie:**
1. Sprawdź rozmiar pliku SRT (bardzo duże pliki >10MB mogą być wolne)
2. Wyłącz niepotrzebne reguły
3. Zamknij DevTools jeśli otwarty
4. Restart aplikacji

#### Problem: High memory usage

**Rozwiązanie:**
1. Zamknij inne aplikacje
2. Zmniejsz rozmiar pliku
3. Restart aplikacji
4. Update do najnowszej wersji

### 10. Windows Defender Issues

#### Problem: "Windows protected your PC"

**Rozwiązanie:**
1. To normalne dla niepodpisanych aplikacji Electron
2. Kliknij "More info"
3. Kliknij "Run anyway"
4. Aby uniknąć w przyszłości: podpisz aplikację code signing certificate

#### Problem: Antivirus blokuje aplikację

**Rozwiązanie:**
1. Dodaj wyjątek dla aplikacji w antywirus settings
2. Tymczasowo wyłącz antivirus podczas instalacji
3. Użyj portable version zamiast installer

## 🔍 Debug Mode

### Włącz DevTools automatycznie

Edytuj `src/main/main.ts`:
```typescript
// Zawsze otwieraj DevTools (nie tylko w development)
mainWindow.webContents.openDevTools();
```

### Verbose Logging

Dodaj w Konsoli:
```javascript
// W Renderer Process Console:
localStorage.setItem('debug', 'true');

// Restart aplikacji
```

### Check IPC Communication

W Renderer Process Console:
```javascript
// Test IPC
window.electronAPI.openFile()
  .then(result => console.log('Success:', result))
  .catch(error => console.error('Error:', error));
```

## 📞 Dalsza Pomoc

### Log Files Locations
```
Windows:
- Main process: Zobacz PowerShell gdzie uruchomiłeś npm start
- Renderer process: DevTools Console (Ctrl+Shift+I)
```

### Zbieranie Informacji do Bug Report

Jeśli problem się nie rozwiązuje, zbierz:

1. **System Info:**
```powershell
node --version
npm --version
systeminfo | findstr /B /C:"OS Name" /C:"OS Version"
```

2. **Package Info:**
```bash
npm list --depth=0
```

3. **Error Logs:**
- Screenshot błędu
- Console output
- DevTools Console errors

4. **Steps to Reproduce:**
- Co robiłeś krok po kroku
- Plik SRT który używałeś (jeśli możliwe)
- Które reguły były włączone

### Zgłaszanie Bugów

Otwórz GitHub Issue z:
- ✅ Opis problemu
- ✅ Kroki do reprodukcji
- ✅ Expected vs Actual behavior
- ✅ System info
- ✅ Screenshots/logs
- ✅ Plik SRT (jeśli możliwe)

## 💡 Best Practices

### Aby Uniknąć Problemów:

1. **Zawsze używaj UTF-8 encoding** dla plików SRT
2. **Testuj najpierw na małym pliku** przed dużymi
3. **Backup ważnych plików** przed konwersją
4. **Update Node.js** do najnowszej LTS wersji
5. **Czyść cache** `npm cache clean --force` przy problemach
6. **Sprawdź dokumentację** przed zgłaszaniem buga

### Recommended Workflow:

```bash
# 1. Fresh install
Remove-Item -Recurse -Force node_modules, dist
npm install

# 2. Build
npm run build

# 3. Test
npm start

# 4. If issues, check:
- DevTools Console
- PowerShell output
- Error messages

# 5. If still issues, clean and retry:
npm cache clean --force
npm install
npm run build
npm start
```

---

**Nie znalazłeś rozwiązania?** Otwórz GitHub Issue lub sprawdź ARCHITECTURE.md dla technical details.


