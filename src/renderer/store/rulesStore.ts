import { create } from 'zustand';
import { Rule } from '../../shared/types';

interface RulesStore {
  rules: Rule[];
  addRule: (rule: Rule) => void;
  updateRule: (id: string, updates: Partial<Rule>) => void;
  deleteRule: (id: string) => void;
  toggleRule: (id: string) => void;
  reorderRules: (startIndex: number, endIndex: number) => void;
  getEnabledRules: () => Rule[];
}

// Default built-in rules
const defaultRules: Rule[] = [
  {
    id: 'remove-sequence-numbers',
    name: 'Usuń numery sekwencji',
    type: 'builtin',
    action: 'remove',
    enabled: true,
    order: 0,
    description: 'Usuwa numery linii napisów (1, 2, 3, ...)',
  },
  {
    id: 'remove-timestamps',
    name: 'Usuń znaczniki czasu',
    type: 'builtin',
    action: 'remove',
    enabled: true,
    order: 1,
    description: 'Usuwa znaczniki czasu (00:00:00,000 --> 00:00:00,000)',
  },
  {
    id: 'remove-lines-starting-with-digit',
    name: 'Usuń linie zaczynające się od cyfry',
    type: 'builtin',
    action: 'remove',
    enabled: true,
    order: 2,
    description: 'Usuwa wszystkie linie tekstu które zaczynają się od cyfry',
  },
  {
    id: 'remove-empty-lines',
    name: 'Usuń puste linie',
    type: 'builtin',
    action: 'remove',
    enabled: false,
    order: 3,
    description: 'Usuwa puste linie i linie zawierające tylko białe znaki',
  },
  {
    id: 'remove-html-tags',
    name: 'Usuń tagi HTML',
    type: 'builtin',
    action: 'remove',
    enabled: false,
    order: 4,
    description: 'Usuwa tagi HTML jak <i>, <b>, <u> itp.',
  },
];

export const useRulesStore = create<RulesStore>((set, get) => ({
  rules: defaultRules,
  
  addRule: (rule) =>
    set((state) => ({
      rules: [...state.rules, rule],
    })),
  
  updateRule: (id, updates) =>
    set((state) => ({
      rules: state.rules.map((rule) =>
        rule.id === id ? { ...rule, ...updates } : rule
      ),
    })),
  
  deleteRule: (id) =>
    set((state) => ({
      rules: state.rules.filter((rule) => rule.id !== id),
    })),
  
  toggleRule: (id) =>
    set((state) => ({
      rules: state.rules.map((rule) =>
        rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
      ),
    })),
  
  reorderRules: (startIndex, endIndex) =>
    set((state) => {
      const result = Array.from(state.rules);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      
      // Update order numbers
      return {
        rules: result.map((rule, index) => ({ ...rule, order: index })),
      };
    }),
  
  getEnabledRules: () => get().rules.filter((rule) => rule.enabled),
}));


