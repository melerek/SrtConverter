import React from 'react';
import {
  Box,
  Grid,
  GridItem,
  VStack,
  Text,
  Textarea,
  Heading,
  useColorModeValue,
  Badge,
  HStack,
} from '@chakra-ui/react';
import { useFileStore } from '../store/fileStore';

export const PreviewPanel: React.FC = () => {
  const { conversionResult } = useFileStore();
  
  const bgColor = useColorModeValue('white', '#2d3748');
  const borderColor = useColorModeValue('gray.300', 'gray.600');
  const headerBg = useColorModeValue('gray.100', '#374151');
  
  if (!conversionResult) {
    return (
      <Box
        bg={bgColor}
        borderWidth={1}
        borderColor={borderColor}
        borderRadius="lg"
        p={8}
        textAlign="center"
      >
        <Text color={useColorModeValue('gray.600', 'gray.400')}>
          Wczytaj plik .srt aby zobaczyć podgląd konwersji
        </Text>
      </Box>
    );
  }
  
  const originalLines = conversionResult.originalText.split('\n').filter(l => l.trim()).length;
  const convertedLines = conversionResult.convertedText.split('\n').filter(l => l.trim()).length;
  
  return (
    <Box
      bg={bgColor}
      borderWidth={1}
      borderColor={borderColor}
      borderRadius="lg"
      overflow="hidden"
    >
      <Box bg={headerBg} px={4} py={3} borderBottomWidth={1} borderColor={borderColor}>
        <HStack justify="space-between">
          <Heading size="md">Podgląd</Heading>
          <HStack spacing={4}>
            <Badge colorScheme="blue">
              {convertedLines} linii
            </Badge>
            {conversionResult.linesRemoved > 0 && (
              <Badge colorScheme="red">
                Usunięto: {conversionResult.linesRemoved} linii
              </Badge>
            )}
          </HStack>
        </HStack>
      </Box>
      
      <Grid templateColumns="repeat(2, 1fr)" gap={0} h="400px">
        <GridItem borderRightWidth={1} borderColor={borderColor}>
          <VStack align="stretch" h="full" spacing={0}>
            <Box bg={headerBg} px={4} py={2} borderBottomWidth={1} borderColor={borderColor}>
              <Text fontWeight="semibold" fontSize="sm" color={useColorModeValue('gray.700', 'white')}>
                Oryginał (SRT)
              </Text>
            </Box>
            <Textarea
              value={conversionResult.originalText}
              isReadOnly
              h="full"
              borderRadius={0}
              border="none"
              resize="none"
              fontFamily="monospace"
              fontSize="sm"
              p={4}
            />
          </VStack>
        </GridItem>
        
        <GridItem>
          <VStack align="stretch" h="full" spacing={0}>
            <Box bg={headerBg} px={4} py={2} borderBottomWidth={1} borderColor={borderColor}>
              <Text fontWeight="semibold" fontSize="sm" color={useColorModeValue('gray.700', 'white')}>
                Wynik (TXT)
              </Text>
            </Box>
            <Textarea
              value={conversionResult.convertedText}
              isReadOnly
              h="full"
              borderRadius={0}
              border="none"
              resize="none"
              fontFamily="monospace"
              fontSize="sm"
              p={4}
            />
          </VStack>
        </GridItem>
      </Grid>
      
      {conversionResult.appliedRules.length > 0 && (
        <Box bg={headerBg} px={4} py={2} borderTopWidth={1} borderColor={borderColor}>
          <Text fontSize="xs" color={useColorModeValue('gray.600', 'gray.400')}>
            Zastosowano: {conversionResult.appliedRules.join(', ')}
          </Text>
        </Box>
      )}
    </Box>
  );
};


