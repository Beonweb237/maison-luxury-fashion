export interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'women' | 'men' | 'accessories';
  price: number;
  salePrice?: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  images: string[];
  description: string;
  details: string[];
  isNew?: boolean;
  isSale?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'blazer-noir',
    name: 'Blazer Noir',
    category: 'women',
    price: 1280,
    colors: [{ name: 'Black', hex: '#0A0A0A' }, { name: 'Navy', hex: '#1B2A4A' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: ['/product-1.jpg', '/model-wearing-1.jpg', '/model-wearing-2.jpg'],
    description: 'A timeless tailored blazer crafted from premium Italian wool. Features a single-breasted silhouette with notched lapels, gold-tone buttons, and a flawless drape that defines sophistication.',
    details: ['100% Italian Wool', 'Single-breasted with notch lapels', 'Gold-tone hardware', 'Fully lined in silk', 'Dry clean only', 'Made in Italy'],
    isNew: true,
  },
  {
    id: '2',
    slug: 'silk-blouse',
    name: 'Silk Blouse',
    category: 'women',
    price: 680,
    colors: [{ name: 'Cream', hex: '#F5F0E8' }, { name: 'Black', hex: '#0A0A0A' }, { name: 'Blush', hex: '#E8C4C0' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: ['/product-2.jpg'],
    description: 'An elegant silk blouse with delicate gold button detailing. The fluid silhouette and lustrous fabric make this piece a versatile essential for day-to-night styling.',
    details: ['100% Mulberry Silk', 'Gold-tone button front', 'Relaxed fit', 'French seams', 'Dry clean only', 'Made in France'],
  },
  {
    id: '3',
    slug: 'cashmere-overcoat',
    name: 'Cashmere Overcoat',
    category: 'men',
    price: 2400,
    colors: [{ name: 'Navy', hex: '#1B2A4A' }, { name: 'Charcoal', hex: '#3A3A3A' }, { name: 'Camel', hex: '#C4A265' }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: ['/product-3.jpg'],
    description: 'The ultimate winter investment piece. This double-faced cashmere overcoat offers unparalleled warmth and a refined silhouette that elevates any ensemble.',
    details: ['100% Mongolian Cashmere', 'Double-faced construction', 'Notch lapels', 'Welt pockets', 'Professional dry clean', 'Made in Italy'],
    isNew: true,
  },
  {
    id: '4',
    slug: 'chain-bracelet',
    name: 'Chain Bracelet',
    category: 'accessories',
    price: 420,
    colors: [{ name: 'Gold', hex: '#C9A96E' }, { name: 'Silver', hex: '#C0C0C0' }],
    sizes: ['S', 'M', 'L'],
    images: ['/product-4.jpg'],
    description: 'A bold chain-link bracelet in 18k gold-plated brass. Each link is polished by hand to achieve a mirror-like finish that catches the light beautifully.',
    details: ['18k Gold-plated brass', 'Hand-polished finish', 'Lobster clasp closure', 'Length: 19cm (M)', 'Avoid contact with water', 'Made in France'],
  },
  {
    id: '5',
    slug: 'cognac-tote',
    name: 'Cognac Tote',
    category: 'accessories',
    price: 1850,
    colors: [{ name: 'Cognac', hex: '#8B5E3C' }, { name: 'Black', hex: '#0A0A0A' }],
    sizes: ['One Size'],
    images: ['/product-5.jpg'],
    description: 'A structured leather tote in rich cognac brown. Handcrafted by artisans using full-grain leather that develops a beautiful patina over time.',
    details: ['Full-grain Italian leather', 'Hand-stitched handles', 'Gold-tone hardware', 'Interior zip pocket', 'Dimensions: 35 x 28 x 14cm', 'Made in Italy'],
  },
  {
    id: '6',
    slug: 'pleated-midi-skirt',
    name: 'Pleated Midi Skirt',
    category: 'women',
    price: 560,
    salePrice: 420,
    colors: [{ name: 'Charcoal', hex: '#4A4A4A' }, { name: 'Black', hex: '#0A0A0A' }],
    sizes: ['XS', 'S', 'M', 'L'],
    images: ['/product-6.jpg'],
    description: 'A flowing pleated midi skirt that moves with grace. The accordion pleats maintain their shape wear after wear, creating effortless elegance.',
    details: ['Recycled polyester blend', 'Permanent accordion pleats', 'Elastic waistband', 'Midi length', 'Machine wash cold', 'Made in Portugal'],
    isSale: true,
  },
  {
    id: '7',
    slug: 'poplin-shirt',
    name: 'Poplin Shirt',
    category: 'men',
    price: 340,
    colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Light Blue', hex: '#D4E4F0' }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: ['/product-7.jpg'],
    description: 'A crisp cotton poplin shirt with a modern tailored fit. The classic design features mother-of-pearl buttons and a structured collar for a polished finish.',
    details: ['100% Egyptian Cotton', 'Mother-of-pearl buttons', 'Structured collar', 'Tailored fit', 'Machine wash warm', 'Made in Portugal'],
  },
  {
    id: '8',
    slug: 'ankle-boots',
    name: 'Ankle Boots',
    category: 'women',
    price: 780,
    colors: [{ name: 'Black', hex: '#0A0A0A' }, { name: 'Cognac', hex: '#8B5E3C' }],
    sizes: ['36', '37', '38', '39', '40', '41'],
    images: ['/product-8.jpg'],
    description: 'Black leather ankle boots with a distinctive gold block heel. The sleek silhouette and premium construction make these a wardrobe staple.',
    details: ['Calf leather upper', 'Leather lining', 'Gold-tone block heel', 'Side zip closure', 'Heel height: 7cm', 'Made in Italy'],
  },
  {
    id: '9',
    slug: 'wool-trousers',
    name: 'Wool Trousers',
    category: 'men',
    price: 520,
    colors: [{ name: 'Charcoal', hex: '#3A3A3A' }, { name: 'Navy', hex: '#1B2A4A' }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: ['/product-7.jpg'],
    description: 'Refined wool trousers with a straight-leg cut. The Super 120s wool offers a soft hand-feel and natural stretch for all-day comfort.',
    details: ['Super 120s Wool', 'Straight-leg cut', 'Pressed crease', 'Hidden hook closure', 'Dry clean only', 'Made in Italy'],
  },
  {
    id: '10',
    slug: 'silk-scarf',
    name: 'Silk Scarf',
    category: 'accessories',
    price: 290,
    colors: [{ name: 'Multi', hex: '#C9A96E' }],
    sizes: ['One Size'],
    images: ['/product-4.jpg'],
    description: 'A hand-rolled silk scarf featuring an exclusive print inspired by Italian architecture. The versatile size works as a neck scarf, hair accessory, or bag accent.',
    details: ['100% Silk twill', 'Hand-rolled edges', 'Exclusive print', '90 x 90cm', 'Dry clean only', 'Made in France'],
    isNew: true,
  },
  {
    id: '11',
    slug: 'cashmere-sweater',
    name: 'Cashmere Sweater',
    category: 'men',
    price: 890,
    colors: [{ name: 'Grey', hex: '#9A9A9A' }, { name: 'Navy', hex: '#1B2A4A' }, { name: 'Camel', hex: '#C4A265' }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: ['/product-3.jpg'],
    description: 'A luxuriously soft cashmere crewneck sweater. Lightweight yet warm, this piece epitomizes understated luxury with its impeccable fit and hand-feel.',
    details: ['100% Inner Mongolian Cashmere', '12-gauge knit', 'Ribbed collar and cuffs', 'Regular fit', 'Hand wash or dry clean', 'Made in Scotland'],
  },
  {
    id: '12',
    slug: 'gold-earrings',
    name: 'Gold Earrings',
    category: 'accessories',
    price: 350,
    colors: [{ name: 'Gold', hex: '#C9A96E' }],
    sizes: ['One Size'],
    images: ['/product-4.jpg'],
    description: 'Minimalist gold hoop earrings with a modern architectural twist. The hollow construction ensures lightweight comfort for everyday wear.',
    details: ['18k Gold-plated sterling silver', 'Hollow construction', 'Butterfly back closure', 'Diameter: 2.5cm', 'Avoid contact with perfume', 'Made in Italy'],
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(p => p.slug === slug);
};

export const getRelatedProducts = (product: Product, count: number = 4): Product[] => {
  return products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, count);
};
