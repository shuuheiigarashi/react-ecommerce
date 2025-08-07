import React from 'react';
import {
  Box,
  Image,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Badge,
} from '@chakra-ui/react';

import { useCartStore } from '../../stores/cartStore';
import { Product } from '../../api/products';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem({
      id: parseInt(product._id.slice(-6), 16), // Convert MongoDB ObjectId to number
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  return (
    <Box
      bg="white"
      borderRadius="16px"
      boxShadow="0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
      overflow="hidden"
      transition="all 0.3s ease"
      border="1px"
      borderColor="#e2e8f0"
      _hover={{
        transform: 'translateY(-4px)',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        borderColor: '#93c5fd',
      }}
    >
      <Box position="relative">
        <Image
          src={product.image}
          alt={product.name}
          width="100%"
          height="220px"
          objectFit="cover"
          transition="transform 0.3s ease"
          _hover={{ transform: 'scale(1.05)' }}
        />
        <Badge
          position="absolute"
          top={3}
          left={3}
          colorScheme="blue"
          borderRadius="full"
          px={3}
          py={1}
          fontSize="xs"
          fontWeight="bold"
        >
          {product.category}
        </Badge>
      </Box>
      
      <VStack p={6} gap={4} align="stretch">
        <Heading size="md" lineHeight="tight">
          {product.name}
        </Heading>
        
        <Text color="#4b5563" fontSize="sm" lineHeight="relaxed">
          {product.description}
        </Text>
        
        <HStack justify="space-between" align="center" pt={2}>
          <VStack align="start" gap={0}>
            <Text fontSize="2xl" fontWeight="bold" color="#2563eb">
              ${product.price.toFixed(2)}
            </Text>
            <Text fontSize="xs" color="#6b7280">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </Text>
          </VStack>
          
          <Button
            bg="#2563eb"
            color="white"
            size="md"
            onClick={handleAddToCart}
            borderRadius="8px"
            px={6}
            py={2}
            fontWeight="600"
            fontSize="sm"
            border="none"
            cursor="pointer"
            _hover={{ 
              bg: '#1d4ed8',
              transform: 'translateY(-1px)',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
            }}
            _active={{ bg: '#1e40af' }}
            _focus={{ 
              outline: 'none', 
              boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.3)' 
            }}
            transition="all 0.2s ease"
            disabled={product.stock === 0}
          >
            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
};

export default ProductCard; 