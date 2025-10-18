import { Rule } from '../shared/types';

export class RuleEngine {
  /**
   * Apply all enabled rules to text
   */
  applyRules(text: string, rules: Rule[]): { result: string; appliedRules: string[]; linesRemoved: number } {
    const enabledRules = rules
      .filter(rule => rule.enabled)
      .sort((a, b) => a.order - b.order);
    
    let result = text;
    const appliedRules: string[] = [];
    const originalLines = text.split('\n').length;
    
    for (const rule of enabledRules) {
      try {
        const processed = this.applyRule(result, rule);
        if (processed !== result) {
          result = processed;
          appliedRules.push(rule.name);
        }
      } catch (error) {
        console.error(`Error applying rule "${rule.name}":`, error);
      }
    }
    
    const finalLines = result.split('\n').filter(line => line.trim().length > 0).length;
    const linesRemoved = originalLines - finalLines;
    
    return { result, appliedRules, linesRemoved };
  }
  
  /**
   * Apply a single rule to text
   */
  private applyRule(text: string, rule: Rule): string {
    switch (rule.type) {
      case 'builtin':
        return this.applyBuiltinRule(text, rule);
      
      case 'regex':
        return this.applyRegexRule(text, rule);
      
      case 'replace':
        return this.applyReplaceRule(text, rule);
      
      case 'transform':
        return this.applyTransformRule(text, rule);
      
      default:
        return text;
    }
  }
  
  /**
   * Apply built-in rules
   */
  private applyBuiltinRule(text: string, rule: Rule): string {
    const lines = text.split('\n');
    
    switch (rule.id) {
      case 'remove-lines-starting-with-digit':
        // Remove lines that start with a digit
        return lines
          .filter(line => !/^\d/.test(line.trim()))
          .join('\n');
      
      case 'remove-timestamps':
        // Remove SRT timestamp lines (00:00:00,000 --> 00:00:00,000)
        return lines
          .filter(line => !/^\d{2}:\d{2}:\d{2},\d{3}\s*-->\s*\d{2}:\d{2}:\d{2},\d{3}$/.test(line.trim()))
          .join('\n');
      
      case 'remove-sequence-numbers':
        // Remove lines that are just numbers (SRT sequence numbers)
        return lines
          .filter(line => !/^\d+$/.test(line.trim()))
          .join('\n');
      
      case 'remove-empty-lines':
        // Remove empty or whitespace-only lines
        return lines
          .filter(line => line.trim().length > 0)
          .join('\n');
      
      case 'remove-html-tags':
        // Remove HTML tags like <i>, <b>, etc.
        return lines
          .map(line => line.replace(/<[^>]*>/g, ''))
          .join('\n');
      
      default:
        return text;
    }
  }
  
  /**
   * Apply regex-based rule
   */
  private applyRegexRule(text: string, rule: Rule): string {
    if (!rule.pattern) return text;
    
    try {
      const regex = new RegExp(rule.pattern, 'gm');
      
      if (rule.action === 'remove') {
        const lines = text.split('\n');
        return lines.filter(line => !regex.test(line)).join('\n');
      } else if (rule.action === 'replace' && rule.replacement !== undefined) {
        return text.replace(regex, rule.replacement);
      }
      
      return text;
    } catch (error) {
      console.error('Invalid regex pattern:', rule.pattern);
      return text;
    }
  }
  
  /**
   * Apply simple replace rule
   */
  private applyReplaceRule(text: string, rule: Rule): string {
    if (!rule.pattern || rule.replacement === undefined) return text;
    
    return text.split(rule.pattern).join(rule.replacement);
  }
  
  /**
   * Apply transformation rule
   */
  private applyTransformRule(text: string, rule: Rule): string {
    // Can be extended with various transformations
    return text;
  }
  
  /**
   * Validate if a rule is properly configured
   */
  validateRule(rule: Rule): { valid: boolean; error?: string } {
    if (!rule.name || rule.name.trim().length === 0) {
      return { valid: false, error: 'Rule name is required' };
    }
    
    if (rule.type === 'regex' && rule.pattern) {
      try {
        new RegExp(rule.pattern);
      } catch (error) {
        return { valid: false, error: 'Invalid regex pattern' };
      }
    }
    
    if (rule.action === 'replace' && rule.replacement === undefined) {
      return { valid: false, error: 'Replacement value is required for replace action' };
    }
    
    return { valid: true };
  }
}


