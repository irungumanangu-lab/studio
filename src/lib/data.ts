import { PlaceHolderImages } from "./placeholder-images";

export interface Service {
  id: string;
  name: string;
  valuePromise: string;
  startingPrice: number;
  whatsIncluded: string[];
  pricing: {
    vehicleType: string;
    price: number;
  }[];
  image: {
    id: string;
    url: string;
    hint: string;
  };
}

export interface Review {
  id: string;
  author: string;
  avatarId: string;
  rating: number;
  comment: string;
  date: string;
  serviceId: string;
}

export interface LoyaltyLedgerEntry {
  id: string;
  date: string;
  description: string;
  points: number;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  reason: string;
  type: 'bonus' | 'discount' | 'upgrade';
}

export interface User {
  isGuest: boolean;
  name: string;
  email: string;
  avatarUrl?: string;
  loyalty: {
    points: number;
    lifetimeSpend: number;
    tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
    nextTierSpend: number;
    lastVisit: string;
    ledger: LoyaltyLedgerEntry[];
  };
}

const getImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  return { id, url: img?.imageUrl ?? '', hint: img?.imageHint ?? '' };
};

export const services: Service[] = [
  {
    id: 'steam-wash',
    name: 'Steam Wash',
    valuePromise: 'A deep, sanitized clean using high-pressure steam.',
    startingPrice: 1500,
    whatsIncluded: ['Exterior Steam Wash', 'Interior Steam Sanitization', 'Wheel & Tire Steam Clean', 'Window Cleaning'],
    pricing: [
      { vehicleType: 'Saloon / Hatchback', price: 1500 },
      { vehicleType: 'SUV / Mid-size', price: 2000 },
      { vehicleType: 'Van / Large SUV', price: 2500 },
    ],
    image: getImage('service-steam-wash'),
  },
  {
    id: 'interior-detailing',
    name: 'Full Interior Detailing',
    valuePromise: 'Restore your car’s interior to its former glory.',
    startingPrice: 5000,
    whatsIncluded: ['Deep Vacuuming', 'Upholstery & Carpet Shampooing', 'Leather Cleaning & Conditioning', 'Dashboard & Console Polishing', 'Odor Elimination'],
    pricing: [
      { vehicleType: 'Saloon / Hatchback', price: 5000 },
      { vehicleType: 'SUV / Mid-size', price: 6500 },
      { vehicleType: 'Van / Large SUV', price: 8000 },
    ],
    image: getImage('service-interior'),
  },
  {
    id: 'ceramic-coating',
    name: 'Ceramic Coating',
    valuePromise: 'Long-lasting protection and an unbeatable glossy finish.',
    startingPrice: 25000,
    whatsIncluded: ['Full Exterior Decontamination', 'Single-Stage Paint Correction', '9H Ceramic Coating Application (2-year)', 'Curing Process'],
    pricing: [
      { vehicleType: 'Saloon / Hatchback', price: 25000 },
      { vehicleType: 'SUV / Mid-size', price: 30000 },
      { vehicleType: 'Van / Large SUV', price: 35000 },
    ],
    image: getImage('service-ceramic'),
  },
  {
    id: 'paint-correction',
    name: 'Paint Correction',
    valuePromise: 'Remove swirls, scratches, and imperfections from your paint.',
    startingPrice: 10000,
    whatsIncluded: ['Clay Bar Treatment', 'Multi-Stage Compound & Polish', 'Paint Sealant Application'],
    pricing: [
      { vehicleType: 'Saloon / Hatchback', price: 10000 },
      { vehicleType: 'SUV / Mid-size', price: 12000 },
      { vehicleType: 'Van / Large SUV', price: 15000 },
    ],
    image: getImage('service-paint'),
  },
  {
    id: 'maintenance-wash',
    name: 'Maintenance Wash',
    valuePromise: 'The perfect wash to maintain that just-detailed look.',
    startingPrice: 1000,
    whatsIncluded: ['Gentle Hand Wash', 'Interior Wipe-down & Vacuum', 'Tire Dressing'],
    pricing: [
      { vehicleType: 'Saloon / Hatchback', price: 1000 },
      { vehicleType: 'SUV / Mid-size', price: 1200 },
      { vehicleType: 'Van / Large SUV', price: 1500 },
    ],
    image: getImage('service-maintenance'),
  },
  {
    id: 'premium-package',
    name: 'The Elite Package',
    valuePromise: 'The ultimate detailing experience for your vehicle.',
    startingPrice: 18000,
    whatsIncluded: ['Steam Wash', 'Full Interior Detailing', 'Single-Stage Paint Correction', 'Engine Bay Cleaning'],
     pricing: [
      { vehicleType: 'Saloon / Hatchback', price: 18000 },
      { vehicleType: 'SUV / Mid-size', price: 22000 },
      { vehicleType: 'Van / Large SUV', price: 26000 },
    ],
    image: getImage('service-premium'),
  },
];

