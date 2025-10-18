import { dialog } from 'electron';
import * as fs from 'fs';
import * as path from 'path';
import { FileData } from '../shared/types';

export class FileHandler {
  /**
   * Open file dialog and read SRT file
   */
  async openFile(): Promise<FileData | null> {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [
        { name: 'SRT Files', extensions: ['srt'] },
        { name: 'All Files', extensions: ['*'] },
      ],
    });
    
    if (result.canceled || result.filePaths.length === 0) {
      return null;
    }
    
    const filePath = result.filePaths[0];
    const content = await fs.promises.readFile(filePath, 'utf-8');
    const stats = await fs.promises.stat(filePath);
    
    return {
      name: path.basename(filePath),
      path: filePath,
      content,
      size: stats.size,
    };
  }
  
  /**
   * Save converted text to file
   */
  async saveFile(content: string, defaultName: string = 'output.txt'): Promise<string | null> {
    const result = await dialog.showSaveDialog({
      defaultPath: defaultName,
      filters: [
        { name: 'Text Files', extensions: ['txt'] },
        { name: 'All Files', extensions: ['*'] },
      ],
    });
    
    if (result.canceled || !result.filePath) {
      return null;
    }
    
    await fs.promises.writeFile(result.filePath, content, 'utf-8');
    return result.filePath;
  }
  
  /**
   * Read file from given path
   */
  async readFile(filePath: string): Promise<string> {
    return fs.promises.readFile(filePath, 'utf-8');
  }
  
  /**
   * Write content to file
   */
  async writeFile(filePath: string, content: string): Promise<void> {
    await fs.promises.writeFile(filePath, content, 'utf-8');
  }
}


