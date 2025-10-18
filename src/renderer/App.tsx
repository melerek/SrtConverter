import React from 'react';
import {
  ChakraProvider,
  Box,
  Container,
  VStack,
  Heading,
  Text,
  Alert,
  AlertIcon,
  AlertDescription,
  HStack,
  IconButton,
  useColorMode,
  useColorModeValue,
} from '@chakra-ui/react';
import { FiMoon, FiSun } from 'react-icons/fi';
import { theme } from './styles/theme';
import { FileUpload } from './components/FileUpload';
import { RulesPanel } from './components/RulesPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { ExportButton } from './components/ExportButton';
import { useFileStore } from './store/fileStore';

const ColorModeToggle: React.FC = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  
  return (
    <IconButton
      aria-label="Toggle color mode"
      icon={colorMode === 'light' ? <FiMoon /> : <FiSun />}
      onClick={toggleColorMode}
      variant="ghost"
      size="lg"
    />
  );
};

const App: React.FC = () => {
  const { error, isProcessing } = useFileStore();
  
  return (
    <ChakraProvider theme={theme}>
      <AppContent error={error} isProcessing={isProcessing} />
    </ChakraProvider>
  );
};

const AppContent: React.FC<{ error: string | null; isProcessing: boolean }> = ({ error, isProcessing }) => {
  const bgColor = useColorModeValue('white', '#1a202c');
  
  return (
      <Box minH="100vh" bg={bgColor} py={8}>
        <Container maxW="container.xl">
          <VStack spacing={8} align="stretch">
            {/* Header */}
            <HStack justify="space-between" align="center">
              <Box>
                <Heading size="xl" mb={2}>
                  SRT → TXT Converter
                </Heading>
                <Text color={useColorModeValue('gray.600', 'gray.400')}>
                  Profesjonalna konwersja napisów z automatycznym filtrowaniem
                </Text>
              </Box>
              <ColorModeToggle />
            </HStack>
            
            {/* Error Alert */}
            {error && (
              <Alert status="error" borderRadius="md">
                <AlertIcon />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            {/* Processing Alert */}
            {isProcessing && (
              <Alert status="info" borderRadius="md">
                <AlertIcon />
                <AlertDescription>Przetwarzanie pliku...</AlertDescription>
              </Alert>
            )}
            
            {/* File Upload */}
            <FileUpload />
            
            {/* Rules Panel */}
            <RulesPanel />
            
            {/* Preview Panel */}
            <PreviewPanel />
            
            {/* Export Button */}
            <ExportButton />
            
            {/* Footer */}
            <Text fontSize="sm" color={useColorModeValue('gray.600', 'gray.400')} textAlign="center" pt={4}>
              v1.0.0 | Przeciągnij plik .srt lub kliknij aby wybrać
            </Text>
          </VStack>
        </Container>
      </Box>
  );
};

export default App;


