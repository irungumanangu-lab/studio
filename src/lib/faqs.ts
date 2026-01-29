export type FAQ = {
  topic: 'general' | 'services' | 'booking' | 'rewards';
  question: string;
  answer: string;
};

export const faqs: FAQ[] = [
  // Services
  {
    topic: 'services',
    question: 'What is steam washing and is it safe for delicate items?',
    answer: 'Steam washing is a gentle yet powerful cleaning method that uses high-temperature steam to clean and sanitize fabrics without harsh chemicals. It is exceptionally safe for delicate items like suits, gowns, and silks.',
  },
  {
    topic: 'services',
    question: 'How is the "Wash & Dry" service priced?',
    answer: 'Our Wash & Dry service is priced per kilogram (KG). This makes it a cost-effective solution for your everyday laundry needs. We\'ll weigh your laundry upon receiving it to determine the final price.',
  },
  {
    topic: 'services',
    question: 'Do you offer specialized cleaning for items like wedding gowns or carpets?',
    answer: 'Yes. Our "Garments & Household" category covers specialized cleaning for high-value or difficult items, including wedding gowns, curtains, carpets, and more. Each item undergoes a specific process tailored to its material.',
  },
  {
    topic: 'services',
    question: 'Can I request special detergents or treatments?',
    answer: 'Absolutely. We offer extras like hypoallergenic detergents for sensitive skin and starch application for a crisp finish. You can add these during the booking process or by leaving a note for our team.',
  },

  // Booking
  {
    topic: 'booking',
    question: 'How do I book a service?',
    answer: 'You can book a service easily through our website using the 3-step booking wizard. Simply select your service, provide your details, and confirm. You can also call us or use the concierge AI to assist with booking.',
  },
  {
    topic: 'booking',
    question: 'Is your pickup and drop-off service free?',
    answer: 'Our pickup and drop-off service is complimentary for all orders over 10kg. For smaller orders, a small convenience fee applies. You can select this option during the booking process.',
  },
  {
    topic: 'booking',
    question: 'How do I schedule a pickup?',
    answer: 'During Step 2 of the booking process, you can select your preferred date and time slot for pickup. Our team will confirm the schedule with you.',
  },
  {
    topic: 'booking',
    question: 'What is your cancellation policy?',
    answer: 'You can cancel or reschedule your appointment free of charge up to 24 hours before your scheduled time. Cancellations within 24 hours may be subject to a small fee.',
  },

  // Rewards
  {
    topic: 'rewards',
    question: 'How do I earn loyalty value?',
    answer: 'You earn 5 Ksh in loyalty value for every 100 Ksh you spend on our services. The value is automatically added to your account after a completed and paid service.',
  },
  {
    topic: 'rewards',
    question: 'What can I use my loyalty value for?',
    answer: 'Your loyalty value can be redeemed for bonus wash credit, which can be used to pay for any future service. It\'s like cash in your Tarz Elite account. 1 point equals 1 Ksh.',
  },
  {
    topic: 'rewards',
    question: 'Does my loyalty value expire?',
    answer: 'No, your loyalty value never expires as long as your account remains active. An active account is one that has had at least one transaction in the last 12 months.',
  },
  {
    topic: 'rewards',
    question: 'How do I check my loyalty balance?',
    answer: 'You can check your loyalty value, tier status, and transaction ledger on the "Rewards" page after logging into your account.',
  },
];