export const reviews: Review[] = [
    { id: '1', author: 'Jane Doe', avatarId: 'review-avatar-1', rating: 5, comment: 'Absolutely phenomenal service! My car looks newer than when I bought it. The ceramic coating is worth every penny.', date: '2 weeks ago', serviceId: 'ceramic-coating' },
    { id: '2', author: 'John Smith', avatarId: 'review-avatar-2', rating: 5, comment: 'The interior detailing was incredible. They removed stains I thought were permanent. Highly recommend Tarz Elite.', date: '1 month ago', serviceId: 'interior-detailing' },
    { id: '3', author: 'Peter Jones', avatarId: 'review-avatar-3', rating: 4, comment: 'Great steam wash, very thorough. The staff was professional and friendly. Will be back for sure.', date: '3 days ago', serviceId: 'steam-wash' },
    { id: '4', author: 'Alice Williams', avatarId: 'review-avatar-1', rating: 5, comment: 'I got the Elite Package and was blown away. The attention to detail is second to none. My car is gleaming!', date: '1 week ago', serviceId: 'premium-package' },
    { id: '5', author: 'Sam Brown', avatarId: 'review-avatar-2', rating: 5, comment: 'The paint correction they performed was magical. All the swirl marks are gone.', date: '3 weeks ago', serviceId: 'paint-correction' },
];

export const guestUser: User = {
  isGuest: true,
  name: 'Guest',
  email: '',
  loyalty: {
    points: 0,
    lifetimeSpend: 0,
    tier: 'Bronze',
    nextTierSpend: 5000,
    lastVisit: '',
    ledger: [],
  },
};

export const sampleUser: User = {
  isGuest: false,
  name: 'Alex Kariuki',
  email: 'alex.k@email.com',
  avatarUrl: PlaceHolderImages.find(p => p.id === 'review-avatar-3')?.imageUrl,
  loyalty: {
    points: 1250,
    lifetimeSpend: 25000,
    tier: 'Silver',
    nextTierSpend: 50000,
    lastVisit: '2024-04-15',
    ledger: [
      { id: 'l1', date: '2024-04-15', description: 'The Elite Package', points: 90 },
      { id: 'l2', date: '2024-03-20', description: 'Redeemed for Bonus Wash', points: -500 },
      { id: 'l3', date: '2024-03-10', description: 'Interior Detailing', points: 250 },
      { id: 'l4', date: '2024-02-01', description: 'Welcome Bonus', points: 100 },
    ],
  },
};

export const offers: Offer[] = [
    {
        id: 'o1',
        title: '20% Off Your Next Steam Wash',
        description: 'Get a 20% discount on any Steam Wash service. Perfect for a seasonal refresh!',
        reason: 'Because you haven\'t had a steam wash in a while.',
        type: 'discount',
    },
    {
        id: 'o2',
        title: 'Free Upgrade to Interior Detailing',
        description: 'Book a Maintenance Wash and get a free upgrade to a full Interior Detailing service.',
        reason: 'You are just one step away from the Gold tier!',
        type: 'upgrade',
    }
]

export const redeemOptions = [
    { points: 500, value: 500, title: 'Ksh 500 Bonus Wash' },
    { points: 1000, value: 1000, title: 'Ksh 1000 Bonus Wash' },
    { points: 2500, value: 2500, title: 'Ksh 2500 Bonus Wash' },
];
