export interface Product {
  id: number;
  name: string;
  category: 'rings' | 'necklaces' | 'bracelets' | 'earrings';
  type: 'solitaire' | 'halo' | 'tennis' | 'pendant' | 'bangle' | 'drop' | 'stud' | 'cluster';
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  colours: { name: string; hex: string }[];
  sizes: string[];
  material: string;
  gemstone: string;
  description: string;
  details: string[];
  badge?: string;
  inStock: boolean;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Eternal Solitaire Ring',
    category: 'rings',
    type: 'solitaire',
    price: 4850,
    image: '/images/ring1.jpg',
    images: ['/images/ring1.jpg', '/images/ring2.jpg'],
    colours: [
      { name: 'Yellow Gold', hex: '#c9a96e' },
      { name: 'White Gold', hex: '#e8e8e8' },
      { name: 'Rose Gold', hex: '#e8a090' },
    ],
    sizes: ['5', '6', '7', '8', '9'],
    material: '18k Yellow Gold',
    gemstone: 'Diamond — 1.5ct Round Brilliant',
    description:
      'A timeless statement of devotion. The Eternal Solitaire Ring is set with a stunning 1.5-carat round brilliant diamond, hand-selected for its exceptional cut, clarity, and colour. The refined band tapers elegantly to cradle the stone in four-prong settings, allowing maximum light to dance through the gem.',
    details: [
      'Centre stone: 1.5ct Round Brilliant Diamond (G colour, VS1 clarity)',
      'Band width: 2.1mm at base',
      'Setting type: Four-prong solitaire',
      'Hallmarked 18k gold',
      'Certificate of authenticity included',
      'Complimentary resizing within 90 days',
    ],
    badge: 'Bestseller',
    inStock: true,
    rating: 4.9,
    reviews: 342,
  },
  {
    id: 2,
    name: 'Persian Garden Necklace',
    category: 'necklaces',
    type: 'pendant',
    price: 3200,
    originalPrice: 3800,
    image: '/images/necklace1.jpg',
    images: ['/images/necklace1.jpg', '/images/necklace2.jpg'],
    colours: [
      { name: 'Yellow Gold', hex: '#c9a96e' },
      { name: 'White Gold', hex: '#e8e8e8' },
    ],
    sizes: ['16"', '18"', '20"'],
    material: '18k Yellow Gold',
    gemstone: 'Diamonds — 0.85ct Total Weight',
    description:
      'Inspired by the intricate geometric patterns of Persian garden architecture, this pendant weaves delicate diamond-set motifs into a breathtaking medallion. Each facet tells the story of centuries of artisanship, reinterpreted for the modern luxury collector.',
    details: [
      'Pendant diameter: 22mm',
      'Chain style: Trace chain',
      'Total diamond weight: 0.85ct (F/G colour, VS clarity)',
      'Lobster clasp closure',
      'Persian arabesque hand-engraved details',
      'Gift box and certificate included',
    ],
    badge: 'Sale',
    inStock: true,
    rating: 4.8,
    reviews: 217,
  },
  {
    id: 3,
    name: 'Lumière Tennis Bracelet',
    category: 'bracelets',
    type: 'tennis',
    price: 6400,
    image: '/images/bracelet1.jpg',
    images: ['/images/bracelet1.jpg', '/images/bracelet2.jpg'],
    colours: [
      { name: 'White Gold', hex: '#e8e8e8' },
      { name: 'Yellow Gold', hex: '#c9a96e' },
      { name: 'Rose Gold', hex: '#e8a090' },
    ],
    sizes: ['6.5"', '7"', '7.5"', '8"'],
    material: '18k White Gold',
    gemstone: 'Diamonds — 5.0ct Total Weight',
    description:
      'The Lumière Tennis Bracelet is an icon of understated luxury. Forty individually set round brilliant diamonds cascade along a flexible link structure, allowing the bracelet to conform perfectly to your wrist while capturing light from every angle.',
    details: [
      '40 round brilliant diamonds, 5.0ct total',
      'Diamond colour: G–H, Clarity: VS1–VS2',
      'Box clasp with safety catch',
      'Bracelet length: available in 4 sizes',
      'Each diamond individually polished',
      'International warranty included',
    ],
    badge: 'New Arrival',
    inStock: true,
    rating: 5.0,
    reviews: 89,
  },
  {
    id: 4,
    name: 'Isfahan Drop Earrings',
    category: 'earrings',
    type: 'drop',
    price: 2750,
    image: '/images/earring1.jpg',
    images: ['/images/earring1.jpg', '/images/ring1.jpg'],
    colours: [
      { name: 'Rose Gold', hex: '#e8a090' },
      { name: 'Yellow Gold', hex: '#c9a96e' },
    ],
    sizes: ['One Size'],
    material: '18k Rose Gold',
    gemstone: 'Pear Diamond — 0.9ct each',
    description:
      'Named after the jewel of Persian architecture, the Isfahan Drop Earrings suspend a pear-shaped diamond from a delicate pavé-set bail. The movement of the stone against the skin creates a captivating interplay of light that is unmistakably Zarrin.',
    details: [
      'Drop length: 28mm',
      'Centre stone: 0.9ct pear diamond per ear',
      'Pavé bail: 0.12ct total diamond weight',
      'Post and butterfly fastening',
      'Colour: F–G, Clarity: VS1',
      'Presented in signature Zarrin box',
    ],
    inStock: true,
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 5,
    name: 'Azure Halo Ring',
    category: 'rings',
    type: 'halo',
    price: 5600,
    image: '/images/ring2.jpg',
    images: ['/images/ring2.jpg', '/images/ring1.jpg'],
    colours: [
      { name: 'White Gold', hex: '#e8e8e8' },
      { name: 'Platinum', hex: '#d0d0d8' },
    ],
    sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8'],
    material: '18k White Gold & Platinum',
    gemstone: 'Blue Sapphire — 2.0ct with Diamond Halo',
    description:
      'The Azure Halo Ring centres a vivid cornflower blue sapphire of exceptional origin, encircled by a dazzling halo of round brilliant diamonds. A split-shank band adds architectural dimension, making this ring as striking from the side as from above.',
    details: [
      'Centre sapphire: 2.0ct, natural, no heat treatment',
      'Halo diamonds: 0.45ct total, F colour, VVS clarity',
      'Band: Split-shank pavé diamonds',
      'Total diamond weight: 0.75ct',
      'Gemological certificate included',
      'Handcrafted in our London atelier',
    ],
    badge: 'Exclusive',
    inStock: true,
    rating: 4.9,
    reviews: 74,
  },
  {
    id: 6,
    name: 'Shiraz Emerald Necklace',
    category: 'necklaces',
    type: 'pendant',
    price: 7800,
    image: '/images/necklace2.jpg',
    images: ['/images/necklace2.jpg', '/images/necklace1.jpg'],
    colours: [
      { name: 'Yellow Gold', hex: '#c9a96e' },
    ],
    sizes: ['16"', '18"', '20"', '22"'],
    material: '18k Yellow Gold',
    gemstone: 'Colombian Emerald — 3.2ct with Diamonds',
    description:
      'The Shiraz Emerald Necklace is our most celebrated creation — a deep green Colombian emerald of museum quality, cradled in hand-crafted gold work inspired by the lattice windows of Shiraz palaces. The surrounding diamond frame amplifies the emerald vivid colour.',
    details: [
      'Emerald: 3.2ct Colombian, natural (minor oil treatment only)',
      'Surrounding diamonds: 1.1ct total, G colour, VS clarity',
      'Pendant dimensions: 30mm × 22mm',
      'Wheat chain with lobster clasp',
      'AGL gemological certificate for emerald',
      'Comes with Zarrin archival gift box',
    ],
    badge: 'Limited Edition',
    inStock: true,
    rating: 5.0,
    reviews: 28,
  },
  {
    id: 7,
    name: 'Zomorrod Bangle',
    category: 'bracelets',
    type: 'bangle',
    price: 3950,
    image: '/images/bracelet2.jpg',
    images: ['/images/bracelet2.jpg', '/images/bracelet1.jpg'],
    colours: [
      { name: 'Yellow Gold', hex: '#c9a96e' },
      { name: 'Rose Gold', hex: '#e8a090' },
    ],
    sizes: ['Small (55mm)', 'Medium (60mm)', 'Large (65mm)'],
    material: '18k Yellow Gold',
    gemstone: 'Diamond Accents — 0.40ct Total',
    description:
      'Zomorrod — the Persian word for emerald — captures the spirit of ornate artistry in a wearable everyday luxury. This solid gold bangle features hand-engraved Persian arabesque motifs along its outer face, punctuated by brilliant-cut diamond accents that catch the light with every gesture.',
    details: [
      'Bangle width: 8mm',
      'Profile: D-shaped (flat inner, rounded outer)',
      'Diamond accent total: 0.40ct, G/H colour, VS clarity',
      'Hand-engraved arabesque pattern',
      'Interior hallmarked 18k gold',
      'Secure hinged opening with box clasp',
    ],
    inStock: true,
    rating: 4.8,
    reviews: 113,
  },
  {
    id: 8,
    name: 'Celestia Stud Earrings',
    category: 'earrings',
    type: 'stud',
    price: 1850,
    image: '/images/earring1.jpg',
    images: ['/images/earring1.jpg'],
    colours: [
      { name: 'White Gold', hex: '#e8e8e8' },
      { name: 'Yellow Gold', hex: '#c9a96e' },
      { name: 'Rose Gold', hex: '#e8a090' },
    ],
    sizes: ['One Size'],
    material: '18k White Gold',
    gemstone: 'Diamond — 0.5ct each (1.0ct total)',
    description:
      'The Celestia Stud Earrings distil perfection into its simplest form. Each stud holds a single round brilliant diamond of half a carat, set in a minimal four-claw basket that allows the stone to float above the ear, capturing and dispersing light with effortless elegance.',
    details: [
      'Diamond per ear: 0.50ct round brilliant',
      'Total diamond weight: 1.00ct',
      'Colour: G, Clarity: VS2',
      'Post with screw-back fastening',
      'GIA certificate for each stone',
      'Comes as a matched pair',
    ],
    badge: 'Bestseller',
    inStock: true,
    rating: 4.9,
    reviews: 401,
  },
];

export type CartItem = {
  product: Product;
  quantity: number;
  selectedColour: string;
  selectedSize: string;
};
