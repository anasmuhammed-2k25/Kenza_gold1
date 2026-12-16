import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';
import Product from './models/Product.js';
import User from './models/User.js';

// Configure public DNS servers to resolve MongoDB Atlas SRV records reliably (fixes querySrv ECONNREFUSED)
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (err) {
  console.warn('⚠️ Could not set custom DNS servers:', err.message);
}

dotenv.config();

const products = [
  {
    title: 'The Empire Solitaire Diamond Ring',
    category: 'Rings',
    price: 3450,
    originalPrice: 3800,
    image: '/ornament-solitaire-ring.png',
    secondaryImage: '/banner-ring.png',
    description: 'Hand-cut 2.5 carat brilliant solitaire diamond set in an 18K solid yellow gold tapered band. Worn by haute couture icons worldwide.',
    rating: 5,
    reviewsCount: 38,
    inStock: true,
    material: '18K Yellow Gold & Solitaire Diamond',
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    title: 'Aethel Pavilion Emerald Pendant',
    category: 'Necklaces',
    price: 2890,
    originalPrice: 3200,
    image: '/ornament-emerald-pendant.png',
    secondaryImage: '/luxury-elegance.png',
    description: 'Suspended Colombian emerald surrounded by a micro-pave halo of conflict-free diamonds on a fine 18K solid gold chain.',
    rating: 5,
    reviewsCount: 24,
    inStock: true,
    material: '18K Yellow Gold, Emerald & Diamonds',
    isBestSeller: true,
  },
  {
    title: 'Celeste Diamond Drop Earrings',
    category: 'Earrings',
    price: 1950,
    image: '/ornament-diamond-earrings.png',
    secondaryImage: '/banner-earrings.png',
    description: 'Architectural drop earrings featuring cascade-cut baguette diamonds, designed to catch light with every movement.',
    rating: 4.9,
    reviewsCount: 19,
    inStock: true,
    material: '18K White Gold & Baguette Diamonds',
    isNewArrival: true,
  },
  {
    title: 'Verona Sculptural Gold Cuff',
    category: 'Bracelets',
    price: 4200,
    originalPrice: 4600,
    image: '/ornament-gold-cuff.png',
    secondaryImage: '/split-image.png',
    description: 'Substantial 18K gold open cuff bracelet with fluid hand-finished satin texture, crafted in limited annual editions.',
    rating: 5,
    reviewsCount: 15,
    inStock: true,
    material: '18K Solid Recycled Yellow Gold',
    isBestSeller: true,
  },
  {
    title: 'Aura Pear-Cut Sapphire Ring',
    category: 'Rings',
    price: 3100,
    image: '/atelier-jewelry-masterpiece.png',
    secondaryImage: '/ornament-solitaire-ring.png',
    description: 'Deep Ceylon blue pear-cut sapphire flanked by triangular shield diamonds in a low-profile basket setting.',
    rating: 4.8,
    reviewsCount: 22,
    inStock: true,
    material: '18K Yellow Gold & Royal Blue Sapphire',
  },
  {
    title: 'Lumiere Diamond Choker Necklace',
    category: 'Necklaces',
    price: 5800,
    originalPrice: 6200,
    image: '/premium-model-jewelry.png',
    secondaryImage: '/collection-model-dark.png',
    description: 'Seamless line choker set with 5.5 carats of round brilliant diamonds in invisible gold prongs for continuous brilliance.',
    rating: 5,
    reviewsCount: 31,
    inStock: true,
    material: '18K Yellow Gold & Brilliant Diamonds',
    isBestSeller: true,
  },
  {
    title: 'Aurelia Vintage Diamond Band',
    category: 'Rings',
    price: 2400,
    image: '/banner-ring.png',
    secondaryImage: '/atelier-jewelry-masterpiece.png',
    description: 'Art Deco inspired eternity band featuring alternate marquise and round brilliant diamonds set in milgrain yellow gold.',
    rating: 4.9,
    reviewsCount: 27,
    inStock: true,
    material: '18K Yellow Gold & Marquise Diamonds',
    isNewArrival: true,
  },
  {
    title: 'Seraphina Pearl & Diamond Earrings',
    category: 'Earrings',
    price: 1650,
    image: '/banner-earrings.png',
    secondaryImage: '/ornament-diamond-earrings.png',
    description: 'Lustrous South Sea cultured white pearls suspended from diamond-encrusted gold huggie hoops.',
    rating: 4.7,
    reviewsCount: 14,
    inStock: true,
    material: '18K Gold, South Sea Pearl & Diamonds',
  }
];

const seedDB = async () => {
  const uri = process.env.MONGO_URI;
  let conn;

  try {
    if (!uri || uri.includes('CLUSTER_NAME')) {
      console.warn('⚠️ MONGO_URI in .env contains placeholder "CLUSTER_NAME".');
      console.log('Attempting fallback to local MongoDB (mongodb://127.0.0.1:27017/kenza_gold)...');
      conn = await mongoose.connect('mongodb://127.0.0.1:27017/kenza_gold');
    } else {
      conn = await mongoose.connect(uri);
    }
    
    console.log(`✅ MongoDB Connected to host: ${conn.connection.host}`);

    // Seed Products
    await Product.deleteMany();
    const createdProducts = await Product.insertMany(products);
    console.log(`✨ Successfully seeded ${createdProducts.length} luxury products into MongoDB.`);

    // Seed Default Users (Admin & Customer)
    await User.deleteMany();
    const adminUser = new User({
      name: 'Kenza Gold Admin',
      email: 'admin@kenzagold.com',
      password: 'adminpassword123',
      role: 'admin',
    });
    await adminUser.save();

    const sampleUser = new User({
      name: 'Luxury Client',
      email: 'client@kenzagold.com',
      password: 'clientpassword123',
      role: 'user',
    });
    await sampleUser.save();

    console.log('👤 Default Admin user created: admin@kenzagold.com / adminpassword123');
    console.log('👤 Default Client user created: client@kenzagold.com / clientpassword123');

    console.log('\n🎉 Data seeding completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Database Seeding Error:', err.message);
    process.exit(1);
  }
};

seedDB();
