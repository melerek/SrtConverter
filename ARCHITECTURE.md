# Architektura Aplikacji

## 🏗️ Przegląd Struktury

```
┌─────────────────────────────────────────────┐
│           RENDERER PROCESS (React)          │
│  ┌─────────────────────────────────────┐   │
│  │  UI Components (Chakra UI)          │   │
│  │  - FileUpload                       │   │
│  │  - RulesPanel                       │   │
│  │  - PreviewPanel                     │   │
│  │  - ExportButton                     │   │
│  └──────────────┬──────────────────────┘   │
│                 │                            │
│  ┌──────────────▼──────────────────────┐   │
│  │  State Management (Zustand)         │   │
│  │  - rulesStore                       │   │
│  │  - fileStore                        │   │
│  └──────────────┬──────────────────────┘   │
│                 │                            │
│  ┌──────────────▼──────────────────────┐   │
│  │  Hooks & Business Logic             │   │
│  │  - useFileHandler                   │   │
│  └──────────────┬──────────────────────┘   │
└─────────────────┼────────────────────────────┘
                  │ IPC (contextBridge)
┌─────────────────▼────────────────────────────┐
│              PRELOAD SCRIPT                  │
│  - Bezpieczny bridge między procesami        │
│  - Ekspozycja API do Renderer                │
└─────────────────┬────────────────────────────┘
                  │ IPC Communication
┌─────────────────▼────────────────────────────┐
│           MAIN PROCESS (Node.js)             │
│  ┌─────────────────────────────────────┐   │
│  │  IPC Handlers                       │   │
│  │  - file:open, file:save             │   │
│  │  - srt:parse, rules:apply           │   │
│  └──────────────┬──────────────────────┘   │
│                 │                            │
│  ┌──────────────▼──────────────────────┐   │
│  │  Business Logic                     │   │
│  │  - FileHandler                      │   │
│  │  - SRTParser                        │   │
│  │  - RuleEngine                       │   │
│  │  - TextProcessor                    │   │
│  └─────────────────────────────────────┘   │
└──────────────────────────────────────────────┘
```

## 📁 Struktura Plików

### `/src/main/` - Main Process (Backend)

**main.ts**
- Entry point aplikacji Electron
- Tworzenie okna aplikacji
- Zarządzanie lifecycle aplikacji

**preload.ts**
- Context bridge między Main i Renderer
- Bezpieczna ekspozycja API
- Type-safe IPC communication

**ipc-handlers.ts**
- Obsługa IPC channels
- Routing żądań do odpowiednich handlerów
- Error handling

**file-handler.ts**
```typescript
class FileHandler {
  openFile()  // Dialog wyboru pliku
  saveFile()  // Dialog zapisu pliku
  readFile()  // Odczyt z dysku
  writeFile() // Zapis na dysk
}
```

**srt-parser.ts**
```typescript
class SRTParser {
  parse()     // String → SRTEntry[]
  validate()  // Walidacja formatu
  extractText() // SRTEntry[] → plain text
}
```

**rule-engine.ts**
```typescript
class RuleEngine {
  applyRules()        // Główna logika
  applyBuiltinRule()  // Wbudowane reguły
  applyRegexRule()    // Custom regex
  validateRule()      // Walidacja reguł
}
```

**text-processor.ts**
```typescript
class TextProcessor {
  convert()  // Complete pipeline: SRT → TXT
  // Orchestruje SRTParser + RuleEngine
}
```

### `/src/renderer/` - Renderer Process (Frontend)

**App.tsx**
- Root component
- Layout główny
- Integracja Chakra UI

