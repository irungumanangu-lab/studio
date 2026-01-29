import { PlaceHolderImages } from "./placeholder-images";

export interface Service {
  id: string;
  name: string;
  valuePromise: string;
  startingPrice: number;
  whatsIncluded: string[];
  pricing: {
    item: string;
    price: number;
  }[];
  pricingUnit?: string;
  image: {
    id: string;
    url: string;
    hint: string;
  };
  isSignature?: boolean;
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
  relatedVisitId?: string;
  points: number; // Can be positive (earned) or negative (redeemed)
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  reason: string;
  type: 'bonus' | 'discount' | 'upgrade';
  expiresAt: string;
}

export interface User {
  isGuest: boolean;
  name: string;
  email: string;
  avatarUrl?: string;
  loyalty: {
    loyaltyValue: number; // Current redeemable value. 1 point = 1 Ksh
    lifetimeSpend: number;
    tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
    nextTierSpend: number;
    lastVisit: string;
    ledger: LoyaltyLedgerEntry[];
  };
}

const getImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  return { id, url: img?.imageUrl ?? 'https://placehold.co/600x400/0B1A2A/E6C36A', hint: img?.imageHint ?? 'placeholder' };
};

export const services: Service[] = [
  {
    id: 'steam-wash',
    name: 'Steam Wash',
    valuePromise: 'A deep, sanitized clean using high-pressure steam for delicate fabrics.',
    startingPrice: 800,
    isSignature: true,
    whatsIncluded: ['Gentle on fabrics', 'Kills 99.9% of germs & bacteria', 'Removes odors', 'Eco-friendly'],
    pricing: [
      { item: 'Suit (2-piece)', price: 800 },
      { item: 'Dress (Standard)', price: 900 },
      { item: 'Gown (Evening)', price: 1500 },
      { item: 'Coat / Jacket', price: 700 },
    ],
    pricingUnit: 'Garment',
    image: getImage('service-steam-clean'),
  },
  {
    id: 'wash-and-dry',
    name: 'Wash & Dry',
    valuePromise: 'Perfect for your everyday laundry needs, priced by weight.',
    startingPrice: 250,
    whatsIncluded: ['Professional washing', 'Tumble drying', 'Neat folding', 'Standard detergent'],
    pricing: [
      { item: 'Per Kilogram (kg)', price: 250 },
    ],
    pricingUnit: 'Weight',
    image: getImage('service-wash-dry'),
  },
  {
    id: 'ironing',
    name: 'Ironing',
    valuePromise: 'Crisp, professional ironing for a sharp look every time.',
    startingPrice: 100,
    whatsIncluded: ['Professional steam ironing', 'Hanger or fold options', 'Garment protection'],
    pricing: [
      { item: 'Shirt / Blouse', price: 100 },
      { item: 'Trousers / Skirt', price: 100 },
      { item: 'Suit (2-piece)', price: 250 },
      { item: 'Bed Sheet', price: 200 },
    ],
    pricingUnit: 'Item',
    image: getImage('service-ironing'),
  },
  {
    id: 'garments-and-household',
    name: 'Garments & Household',
    valuePromise: 'Specialized care for your valuable garments and large household items.',
    startingPrice: 1200,
    whatsIncluded: ['Item-specific cleaning process', 'Stain treatment', 'Professional finishing'],
    pricing: [
        { item: 'Duvet / Comforter', price: 1500 },
        { item: 'Curtains (per panel)', price: 1200 },
        { item: 'Carpet (Small)', price: 2000 },
        { item: 'Wedding Gown', price: 5000 },
    ],
    pricingUnit: 'Item',
    image: getImage('service-household'),
  },
  {
    id: 'household-combos',
    name: 'Household Combos',
    valuePromise: 'Bundle and save on cleaning for your household essentials.',
    startingPrice: 2500,
    whatsIncluded: ['Combined cleaning of listed items', 'Savings over individual pricing', 'Convenient one-stop-shop'],
    pricing: [
        { item: '2 Duvets Special', price: 2500 },
        { item: 'Bedding Bundle (1 Duvet, 2 Sheets)', price: 2800 },
        { item: 'Curtain Combo (4 panels)', price: 4000 },
    ],
    pricingUnit: 'Combo',
    image: getImage('service-combo'),
  },
  {
    id: 'extras',
    name: 'Extras',
    valuePromise: 'Add-on services to complete your laundry experience.',
    startingPrice: 0,
    whatsIncluded: ['Convenience and special care options'],
    pricing: [
        { item: 'Pickup & Delivery (>10kg)', price: 0 },
        { item: 'Pickup & Delivery (<10kg)', price: 300 },
        { item: 'Hypoallergenic Detergent', price: 150 },
        { item: 'Starch Application', price: 100 },
    ],
    pricingUnit: 'Service',
    image: getImage('service-extras'),
  },
];

