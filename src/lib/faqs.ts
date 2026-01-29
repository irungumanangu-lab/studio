export type FAQ = {
  topic: 'general' | 'services' | 'booking' | 'rewards' | 'about' | 'contact';
  question: string;
  answer: string;
};

export const faqs: FAQ[] = [
  // About
  {
    topic: 'about',
    question: 'What is Tarz Elite?',
    answer: 'Tarz Elite is a premium fabric care and laundry service dedicated to providing meticulous cleaning, hygiene, and consistency. We treat your garments as assets, ensuring they receive the best care possible.',
  },
  {
    topic: 'about',
    question: 'What is your quality promise?',
    answer: 'Our standards promise is built on three pillars: exceptional quality, uncompromising hygiene, and transparent service. We use state-of-the-art equipment and expert techniques to deliver perfect results every time.',
  },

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
    answer: 'You can book a service easily through our website by clicking the "Book a Wash" button. This opens a simple 3-step modal wizard. Select your service, provide details, and confirm. The Elite Concierge can also help.',
  },
  {
    topic: 'booking',
    question: 'Is your pickup and drop-off service free?',
    answer: 'Our pickup and drop-off service is complimentary for all orders over 10kg. For smaller orders, a small convenience fee applies. You can select this option during the booking process.',
  },
  {
    topic: 'booking',
    question: 'How do I schedule a pickup?',
    answer: 'In Step 2 of the booking modal, you can select your preferred date and time slot for pickup. Our team will confirm the schedule with you.',
  },
  {
    topic: 'booking',
    question: 'Do I need an account to book?',
    answer: 'You can browse services and start the booking process as a guest. To confirm your booking, we\'ll quickly create an account for you with just your name, email, phone, and a password. This ensures you can track your order and earn loyalty value.',
  },

  // Rewards
  {
    topic: 'rewards',
    question: 'How do I earn loyalty value?',
    answer: 'You earn 5 Ksh in loyalty value for every 100 Ksh you spend (PointsEarned = floor(amountSpent / 100) * 5). The value is automatically added to your account after a completed and paid service.',
  },
  {
    topic: 'rewards',
    question: 'What can I use my loyalty value for?',
    answer: 'Your loyalty value can be redeemed for bonus wash credit, which can be used to pay for any future service. It acts like cash in your Tarz Elite account, where 1 point equals 1 Ksh. It cannot be withdrawn as cash.',
  },
  {
    topic: 'rewards',
    question: 'How are offers determined?',
    answer: 'Offers are personalized based on your activity, such as visit frequency, services used, and tier status. We aim to provide relevant perks that enhance your experience, like a discount on a service you haven\'t tried or a bonus for being a loyal customer.',
  },
  {
    topic: 'rewards',
    question: 'How do I check my loyalty balance?',
    answer: 'You can check your loyalty value, tier status, and a full transaction ledger on the "Rewards" page after logging into your account. The Elite Concierge can also check for you.',
  },

  // Contact
  {
    topic: 'contact',
    question: 'Where are you located?',
    answer: 'We are located in Utawala, right behind the new I&M Bank building and opposite the APTC.',
  },
  {
    topic: 'contact',
    question: 'What are your contact details?',
    answer: 'You can reach us via WhatsApp or phone at +254 700 123 456, or email us at contact@tarzelite.com. You can also use the Elite Concierge on our website for quick assistance.',
  },
];
