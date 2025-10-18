import React, { useState } from 'react';
import {
  Button,
  HStack,
  useToast,
  Icon,
} from '@chakra-ui/react';
import { FiDownload, FiCheck } from 'react-icons/fi';
import { useFileStore } from '../store/fileStore';
import { useFileHandler } from '../hooks/useFileHandler';

export const ExportButton: React.FC = () => {
  const { currentFile, conversionResult, isProcessing } = useFileStore();
  const { saveFile } = useFileHandler();
  const [isSaving, setIsSaving] = useState(false);
  const toast = useToast();
  
  const handleExport = async () => {
    if (!conversionResult || !currentFile) return;
    
    try {
      setIsSaving(true);
      const savedPath = await saveFile(
        conversionResult.convertedText,
        currentFile.name
      );
      
      if (savedPath) {
        toast({
          title: 'Plik zapisany',
          description: `Zapisano jako: ${savedPath}`,
          status: 'success',
          duration: 5000,
          isClosable: true,
          position: 'bottom-right',
        });
      }
    } catch (error) {
      toast({
        title: 'Błąd',
        description: 'Nie udało się zapisać pliku',
        status: 'error',
        duration: 5000,
        isClosable: true,
        position: 'bottom-right',
      });
    } finally {
      setIsSaving(false);
    }
  };
  
  const isDisabled = !conversionResult || isProcessing || isSaving;
  
  return (
    <HStack spacing={4} w="full" justify="center">
      <Button
        colorScheme="green"
        size="lg"
        leftIcon={<Icon as={isSaving ? FiCheck : FiDownload} />}
        onClick={handleExport}
        isLoading={isSaving}
        isDisabled={isDisabled}
        w="full"
        maxW="400px"
      >
        {isSaving ? 'Zapisywanie...' : 'Eksportuj do TXT'}
      </Button>
    </HStack>
  );
};


