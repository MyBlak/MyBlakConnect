import { db } from './server/db.js';
import { categories, vendors, products } from './shared/schema.js';

async function seedData() {
  console.log('Seeding marketplace data...');
  
  // Seed categories
  const categoryData = [
    { name: 'Fashion & Textiles', slug: 'fashion', description: 'Traditional and contemporary African fashion, textiles, and accessories', icon: '👗' },
    { name: 'Art & Crafts', slug: 'art', description: 'Handcrafted art, sculptures, paintings, and traditional crafts', icon: '🎨' },
    { name: 'Beauty & Wellness', slug: 'beauty', description: 'Natural skincare, cosmetics, and wellness products', icon: '💄' },
    { name: 'Food & Spices', slug: 'food', description: 'Traditional spices, teas, and authentic African foods', icon: '🌶️' },
    { name: 'Home & Decor', slug: 'home', description: 'Furniture, decor, and household items with African influence', icon: '🏠' },
    { name: 'Jewelry & Accessories', slug: 'jewelry', description: 'Traditional and modern jewelry, bags, and accessories', icon: '💍' }
  ];

  try {
    for (const cat of categoryData) {
      await db.insert(categories).values(cat).onConflictDoNothing();
    }
    console.log('Categories seeded successfully');
  } catch (error) {
    console.log('Categories already exist or error:', error.message);
  }

  // Seed sample vendors
  const vendorData = [
    {
      name: 'Amara Okonkwo',
      email: 'amara@kenticraft.com',
      phone: '+234-801-234-5678',
      storeName: 'Kenti Craft',
      storeDescription: 'Authentic Kente cloth and traditional Ghanaian textiles crafted by skilled artisans in Kumasi.',
      storeSlug: 'kenti-craft',
      country: 'Ghana',
      region: 'Ashanti',
      culturalBackground: 'Akan',
      languages: ['English', 'Twi'],
      profileImage: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400',
      storeBanner: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=1200',
      isVerified: true,
      isActive: true
    },
    {
      name: 'Kofi Mensah',
      email: 'kofi@afrisculpture.com',
      phone: '+233-24-567-8901',
      storeName: 'Afri Sculpture',
      storeDescription: 'Contemporary and traditional African wood sculptures and bronze art pieces.',
      storeSlug: 'afri-sculpture',
      country: 'Ghana',
      region: 'Greater Accra',
      culturalBackground: 'Ga',
      languages: ['English', 'Ga'],
      profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      storeBanner: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=1200',
      isVerified: true,
      isActive: true
    },
    {
      name: 'Fatima Diallo',
      email: 'fatima@baobabbeauty.com',
      phone: '+221-77-123-4567',
      storeName: 'Baobab Beauty',
      storeDescription: 'Natural skincare products made from African botanicals and traditional recipes.',
      storeSlug: 'baobab-beauty',
      country: 'Senegal',
      region: 'Dakar',
      culturalBackground: 'Wolof',
      languages: ['French', 'Wolof'],
      profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b898?w=400',
      storeBanner: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200',
      isVerified: true,
      isActive: true
    }
  ];

  try {
    for (const vendor of vendorData) {
      await db.insert(vendors).values(vendor).onConflictDoNothing();
    }
    console.log('Vendors seeded successfully');
  } catch (error) {
    console.log('Vendors already exist or error:', error.message);
  }

  console.log('Marketplace data seeded successfully!');
}

seedData().catch(console.error);
