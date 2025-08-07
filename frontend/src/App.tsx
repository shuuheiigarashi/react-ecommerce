import React from 'react';
import { ChakraProvider, Box, Container, createSystem } from '@chakra-ui/react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import Header from './components/organisms/Header';
import ProductList from './pages/ProductList';
import Cart from './pages/Cart';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  const system = createSystem();
  
  return (
    <QueryClientProvider client={queryClient}>
      <ChakraProvider value={system}>
        <Router>
          <Box minH="100vh" bg="gray.50">
            <Header />
            <Container maxW="container.xl" py={8}>
              <Routes>
                <Route path="/" element={<ProductList />} />
                <Route path="/cart" element={<Cart />} />
              </Routes>
            </Container>
          </Box>
        </Router>
      </ChakraProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
