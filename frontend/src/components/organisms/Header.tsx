import React from 'react';
import {
  Box,
  Flex,
  Heading,
  Button,
  IconButton,
  Badge,
  Text,
} from '@chakra-ui/react';

import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../../stores/cartStore';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const cartItems = useCartStore((state) => state.items);

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <Box
      as="header"
      bg="white"
      borderBottom="1px"
      borderColor="#e2e8f0"
      position="sticky"
      top={0}
      zIndex={10}
      boxShadow="0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)"
    >
      <Flex
        maxW="1200px"
        mx="auto"
        px={6}
        py={4}
        align="center"
        justify="space-between"
      >
        <Link to="/">
          <Heading size="lg" color="#2563eb" fontWeight="bold">
            🛍️ E-Commerce
          </Heading>
        </Link>

        <Flex align="center" gap={4}>
          <Button 
            onClick={() => navigate('/')}
            color="#4b5563"
            px={6}
            py={2}
            fontSize="md"
            fontWeight="500"
            bg="transparent"
            border="1px solid transparent"
            borderRadius="8px"
            cursor="pointer"
            _hover={{ 
              bg: '#f8fafc', 
              color: '#2563eb',
              borderColor: '#dbeafe'
            }}
            _focus={{ 
              outline: 'none', 
              boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.1)' 
            }}
            transition="all 0.2s ease"
          >
            Products
          </Button>
          
          <Box position="relative">
            <IconButton
              aria-label="Cart"
              onClick={() => navigate('/cart')}
              size="lg"
              color="#4b5563"
              bg="transparent"
              border="1px solid transparent"
              borderRadius="8px"
              cursor="pointer"
              _hover={{ 
                bg: '#f8fafc',
                borderColor: '#dbeafe'
              }}
              _focus={{ 
                outline: 'none', 
                boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.1)' 
              }}
              transition="all 0.2s ease"
            >
              <Box position="relative">
                <Text fontSize="xl">🛒</Text>
                {cartItemCount > 0 && (
                  <Badge
                    bg="#ef4444"
                    color="white"
                    position="absolute"
                    top="-8px"
                    right="-8px"
                    borderRadius="full"
                    fontSize="xs"
                    minW="20px"
                    h="20px"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontWeight="bold"
                  >
                    {cartItemCount}
                  </Badge>
                )}
              </Box>
            </IconButton>
          </Box>

          <IconButton
            aria-label="User menu"
            size="lg"
            color="#4b5563"
            bg="transparent"
            border="1px solid transparent"
            borderRadius="8px"
            cursor="pointer"
            _hover={{ 
              bg: '#f8fafc',
              borderColor: '#dbeafe'
            }}
            _focus={{ 
              outline: 'none', 
              boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.1)' 
            }}
            transition="all 0.2s ease"
          >
            <Text fontSize="xl">👤</Text>
          </IconButton>
        </Flex>
      </Flex>
    </Box>
  );
};

export default Header; 