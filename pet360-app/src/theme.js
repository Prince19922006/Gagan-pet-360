// Pet360 Luxury Noir Design Tokens
// Primary: Luxury Black | Secondary: Luxury White | Tertiary: Luxury Yellow (Gold)

export const COLORS = {
  // Primary — Luxury Black
  black: '#0A0A0D',
  obsidian: '#121218',
  charcoal: '#1A1A23',
  graphite: '#252532',

  // Secondary — Luxury White
  white: '#FAF9F6',
  pureWhite: '#FFFFFF',
  ivoryMuted: '#C7C5BE',
  silverMuted: '#8E8C84',

  // Tertiary — Luxury Yellow / Champagne Gold
  gold: '#E8C547',
  goldBright: '#F6DA6E',
  goldDeep: '#B89422',
  goldSoft: 'rgba(232, 197, 71, 0.14)',
  goldBorder: 'rgba(232, 197, 71, 0.36)',

  // Semantic accents harmonized with luxury noir
  success: '#3DDC84',
  successSoft: 'rgba(61, 220, 132, 0.14)',
  danger: '#FF6B6B',
  dangerSoft: 'rgba(255, 107, 107, 0.14)',
  border: 'rgba(250, 249, 246, 0.1)',
};

export const CITIES = ['Mumbai', 'Bengaluru', 'Delhi NCR', 'Hyderabad', 'Pune'];

export const FRESH_BOWLS = [
  {
    id: 'bowl-1',
    name: 'Poached Chicken & Pumpkin',
    pet: 'Dog • Sensitive Gut',
    price: 349,
    eta: '24 mins',
    kcal: '420 kcal',
    tag: 'VET CHECKED',
    image: require('../assets/fresh-pet-food-bowls.webp'),
  },
  {
    id: 'bowl-2',
    name: 'Wild Salmon & Flax Shine',
    pet: 'Dog • Coat & Skin',
    price: 399,
    eta: '26 mins',
    kcal: '460 kcal',
    tag: 'BESTSELLER',
    image: require('../assets/hero-pet-delivery.webp'),
  },
  {
    id: 'bowl-3',
    name: 'Hydra-Rich Tuna & Broth Pate',
    pet: 'Cat • Urinary Care',
    price: 299,
    eta: '22 mins',
    kcal: '240 kcal',
    tag: '78% MOISTURE',
    image: require('../assets/fresh-pet-food-bowls.webp'),
  },
  {
    id: 'bowl-4',
    name: 'Weekend Pet Event Treat Box',
    pet: 'Dog & Cat • Park Pack',
    price: 279,
    eta: '28 mins',
    kcal: 'Bone Broth + Cups',
    tag: 'EVENT SPECIAL',
    image: require('../assets/pet-events-community.webp'),
  },
];

export const PET_EVENTS = [
  {
    id: 'evt-1',
    city: 'Mumbai',
    title: 'Bandra Paws & Cold-Brew Brunch',
    date: 'Sun • 9:00 AM',
    venue: 'Carter Road Lawn',
    spots: '148 Pet Parents Going',
    perk: 'Free Pet360 Salmon Tasting',
  },
  {
    id: 'evt-2',
    city: 'Bengaluru',
    title: 'Cubbon Park Puppy Social & Agility',
    date: 'Sat • 7:30 AM',
    venue: 'Cubbon Dog Park',
    spots: '210 Pet Parents Going',
    perk: '30-Min Park Gate Meal Drop',
  },
  {
    id: 'evt-3',
    city: 'Delhi NCR',
    title: 'Gurugram Sunset Pet Fest',
    date: 'Sun • 4:30 PM',
    venue: 'CyberHub Greens',
    spots: '184 Pet Parents Going',
    perk: 'VIP Gold Lounge Access',
  },
  {
    id: 'evt-4',
    city: 'Hyderabad',
    title: 'Jubilee Hills Whiskers & Wellness',
    date: 'Sat • 5:00 PM',
    venue: 'Jubilee Courtyard',
    spots: '92 Pet Parents Going',
    perk: 'Complimentary Cat Hydra Pate',
  },
  {
    id: 'evt-5',
    city: 'Pune',
    title: 'Koregaon Park Bark & Brew',
    date: 'Sun • 8:30 AM',
    venue: 'Lane 7 Garden',
    spots: '126 Pet Parents Going',
    perk: 'Chilled Bone-Broth Bar',
  },
];

export const DUMMY_AUTH = {
  phone: '8076990197',
  otp: '1234',
};
