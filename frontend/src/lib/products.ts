export interface Product {
  id: string;
  _id?: string;
  title: string;
  category: 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets' | 'Bespoke';
  price: number;
  originalPrice?: number;
  image: string;
  secondaryImage?: string;
  description: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  material: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    _id: '1',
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
    id: '2',
    _id: '2',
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
    id: '3',
    _id: '3',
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
    id: '4',
    _id: '4',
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
    id: '5',
    _id: '5',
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
    id: '6',
    _id: '6',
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
    id: '7',
    _id: '7',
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
    id: '8',
    _id: '8',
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

export const CATEGORIES = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'] as const;
