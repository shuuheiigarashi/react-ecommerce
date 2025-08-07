import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from '../products/schemas/product.schema';

@Injectable()
export class SeedService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async seedProducts() {
    const sampleProducts = [
      {
        name: 'Wireless Bluetooth Headphones',
        description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        category: 'Electronics',
        stock: 50,
        isActive: true,
      },
      {
        name: 'Smart Fitness Watch',
        description: 'Advanced fitness tracker with heart rate monitoring and GPS tracking.',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        category: 'Electronics',
        stock: 30,
        isActive: true,
      },
      {
        name: 'Organic Cotton T-Shirt',
        description: 'Comfortable and eco-friendly cotton t-shirt available in multiple colors.',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        category: 'Clothing',
        stock: 100,
        isActive: true,
      },
      {
        name: 'Leather Crossbody Bag',
        description: 'Stylish leather bag perfect for everyday use with adjustable strap.',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400',
        category: 'Accessories',
        stock: 25,
        isActive: true,
      },
      {
        name: 'Ceramic Coffee Mug Set',
        description: 'Set of 4 beautiful ceramic mugs perfect for your morning coffee.',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400',
        category: 'Home & Garden',
        stock: 75,
        isActive: true,
      },
      {
        name: 'Yoga Mat Premium',
        description: 'Non-slip yoga mat made from eco-friendly materials with carrying strap.',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
        category: 'Sports',
        stock: 40,
        isActive: true,
      },
      {
        name: 'Wireless Charging Pad',
        description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400',
        category: 'Electronics',
        stock: 60,
        isActive: true,
      },
      {
        name: 'Stainless Steel Water Bottle',
        description: 'Insulated water bottle that keeps drinks cold for 24 hours.',
        price: 34.99,
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
        category: 'Sports',
        stock: 80,
        isActive: true,
      },
    ];

    // Clear existing products
    await this.productModel.deleteMany({});

    // Insert sample products
    const createdProducts = await this.productModel.insertMany(sampleProducts);
    
    console.log(`Seeded ${createdProducts.length} products`);
    return createdProducts;
  }
} 