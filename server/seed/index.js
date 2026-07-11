import dotenv from 'dotenv';
dotenv.config();
import connectDB from '../config/db.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

const seedData = async () => {
  await connectDB();
  await Category.deleteMany();
  await Product.deleteMany();
  await User.deleteMany();

  const admin = await User.create({ name: 'Admin User', email: 'admin@clickcart.com', password: 'password123', role: 'admin' });
  const categories = await Category.insertMany([
    { name: 'Audio', slug: 'audio', description: 'Premium audio devices' },
    { name: 'Wearables', slug: 'wearables', description: 'Smart wearables' },
    { name: 'Travel', slug: 'travel', description: 'Travel-friendly accessories' }
  ]);

  await Product.insertMany([
    {
      name: 'Aura Headphones',
      slug: 'aura-headphones',
      description: 'Immersive sound for work and play.',
      price: 1299,
      comparePrice: 1599,
      stock: 10,
      category: categories[0]._id,
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80'],
      rating: 4.8,
      isFeatured: true
    },
    {
      name: 'Luna Smart Watch',
      slug: 'luna-smart-watch',
      description: 'Elegant health tracking on your wrist.',
      price: 2499,
      comparePrice: 2999,
      stock: 5,
      category: categories[1]._id,
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80'],
      rating: 4.7,
      isFeatured: true
    },
    {
      name: 'Nova Backpack',
      slug: 'nova-backpack',
      description: 'A sleek backpack for everyday adventures.',
      price: 899,
      comparePrice: 1199,
      stock: 12,
      category: categories[2]._id,
      images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'],
      rating: 4.5,
      isFeatured: true
    }
  ]);

  console.log('Seed data created for', admin.name);
  process.exit(0);
};

seedData().catch((error) => {
  console.error(error);
  process.exit(1);
});
