export const PRODUCTS = [
  {
    id: 1,
    name: 'Cedar Glow Serum',
    category: 'Serums',
    price: 450000,
    size: '30ml',
    badge: 'NEW',
    badgeColor: 'bg-purple',
    description: 'Luxurious anti-aging serum with Lebanese cedar extract, rich in antioxidants and vitamin C.',
    img: 'https://khanalsaboun.net/wp-content/uploads/2023/12/Body-Oil-Cedar-wood-Gold.webp',
    icon: 'bi-droplet'
  },
  {
    id: 2,
    name: 'Jasmine Night Cream',
    category: 'Creams',
    price: 380000,
    size: '50ml',
    badge: null,
    description: 'Overnight rejuvenation with Lebanese jasmine flowers, shea butter, and vitamin E.',
    img: 'https://static.beautytocare.com/media/catalog/product/z/i/ziaja-jasmine-anti-wrinkle-night-cream-50ml.jpg',
    icon: 'bi-moon-stars'
  },
  {
    id: 3,
    name: 'Pomegranate Face Mask',
    category: 'Masks',
    price: 280000,
    size: '100ml',
    badge: null,
    description: 'Detoxifying clay mask with Lebanese pomegranate extract and natural minerals.',
    img: 'https://api.daburinternational.com/wp-content/uploads/2023/11/6291069712421-Face-Mask-Main.jpg',
    icon: 'bi-cup'
  },
  {
    id: 4,
    name: 'Olive Oil Cleanser',
    category: 'Cleansers',
    price: 220000,
    size: '150ml',
    badge: null,
    description: 'Gentle daily cleanser with Koura olive oil and lavender essential oil.',
    img: 'https://phreya.com/cdn/shop/files/05361-01.webp?v=1699877515',
    icon: 'bi-droplet-half'
  },
  {
    id: 5,
    name: 'Rose Water Toner',
    category: 'Toners',
    price: 180000,
    size: '200ml',
    badge: 'BESTSELLER',
    badgeColor: 'bg-warning text-dark',
    description: 'Balancing toner with Lebanese rose petals and aloe vera for hydrated skin.',
    img: 'https://phreya.com/cdn/shop/files/micellarwaterclassiccleanserallskintypessensitiveskintravelminisize100ml.jpg?v=1712665531',
    icon: 'bi-flower1'
  },
  {
    id: 6,
    name: 'Thyme Acne Treatment',
    category: 'Serums',
    price: 320000,
    size: '15ml',
    badge: null,
    description: 'Natural acne treatment with Lebanese thyme, tea tree oil, and salicylic acid.',
    img: 'https://phreya.com/cdn/shop/files/05191-01.webp?v=1763713538',
    icon: 'bi-capsule'
  },
  {
    id: 7,
    name: 'Orange Blossom Eye Cream',
    category: 'Creams',
    price: 420000,
    size: '20ml',
    badge: null,
    description: 'Revitalizing eye cream with Lebanese orange blossom and caffeine for dark circles.',
    img: 'https://static.wixstatic.com/media/b53285_abf1a2a84c0a42e38d05ec2b98995b7d~mv2.png/v1/fill/w_520,h_694,al_c,lg_1,q_90,enc_avif,quality_auto/b53285_abf1a2a84c0a42e38d05ec2b98995b7d~mv2.png',
    icon: 'bi-eye'
  },
  {
    id: 8,
    name: 'Lavender Body Lotion',
    category: 'Creams',
    price: 260000,
    size: '250ml',
    badge: null,
    description: 'Moisturizing body lotion with Lebanese lavender and almond oil for soft skin.',
    img: 'https://phreya.com/cdn/shop/files/VAR_0110.jpg?v=1740402900',
    icon: 'bi-jar'
  },
  {
    id: 9,
    name: 'Dead Sea Mineral Mask',
    category: 'Masks',
    price: 550000,
    size: '75ml',
    badge: 'LIMITED',
    badgeColor: 'bg-danger',
    description: 'Premium mineral mask with Dead Sea mud and Lebanese herbs for deep cleansing.',
    img: 'https://fattalbeauty.com/cdn/shop/files/261819_1aa1a632-9065-4b1b-a413-5e83c57aa0e8.png?v=1691604855&width=713',
    icon: 'bi-cup-fill'
  }
];

export const CATEGORIES = ['All', 'Serums', 'Creams', 'Masks', 'Cleansers', 'Toners'];

export const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under LBP 250,000', min: 0, max: 250000 },
  { label: 'LBP 250,000 – 400,000', min: 250000, max: 400000 },
  { label: 'Over LBP 400,000', min: 400000, max: Infinity }
];
