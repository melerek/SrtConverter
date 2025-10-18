// Shared types between Main and Renderer processes

export interface SRTEntry {
  index: number;
  timestamp: string;
  text: string[];
  rawText: string;
}

export interface Rule {
  id: string;
  name: string;
  type: 'regex' | 'replace' | 'transform' | 'builtin';
  pattern?: string;
  action: 'remove' | 'replace' | 'transform';
  replacement?: string;
  enabled: boolean;
  order: number;
  description?: string;
}

export interface ConversionResult {
  originalText: string;
  convertedText: string;
  linesRemoved: number;
  appliedRules: string[];
}

export interface FileData {
  name: string;
  path: string;
  content: string;
  size: number;
}

// IPC Channel names
export const IPC_CHANNELS = {
  OPEN_FILE: 'file:open',
  SAVE_FILE: 'file:save',
  PARSE_SRT: 'srt:parse',
  APPLY_RULES: 'rules:apply',
  CONVERT: 'convert:srt-to-txt',
} as const;


