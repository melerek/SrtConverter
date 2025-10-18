import { ipcMain } from 'electron';
import { IPC_CHANNELS, Rule } from '../shared/types';
import { FileHandler } from './file-handler';
import { TextProcessor } from './text-processor';

const fileHandler = new FileHandler();
const textProcessor = new TextProcessor();

export function setupIpcHandlers() {
  // Open file dialog
  ipcMain.handle(IPC_CHANNELS.OPEN_FILE, async () => {
    try {
      return await fileHandler.openFile();
    } catch (error) {
      console.error('Error opening file:', error);
      throw error;
    }
  });
  
  // Save file dialog
  ipcMain.handle(IPC_CHANNELS.SAVE_FILE, async (_, content: string, defaultName: string) => {
    try {
      return await fileHandler.saveFile(content, defaultName);
    } catch (error) {
      console.error('Error saving file:', error);
      throw error;
    }
  });
  
  // Parse SRT content
  ipcMain.handle(IPC_CHANNELS.PARSE_SRT, async (_, content: string) => {
    try {
      return textProcessor.parseSRT(content);
    } catch (error) {
      console.error('Error parsing SRT:', error);
      throw error;
    }
  });
  
  // Apply rules to text
  ipcMain.handle(IPC_CHANNELS.APPLY_RULES, async (_, text: string, rules: Rule[]) => {
    try {
      return textProcessor.applyRules(text, rules);
    } catch (error) {
      console.error('Error applying rules:', error);
      throw error;
    }
  });
  
  // Complete conversion
  ipcMain.handle(IPC_CHANNELS.CONVERT, async (_, content: string, rules: Rule[]) => {
    try {
      return textProcessor.convert(content, rules);
    } catch (error) {
      console.error('Error converting:', error);
      throw error;
    }
  });
}


