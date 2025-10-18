import React from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Checkbox,
  Tooltip,
  Icon,
  Heading,
  useColorModeValue,
} from '@chakra-ui/react';
import { FiInfo } from 'react-icons/fi';
import { useRulesStore } from '../store/rulesStore';
import { useFileHandler } from '../hooks/useFileHandler';
import { useFileStore } from '../store/fileStore';

export const RulesPanel: React.FC = () => {
  const { rules, toggleRule } = useRulesStore();
  const { reconvert } = useFileHandler();
  const { currentFile } = useFileStore();
  
  const bgColor = useColorModeValue('gray.50', '#2d3748');
  const borderColor = useColorModeValue('gray.300', 'gray.600');
  
  const handleToggle = async (ruleId: string) => {
    toggleRule(ruleId);
    
    // Auto-reconvert if file is loaded
    if (currentFile) {
      // Small delay to ensure store is updated
      setTimeout(() => reconvert(), 10);
    }
  };
  
  return (
    <Box
      bg={bgColor}
      borderWidth={1}
      borderColor={borderColor}
      borderRadius="lg"
      p={6}
    >
      <Heading size="md" mb={4}>
        Aktywne Reguły
      </Heading>
      
      <VStack align="stretch" spacing={3}>
        {rules.map((rule) => (
          <HStack key={rule.id} spacing={3} align="flex-start">
            <Checkbox
              isChecked={rule.enabled}
              onChange={() => handleToggle(rule.id)}
              colorScheme="blue"
              size="lg"
              mt={0.5}
            />
            
            <VStack align="stretch" spacing={0} flex={1}>
              <Text fontWeight="medium" color={useColorModeValue('gray.800', 'white')}>{rule.name}</Text>
              {rule.description && (
                <Text fontSize="sm" color={useColorModeValue('gray.600', 'gray.400')}>
                  {rule.description}
                </Text>
              )}
            </VStack>
            
            {rule.description && (
              <Tooltip label={rule.description} placement="left">
                <Box>
                  <Icon as={FiInfo} color="gray.400" boxSize={4} />
                </Box>
              </Tooltip>
            )}
          </HStack>
        ))}
      </VStack>
      
      {rules.filter((r) => r.enabled).length === 0 && (
        <Text fontSize="sm" color={useColorModeValue('gray.600', 'gray.400')} mt={4} textAlign="center">
          Brak aktywnych reguł - tekst zostanie skopiowany bez zmian
        </Text>
      )}
    </Box>
  );
};


