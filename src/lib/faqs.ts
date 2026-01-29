export type FAQ = {
  topic: 'general' | 'services' | 'booking' | 'rewards';
  question: string;
  answer: string;
};

export const faqs: FAQ[] = [
  // Services
  {
    topic: 'services',
    question: 'How long does a ceramic coating last?',
    answer: 'Our standard ceramic coating package offers protection for up to 2 years. We also offer premium packages with 5-year and lifetime warranties. The longevity depends on maintenance and driving conditions.',
  },
  {
    topic: 'services',
    question: 'Is steam washing safe for my car\'s paint?',
    answer: 'Yes, steam washing is very safe. It uses less water and no harsh chemicals, gently lifting dirt and grime without scratching the paint. It\'s an effective and eco-friendly cleaning method.',
  },
  {
    topic: 'services',
    question: 'What is included in Full Interior Detailing?',
    answer: 'Our Full Interior Detailing includes deep vacuuming, shampooing of carpets and upholstery, cleaning and conditioning of leather, and a thorough wipe-down and polishing of all surfaces like the dashboard and door panels.',
  },
  {
    topic: 'services',
    question: 'Do I need paint correction before ceramic coating?',
    answer: 'It is highly recommended. Ceramic coating locks in the current state of your paint. Performing paint correction first removes imperfections like swirls and scratches, ensuring the coating is applied over a flawless surface for the best results.',
  },

  // Booking
  {
    topic: 'booking',
    question: 'How do I book a service?',
    answer: 'You can book a service easily through our website using the 3-step booking wizard. Simply select your service, provide your details, and confirm. You can also call us or use the concierge AI to assist with booking.',
  },
  {
    topic: 'booking',
    question: 'Do you offer pickup and drop-off services?',
    answer: 'Yes, we offer a convenient pickup and drop-off service for most locations within Nairobi. You can select this option during the booking process.',
  },
  {
    topic: 'booking',
    question: 'Can I book multiple services at once?',
    answer: 'Yes, our "Elite Package" combines several of our most popular services. For a custom package, please contact us directly or speak to our AI concierge, and we can create a booking tailored to your needs.',
  },
  {
    topic: 'booking',
    question: 'What is your cancellation policy?',
    answer: 'You can cancel or reschedule your appointment free of charge up to 24 hours before your scheduled time. Cancellations within 24 hours may be subject to a small fee.',
  },

  // Rewards
  {
    topic: 'rewards',
    question: 'How do I earn loyalty points?',
    answer: 'You earn 5 loyalty points for every 100 Ksh you spend on our services. Points are automatically added to your account after a completed and paid service.',
  },
  {
    topic: 'rewards',
    question: 'What can I use my loyalty points for?',
    answer: 'Loyalty points can be redeemed for bonus wash value, which can be used to pay for future services, or for special discounts on our premium services. 1 point is equivalent to 1 Ksh in loyalty value.',
  },
  {
    topic: 'rewards',
    question: 'Do my loyalty points expire?',
    answer: 'No, your loyalty points never expire as long as your account remains active. An active account is one that has had at least one transaction in the last 12 months.',
  },
  {
    topic: 'rewards',
    question: 'How do I check my points balance?',
    answer: 'You can check your points balance, tier status, and transaction ledger on the "Rewards" page after logging into your account.',
  },
];
