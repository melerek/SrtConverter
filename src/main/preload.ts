import { contextBridge, ipcRenderer } from 'electron';

// Define IPC channels directly to avoid module resolution issues in preload context
const IPC_CHANNELS = {
  OPEN_FILE: 'file:open',
  SAVE_FILE: 'file:save',
  PARSE_SRT: 'srt:parse',
  APPLY_RULES: 'rules:apply',
  CONVERT: 'convert:srt-to-txt',
};

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  openFile: () => ipcRenderer.invoke(IPC_CHANNELS.OPEN_FILE),
  saveFile: (content: string, defaultName: string) =>
    ipcRenderer.invoke(IPC_CHANNELS.SAVE_FILE, content, defaultName),
  parseSRT: (content: string) =>
    ipcRenderer.invoke(IPC_CHANNELS.PARSE_SRT, content),
  applyRules: (text: string, rules: any[]) =>
    ipcRenderer.invoke(IPC_CHANNELS.APPLY_RULES, text, rules),
  convert: (content: string, rules: any[]) =>
    ipcRenderer.invoke(IPC_CHANNELS.CONVERT, content, rules),
});

// Type definition for TypeScript
declare global {
  interface Window {
    electronAPI: {
      openFile: () => Promise<any>;
      saveFile: (content: string, defaultName: string) => Promise<string | null>;
      parseSRT: (content: string) => Promise<any>;
      applyRules: (text: string, rules: any[]) => Promise<any>;
      convert: (content: string, rules: any[]) => Promise<any>;
    };
  }
}


