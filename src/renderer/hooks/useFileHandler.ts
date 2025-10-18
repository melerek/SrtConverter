import { useCallback } from 'react';
import { useFileStore } from '../store/fileStore';
import { useRulesStore } from '../store/rulesStore';

export function useFileHandler() {
  const {
    setCurrentFile,
    setConversionResult,
    setIsProcessing,
    setError,
    currentFile,
  } = useFileStore();
  
  const { getEnabledRules } = useRulesStore();
  
  const openFile = useCallback(async () => {
    try {
      setIsProcessing(true);
      setError(null);
      
      if (!window.electronAPI) {
        throw new Error('Electron API nie jest dostępne. Aplikacja nie została poprawnie zainicjalizowana.');
      }
      
      const fileData = await window.electronAPI.openFile();
      
      if (fileData) {
        setCurrentFile(fileData);
        
        // Automatically convert with current rules
        const rules = getEnabledRules();
        const result = await window.electronAPI.convert(fileData.content, rules);
        setConversionResult(result);
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Błąd podczas otwierania pliku');
      console.error('Error opening file:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [setCurrentFile, setConversionResult, setIsProcessing, setError, getEnabledRules]);
  
  const handleFileDrop = useCallback(async (files: File[]) => {
    if (files.length === 0) return;
    
    const file = files[0];
    
    // Check if it's an SRT file
    if (!file.name.endsWith('.srt')) {
      setError('Proszę wybrać plik .srt');
      return;
    }
    
    try {
      setIsProcessing(true);
      setError(null);
      
      if (!window.electronAPI) {
        throw new Error('Electron API nie jest dostępne. Aplikacja nie została poprawnie zainicjalizowana.');
      }
      
      const content = await file.text();
      const fileData = {
        name: file.name,
        path: file.name,
        content,
        size: file.size,
      };
      
      setCurrentFile(fileData);
      
      // Automatically convert
      const rules = getEnabledRules();
      const result = await window.electronAPI.convert(content, rules);
      setConversionResult(result);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Błąd podczas przetwarzania pliku');
      console.error('Error processing dropped file:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [setCurrentFile, setConversionResult, setIsProcessing, setError, getEnabledRules]);
  
  const reconvert = useCallback(async () => {
    if (!currentFile) return;
    
    try {
      setIsProcessing(true);
      setError(null);
      
      if (!window.electronAPI) {
        throw new Error('Electron API nie jest dostępne. Aplikacja nie została poprawnie zainicjalizowana.');
      }
      
      const rules = getEnabledRules();
      const result = await window.electronAPI.convert(currentFile.content, rules);
      setConversionResult(result);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Błąd podczas konwersji');
      console.error('Error reconverting:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [currentFile, setConversionResult, setIsProcessing, setError, getEnabledRules]);
  
  const saveFile = useCallback(async (content: string, fileName: string) => {
    try {
      if (!window.electronAPI) {
        throw new Error('Electron API nie jest dostępne. Aplikacja nie została poprawnie zainicjalizowana.');
      }
      
      const defaultName = fileName.replace('.srt', '.txt');
      const savedPath = await window.electronAPI.saveFile(content, defaultName);
      
      if (savedPath) {
        return savedPath;
      }
      return null;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Błąd podczas zapisywania pliku');
      console.error('Error saving file:', error);
      return null;
    }
  }, [setError]);
  
  return {
    openFile,
    handleFileDrop,
    reconvert,
    saveFile,
  };
}


