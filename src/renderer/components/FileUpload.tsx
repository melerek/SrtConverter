import React, { useCallback } from 'react';
import {
  Box,
  VStack,
  Text,
  Button,
  Icon,
  useColorModeValue,
} from '@chakra-ui/react';
import { useDropzone } from 'react-dropzone';
import { FiUpload, FiFile } from 'react-icons/fi';
import { useFileHandler } from '../hooks/useFileHandler';
import { useFileStore } from '../store/fileStore';

export const FileUpload: React.FC = () => {
  const { openFile, handleFileDrop } = useFileHandler();
  const { isProcessing, currentFile } = useFileStore();
  
  const onDrop = useCallback((acceptedFiles: File[]) => {
    handleFileDrop(acceptedFiles);
  }, [handleFileDrop]);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/x-subrip': ['.srt'],
      'text/plain': ['.srt'],
    },
    multiple: false,
    disabled: isProcessing,
  });
  
  const bgColor = useColorModeValue('gray.50', '#2d3748');
  const borderColor = useColorModeValue('gray.300', 'gray.500');
  const activeBorderColor = useColorModeValue('blue.500', 'blue.400');
  const hoverBgColor = useColorModeValue('blue.100', '#374151');
  const textColor = useColorModeValue('gray.700', 'gray.100');
  
  return (
    <Box
      {...getRootProps()}
      p={8}
      borderWidth={2}
      borderStyle="dashed"
      borderColor={isDragActive ? activeBorderColor : borderColor}
      borderRadius="lg"
      bg={isDragActive ? hoverBgColor : bgColor}
      cursor={isProcessing ? 'not-allowed' : 'pointer'}
      transition="all 0.2s"
      _hover={{
        bg: isProcessing ? bgColor : hoverBgColor,
        borderColor: isProcessing ? borderColor : activeBorderColor,
      }}
    >
      <input {...getInputProps()} />
      
      <VStack spacing={4}>
        {currentFile ? (
          <>
            <Icon as={FiFile} boxSize={12} color="green.500" />
            <Text fontSize="lg" fontWeight="medium" color={textColor}>
              {currentFile.name}
            </Text>
            <Text fontSize="sm" color={useColorModeValue('gray.600', 'gray.400')}>
              {(currentFile.size / 1024).toFixed(2)} KB
            </Text>
            <Button
              colorScheme="blue"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                openFile();
              }}
              isLoading={isProcessing}
            >
              Wybierz inny plik
            </Button>
          </>
        ) : (
          <>
            <Icon
              as={FiUpload}
              boxSize={12}
              color={isDragActive ? 'blue.500' : useColorModeValue('gray.400', 'gray.500')}
            />
            <Text fontSize="lg" fontWeight="medium" textAlign="center" color={textColor}>
              {isDragActive
                ? 'Upuść plik tutaj'
                : 'Przeciągnij plik .srt tutaj'}
            </Text>
            <Text fontSize="sm" color={useColorModeValue('gray.600', 'gray.400')}>
              lub
            </Text>
            <Button
              colorScheme="blue"
              onClick={(e) => {
                e.stopPropagation();
                openFile();
              }}
              isLoading={isProcessing}
              leftIcon={<FiFile />}
            >
              Wybierz plik
            </Button>
          </>
        )}
      </VStack>
    </Box>
  );
};


