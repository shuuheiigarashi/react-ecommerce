import { apiClient } from './client';

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductsQueryParams {
  category?: string;
  search?: string;
}

export const productsApi = {
  // Get all products
  getProducts: async (params?: ProductsQueryParams): Promise<Product[]> => {
    const response = await apiClient.get('/products', { params });
    return response.data;
  },

  // Get product by ID
  getProduct: async (id: string): Promise<Product> => {
    const response = await apiClient.get(`/products/${id}`);
    return response.data;
  },

  // Get categories
  getCategories: async (): Promise<string[]> => {
    const response = await apiClient.get('/products/categories');
    return response.data;
  },

  // Create product (admin only)
  createProduct: async (product: Omit<Product, '_id' | 'createdAt' | 'updatedAt'>): Promise<Product> => {
    const response = await apiClient.post('/products', product);
    return response.data;
  },

  // Update product (admin only)
  updateProduct: async (id: string, product: Partial<Product>): Promise<Product> => {
    const response = await apiClient.patch(`/products/${id}`, product);
    return response.data;
  },

  // Delete product (admin only)
  deleteProduct: async (id: string): Promise<void> => {
    await apiClient.delete(`/products/${id}`);
  },
}; 