export const reviews: Review[] = [
    { id: '1', author: 'Jane Doe', avatarId: 'review-avatar-1', rating: 5, comment: 'My wedding dress looks brand new! The steam cleaning was so gentle and effective. Thank you, Tarz Elite!', date: '2 weeks ago', serviceId: 'steam-wash' },
    { id: '2', author: 'John Smith', avatarId: 'review-avatar-2', rating: 5, comment: 'The wash & dry service is a lifesaver. Everything comes back perfectly folded and fresh. Saves me so much time.', date: '1 month ago', serviceId: 'wash-and-dry' },
    { id: '3', author: 'Peter Jones', avatarId: 'review-avatar-3', rating: 4, comment: 'Reliable ironing service. My shirts are always crisp and ready for the week. Good value.', date: '3 days ago', serviceId: 'ironing' },
    { id: '4', author: 'Alice Williams', avatarId: 'review-avatar-1', rating: 5, comment: 'I brought in a large duvet I was about to throw out. They worked magic on it! Looks and smells fantastic.', date: '1 week ago', serviceId: 'garments-and-household' },
    { id: '5', author: 'Sam Brown', avatarId: 'review-avatar-2', rating: 5, comment: 'The convenience of the pickup and delivery service is unbeatable. Staff is always polite and on time.', date: '3 weeks ago', serviceId: 'extras' },
];

export const guestUser: User = {
  isGuest: true,
  name: 'Guest',
  email: '',
  loyalty: {
    loyaltyValue: 0,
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
    loyaltyValue: 1250,
    lifetimeSpend: 25000,
    tier: 'Silver',
    nextTierSpend: 50000,
    lastVisit: '2024-04-15',
    ledger: [
      { id: 'l1', date: '2024-04-15', description: 'Spend on Household Combo', relatedVisitId: 'V1023', points: 140 },
      { id: 'l2', date: '2024-03-20', description: 'Redeemed for Bonus Wash', relatedVisitId: 'V1011', points: -500 },
      { id: 'l3', date: '2024-03-10', description: 'Spend on Steam Wash (3 Suits)', relatedVisitId: 'V1011', points: 120 },
      { id: 'l4', date: '2024-02-01', description: 'Welcome Bonus', points: 100 },
    ],
  },
};

export const offers: Offer[] = [
    {
        id: 'o1',
        title: '15% Off Your Next Duvet Cleaning',
        description: 'Get a 15% discount on cleaning any duvet or comforter. Perfect for a seasonal refresh!',
        reason: 'Because you haven\'t had a duvet cleaned in a while.',
        type: 'discount',
        expiresAt: '2024-12-31'
    },
    {
        id: 'o2',
        title: 'Free Hypoallergenic Upgrade',
        description: 'Book a Wash & Dry service and get a free upgrade to our sensitive-skin friendly hypoallergenic detergent.',
        reason: 'You are just one step away from the Gold tier!',
        type: 'upgrade',
        expiresAt: '2024-11-30'
    }
]

export const redeemOptions = [
    { points: 500, value: 500, title: 'Ksh 500' },
    { points: 1000, value: 1000, title: 'Ksh 1000' },
    { points: 2500, value: 2500, title: 'Ksh 2500' },
];
