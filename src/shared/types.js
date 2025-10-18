"use strict";
// Shared types between Main and Renderer processes
Object.defineProperty(exports, "__esModule", { value: true });
exports.IPC_CHANNELS = void 0;
// IPC Channel names
exports.IPC_CHANNELS = {
    OPEN_FILE: 'file:open',
    SAVE_FILE: 'file:save',
    PARSE_SRT: 'srt:parse',
    APPLY_RULES: 'rules:apply',
    CONVERT: 'convert:srt-to-txt',
};
