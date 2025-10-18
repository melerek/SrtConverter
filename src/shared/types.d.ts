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
export declare const IPC_CHANNELS: {
    readonly OPEN_FILE: "file:open";
    readonly SAVE_FILE: "file:save";
    readonly PARSE_SRT: "srt:parse";
    readonly APPLY_RULES: "rules:apply";
    readonly CONVERT: "convert:srt-to-txt";
};