**components/**

```typescript
FileUpload.tsx     // Drag & drop + file picker
RulesPanel.tsx     // Lista reguł z checkboxami
PreviewPanel.tsx   // Split view: before/after
ExportButton.tsx   // Save to file button
```

**store/**

```typescript
rulesStore.ts      // Zustand store dla reguł
  - rules[]
  - addRule()
  - toggleRule()
  - updateRule()
  
fileStore.ts       // Zustand store dla plików
  - currentFile
  - conversionResult
  - isProcessing
  - error
```

**hooks/**

```typescript
useFileHandler.ts  // Business logic dla plików
  - openFile()
  - handleFileDrop()
  - reconvert()
  - saveFile()
```

### `/src/shared/` - Shared Types

**types.ts**
- Interfejsy wspólne dla Main i Renderer
- SRTEntry, Rule, ConversionResult, FileData
- IPC channel names

## 🔄 Flow Danych

### 1. Ładowanie Pliku

```
User Action (drag/click)
  ↓
FileUpload Component
  ↓
useFileHandler.openFile()
  ↓
window.electronAPI.openFile() [Preload]
  ↓
IPC: file:open
  ↓
FileHandler.openFile() [Main]
  ↓
Return FileData
  ↓
fileStore.setCurrentFile()
  ↓
Trigger auto-conversion
```

### 2. Konwersja z Regułami

```
File loaded / Rules toggled
  ↓
useFileHandler.reconvert()
  ↓
window.electronAPI.convert() [Preload]
  ↓
IPC: convert:srt-to-txt
  ↓
TextProcessor.convert() [Main]
  ├─ SRTParser.parse()
  ├─ SRTParser.extractText()
  └─ RuleEngine.applyRules()
      ├─ Sort rules by order
      ├─ Apply each enabled rule
      └─ Return processed text
  ↓
Return ConversionResult
  ↓
fileStore.setConversionResult()
  ↓
PreviewPanel re-renders
```

### 3. Export do TXT

```
User clicks "Export"
  ↓
ExportButton.handleExport()
  ↓
useFileHandler.saveFile()
  ↓
window.electronAPI.saveFile() [Preload]
  ↓
IPC: file:save
  ↓
FileHandler.saveFile() [Main]
  ↓
Show save dialog
  ↓
Write to disk
  ↓
Return saved path
  ↓
Show toast notification
```

## 🔒 Security

### Context Isolation
- Renderer process nie ma bezpośredniego dostępu do Node.js
- Wszystkie operacje przez preload script
- Type-safe API via contextBridge

### IPC Channels
- Whitelist allowed channels
- Validate all inputs
- No eval() or dangerous operations

### File Operations
- Always use dialogs for file paths
- Never execute arbitrary code from files
- Validate file extensions

## 🎨 State Management

### Zustand Stores

**rulesStore** (renderer/store/rulesStore.ts)
```typescript
{
  rules: Rule[],              // Array reguł
  addRule: (rule) => void,    // Dodaj regułę
  updateRule: (id, updates) => void,
  deleteRule: (id) => void,
  toggleRule: (id) => void,   // Enable/disable
  getEnabledRules: () => Rule[]
}
```

**fileStore** (renderer/store/fileStore.ts)
```typescript
{
  currentFile: FileData | null,
  conversionResult: ConversionResult | null,
  isProcessing: boolean,
  error: string | null,
  setCurrentFile: (file) => void,
  setConversionResult: (result) => void,
  reset: () => void
}
```

### React State Flow
1. User action triggers hook function
2. Hook updates Zustand store
3. Store change triggers re-render
4. Components read from store via useStore()

## 🧩 Extensibility Points

### Dodawanie Nowych Reguł

1. **Dodaj definicję w rulesStore.ts:**
```typescript
{
  id: 'my-new-rule',
  name: 'Moja Nowa Reguła',
  type: 'builtin',
  action: 'remove',
  enabled: false,
  order: 6,
}
```

2. **Implementuj logikę w rule-engine.ts:**
```typescript
case 'my-new-rule':
  return lines.filter(line => /* logic */).join('\n');
```

### Dodawanie Nowych Typów Reguł

1. Dodaj typ do `Rule` interface w shared/types.ts
2. Implementuj handler w `RuleEngine.applyRule()`
3. Dodaj UI w `RulesPanel` lub nowym komponencie

### Dodawanie Nowych Formatów

1. Utwórz nowy parser (np. `ass-parser.ts`)
2. Dodaj typ pliku do FileHandler filters
3. Conditionally use parser based on file extension

## 📊 Performance Considerations

### Current Optimizations
- React.memo na componentach nie zmieniających się często
- Zustand (lightweight state management)
- Virtual scrolling dla dużych plików (TODO)
- Debouncing dla live preview (TODO)

### Future Optimizations
- Web Workers dla przetwarzania reguł
- Lazy loading komponentów
- Code splitting
- Memoization dla drogich obliczeń

## 🧪 Testing Strategy

### Unit Tests (Planned)
- SRTParser.parse()
- RuleEngine.applyRules()
- Każda funkcja w TextProcessor

### Integration Tests (Planned)
- Complete conversion flow
- IPC communication
- File operations

### E2E Tests (Planned)
- User workflows
- UI interactions
- Cross-platform compatibility

## 📦 Build & Distribution

### Development
```bash
npm run build        # Compile TS → JS
npm start            # Run Electron
```

### Production
```bash
npm run build        # Full build
npm run package      # Create installer
```

### Electron Builder Config
- Output: `out/`
- Targets: NSIS (installer), Portable
- Assets: Icons, resources
- ASAR: True (package app into archive)

---

**Dla szczegółów implementacji zobacz kod źródłowy.**


