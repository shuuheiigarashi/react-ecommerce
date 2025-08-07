import React, { useState, useMemo } from 'react';
import {
  Box,
  Grid,
  Heading,
  Input,
  HStack,
  VStack,
  Text,
  Flex,
  Badge,
  Spinner,
} from '@chakra-ui/react';
import ProductCard from '../components/molecules/ProductCard';
import { useProducts, useCategories } from '../hooks/useProducts';

const ProductList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Fetch products and categories from API
  const { data: products = [], isLoading: productsLoading, error: productsError } = useProducts();
  const { data: categories = [] } = useCategories();

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === '' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  if (productsLoading) {
    return (
      <Flex justify="center" align="center" py={16}>
        <VStack gap={4}>
          <Spinner size="xl" color="#2563eb" />
          <Text fontSize="lg" color="#4b5563">Loading products...</Text>
        </VStack>
      </Flex>
    );
  }

  if (productsError) {
    return (
      <Flex justify="center" align="center" py={16}>
        <Box 
          bg="#fef2f2" 
          border="1px solid #fecaca" 
          borderRadius="8px" 
          p={6} 
          maxW="md"
        >
          <VStack align="start" gap={2}>
            <Text fontWeight="bold" color="#dc2626">Error loading products</Text>
            <Text fontSize="sm" color="#991b1b">Please try again later</Text>
          </VStack>
        </Box>
      </Flex>
    );
  }

  return (
    <VStack gap={8} align="stretch">
      <Box>
        <VStack align="start" gap={4}>
          <Heading size="xl" color="#1f2937" fontWeight="bold">
            Discover Amazing Products
          </Heading>
          <Text color="#4b5563" fontSize="lg">
            Find the perfect items for your lifestyle
          </Text>
        </VStack>
        
        <Box 
          bg="white" 
          p={6} 
          borderRadius="16px" 
          boxShadow="0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" 
          border="1px" 
          borderColor="#e2e8f0"
          mt={6}
        >
          <HStack gap={4} align="center">
            <Box flex={1}>
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                size="lg"
                borderRadius="12px"
                border="1px solid #e2e8f0"
                bg="white"
                color="#1f2937"
                fontSize="md"
                px={4}
                py={3}
                _placeholder={{ color: '#9ca3af' }}
                _focus={{ 
                  borderColor: '#3b82f6', 
                  boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
                  outline: 'none'
                }}
                _hover={{ borderColor: '#cbd5e1' }}
                transition="all 0.2s ease"
              />
            </Box>
            
            <select
              value={selectedCategory}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedCategory(e.target.value)}
              style={{ 
                maxWidth: '200px', 
                padding: '12px 16px', 
                borderRadius: '12px', 
                border: '1px solid #e2e8f0',
                backgroundColor: 'white',
                fontSize: '16px',
                outline: 'none',
                color: '#1f2937',
                cursor: 'pointer'
              }}
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </HStack>
          
          {searchTerm || selectedCategory ? (
            <HStack mt={4} gap={2} flexWrap="wrap">
              {searchTerm && (
                <Badge colorScheme="blue" borderRadius="full" px={3} py={1}>
                  Search: "{searchTerm}"
                </Badge>
              )}
              {selectedCategory && (
                <Badge colorScheme="green" borderRadius="full" px={3} py={1}>
                  Category: {selectedCategory}
                </Badge>
              )}
            </HStack>
          ) : null}
        </Box>
      </Box>

      {filteredProducts.length === 0 ? (
        <Flex justify="center" align="center" py={16}>
          <VStack gap={4}>
            <Text fontSize="2xl" color="#6b7280" fontWeight="medium">
              No products found
            </Text>
            <Text color="#9ca3af" textAlign="center">
              Try adjusting your search criteria or browse all categories
            </Text>
          </VStack>
        </Flex>
      ) : (
        <Box>
          <Text fontSize="lg" color="#4b5563" mb={4}>
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          </Text>
          <Grid
            templateColumns={{
              base: '1fr',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)',
            }}
            gap={8}
          >
            {filteredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </Grid>
        </Box>
      )}
    </VStack>
  );
};

export default ProductList; 