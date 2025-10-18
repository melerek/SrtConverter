import { SRTEntry } from '../shared/types';

export class SRTParser {
  /**
   * Parse SRT file content into structured entries
   */
  parse(content: string): SRTEntry[] {
    const entries: SRTEntry[] = [];
    
    // Normalize line endings (Windows \r\n to Unix \n)
    const normalizedContent = content.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    
    // Split by double newlines (separates entries)
    const blocks = normalizedContent.trim().split(/\n\s*\n/);
    
    for (const block of blocks) {
      const lines = block.trim().split('\n');
      
      if (lines.length < 3) continue; // Invalid entry
      
      // First line: index number
      const indexMatch = lines[0].match(/^\d+$/);
      if (!indexMatch) continue;
      
      const index = parseInt(lines[0], 10);
      
      // Second line: timestamp
      const timestampMatch = lines[1].match(/^\d{2}:\d{2}:\d{2},\d{3}\s*-->\s*\d{2}:\d{2}:\d{2},\d{3}$/);
      if (!timestampMatch) continue;
      
      const timestamp = lines[1];
      
      // Remaining lines: subtitle text
      const text = lines.slice(2);
      const rawText = text.join('\n');
      
      entries.push({
        index,
        timestamp,
        text,
        rawText,
      });
    }
    
    return entries;
  }
  
  /**
   * Validate if content is valid SRT format
   */
  validate(content: string): boolean {
    try {
      const entries = this.parse(content);
      return entries.length > 0;
    } catch (error) {
      return false;
    }
  }
  
  /**
   * Extract only text from SRT entries (basic conversion)
   */
  extractText(entries: SRTEntry[]): string {
    return entries
      .map(entry => entry.rawText)
      .filter(text => text.trim().length > 0)
      .join('\n');
  }
}


