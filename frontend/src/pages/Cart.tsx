import React from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Button,
  Image,
  IconButton,
  Input,
  Flex,
  Badge,
} from '@chakra-ui/react';

import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../stores/cartStore';

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();

  const handleQuantityChange = (id: number, quantity: number) => {
    updateQuantity(id, quantity);
  };

  const handleRemoveItem = (id: number) => {
    removeItem(id);
  };

  const handleCheckout = () => {
    // ここでチェックアウト処理を実装
  };

  const handleClearCart = () => {
    clearCart();
  };

  if (items.length === 0) {
    return (
      <VStack gap={8} py={16} align="center">
        <Box textAlign="center">
          <Text fontSize="6xl" mb={4}>🛒</Text>
          <Heading size="xl" mb={4} color="#374151">
            Your Cart is Empty
          </Heading>
          <Text color="#6b7280" fontSize="lg" mb={8}>
            Looks like you haven't added any items to your cart yet.
          </Text>
          <Button
            bg="#2563eb"
            color="white"
            size="lg"
            onClick={() => navigate('/')}
            borderRadius="8px"
            px={8}
            py={4}
            fontSize="lg"
            fontWeight="600"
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
          >
            Start Shopping
          </Button>
        </Box>
      </VStack>
    );
  }

  return (
    <VStack gap={8} align="stretch">
      <Box>
        <HStack justify="space-between" align="center" mb={6}>
          <VStack align="start" gap={1}>
            <Heading size="xl" color="#1f2937">
              Shopping Cart
            </Heading>
            <Text color="#4b5563">
              {items.length} item{items.length !== 1 ? 's' : ''} in your cart
            </Text>
          </VStack>
          <Button
            border="1px solid #dc2626"
            color="#dc2626"
            size="sm"
            onClick={handleClearCart}
            borderRadius="8px"
            px={4}
            py={2}
            fontSize="sm"
            fontWeight="500"
            bg="transparent"
            cursor="pointer"
            _hover={{ 
              bg: '#fef2f2',
              borderColor: '#b91c1c'
            }}
            _focus={{ 
              outline: 'none', 
              boxShadow: '0 0 0 3px rgba(220, 38, 38, 0.1)' 
            }}
            transition="all 0.2s ease"
          >
            Clear Cart
          </Button>
        </HStack>
      </Box>

      <VStack gap={4} align="stretch">
        {items.map((item) => (
          <Box
            key={item.id}
            bg="white"
            p={6}
            borderRadius="16px"
            boxShadow="0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
            border="1px"
            borderColor="#e2e8f0"
            transition="all 0.2s ease"
            _hover={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
          >
            <HStack gap={6} align="center">
              <Image
                src={item.image}
                alt={item.name}
                boxSize="100px"
                objectFit="cover"
                borderRadius="12px"
                border="1px"
                borderColor="#e2e8f0"
              />
              
              <VStack flex={1} align="start" gap={2}>
                <Heading size="md" lineHeight="tight">{item.name}</Heading>
                <Text color="#2563eb" fontWeight="bold" fontSize="lg">
                  ${item.price.toFixed(2)}
                </Text>
                <Badge colorScheme="blue" borderRadius="full" px={3} py={1}>
                  In Stock
                </Badge>
              </VStack>
              
              <VStack gap={3} align="center">
                <Text fontSize="sm" color="#6b7280" fontWeight="medium">
                  Quantity
                </Text>
                <Input
                  size="md"
                  type="number"
                  min={1}
                  max={99}
                  value={item.quantity}
                  onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
                  width="100px"
                  textAlign="center"
                  borderRadius="full"
                  borderColor="#e2e8f0"
                  _focus={{ borderColor: '#3b82f6' }}
                />
                
                <Text fontSize="lg" fontWeight="bold" color="#059669">
                  ${(item.price * item.quantity).toFixed(2)}
                </Text>
              </VStack>
              
              <IconButton
                aria-label="Remove item"
                color="#dc2626"
                size="lg"
                onClick={() => handleRemoveItem(item.id)}
                borderRadius="8px"
                bg="transparent"
                border="1px solid transparent"
                cursor="pointer"
                _hover={{ 
                  bg: '#fef2f2',
                  borderColor: '#fecaca'
                }}
                _focus={{ 
                  outline: 'none', 
                  boxShadow: '0 0 0 3px rgba(220, 38, 38, 0.1)' 
                }}
                transition="all 0.2s ease"
              >
                🗑️
              </IconButton>
            </HStack>
          </Box>
        ))}
      </VStack>

      <Box 
        bg="white" 
        p={8} 
        borderRadius="16px" 
        boxShadow="0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" 
        border="1px" 
        borderColor="#e2e8f0"
      >
        <VStack gap={6} align="stretch">
          <Heading size="md" color="#374151" mb={2}>
            Order Summary
          </Heading>
          
          <VStack gap={4} align="stretch">
            <HStack justify="space-between">
              <Text fontSize="lg" color="#4b5563">Subtotal:</Text>
              <Text fontSize="lg" fontWeight="bold">
                ${getTotal().toFixed(2)}
              </Text>
            </HStack>
            
            <HStack justify="space-between">
              <Text fontSize="lg" color="#4b5563">Shipping:</Text>
              <Text fontSize="lg" color="#059669" fontWeight="semibold">Free</Text>
            </HStack>
            
            <HStack justify="space-between">
              <Text fontSize="lg" color="#4b5563">Tax:</Text>
              <Text fontSize="lg" fontWeight="bold">
                ${(getTotal() * 0.08).toFixed(2)}
              </Text>
            </HStack>
          </VStack>
          
          <Box borderTop="2px" borderColor="#e5e7eb" my={4} />
          
          <HStack justify="space-between">
            <Text fontSize="2xl" fontWeight="bold" color="#1f2937">Total:</Text>
            <Text fontSize="2xl" fontWeight="bold" color="#2563eb">
              ${(getTotal() * 1.08).toFixed(2)}
            </Text>
          </HStack>
          
          <Flex gap={4} mt={4}>
            <Button
              flex={1}
              border="1px solid #e2e8f0"
              color="#4b5563"
              onClick={() => navigate('/')}
              size="lg"
              borderRadius="8px"
              px={6}
              py={3}
              fontSize="md"
              fontWeight="500"
              bg="transparent"
              cursor="pointer"
              _hover={{ 
                bg: '#f9fafb',
                borderColor: '#cbd5e1'
              }}
              _focus={{ 
                outline: 'none', 
                boxShadow: '0 0 0 3px rgba(226, 232, 240, 0.3)' 
              }}
              transition="all 0.2s ease"
            >
              Continue Shopping
            </Button>
            
            <Button
              flex={1}
              bg="#2563eb"
              color="white"
              size="lg"
              onClick={handleCheckout}
              borderRadius="8px"
              fontWeight="600"
              px={6}
              py={3}
              fontSize="md"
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
            >
              Proceed to Checkout
            </Button>
          </Flex>
        </VStack>
      </Box>
    </VStack>
  );
};

export default Cart; 