import { create } from 'zustand';
import { FileData, ConversionResult } from '../../shared/types';

interface FileStore {
  currentFile: FileData | null;
  conversionResult: ConversionResult | null;
  isProcessing: boolean;
  error: string | null;
  
  setCurrentFile: (file: FileData | null) => void;
  setConversionResult: (result: ConversionResult | null) => void;
  setIsProcessing: (processing: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useFileStore = create<FileStore>((set) => ({
  currentFile: null,
  conversionResult: null,
  isProcessing: false,
  error: null,
  
  setCurrentFile: (file) => set({ currentFile: file, error: null }),
  setConversionResult: (result) => set({ conversionResult: result }),
  setIsProcessing: (processing) => set({ isProcessing: processing }),
  setError: (error) => set({ error }),
  reset: () =>
    set({
      currentFile: null,
      conversionResult: null,
      isProcessing: false,
      error: null,
    }),
}));


