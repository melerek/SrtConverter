import { SRTEntry, Rule, ConversionResult } from '../shared/types';
import { SRTParser } from './srt-parser';
import { RuleEngine } from './rule-engine';

export class TextProcessor {
  private parser: SRTParser;
  private ruleEngine: RuleEngine;
  
  constructor() {
    this.parser = new SRTParser();
    this.ruleEngine = new RuleEngine();
  }
  
  /**
   * Complete conversion process from SRT to TXT with rules
   */
  convert(srtContent: string, rules: Rule[]): ConversionResult {
    // Parse SRT
    const entries = this.parser.parse(srtContent);
    
    // Extract text
    const extractedText = this.parser.extractText(entries);
    
    // Apply rules
    const { result, appliedRules, linesRemoved } = this.ruleEngine.applyRules(
      extractedText,
      rules
    );
    
    return {
      originalText: extractedText,
      convertedText: result,
      linesRemoved,
      appliedRules,
    };
  }
  
  /**
   * Parse SRT content
   */
  parseSRT(content: string): SRTEntry[] {
    return this.parser.parse(content);
  }
  
  /**
   * Apply rules to already extracted text
   */
  applyRules(text: string, rules: Rule[]) {
    return this.ruleEngine.applyRules(text, rules);
  }
  
  /**
   * Validate SRT format
   */
  validateSRT(content: string): boolean {
    return this.parser.validate(content);
  }
}


