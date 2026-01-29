# **App Name**: Tarz Elite

## Core Features:

- Concierge AI Assistant: A floating AI concierge assistant accessible on every page, for both new and authenticated users. Provides instant help without navigating pages and feels like a premium concierge, not a chatbot. It answers questions using FAQs, services and pricing, loyalty rules, and booking flow help. Provides contextual actions such as booking a wash, checking loyalty status, viewing prices, and contacting via WhatsApp or call. The concierge knows the current page, user state, and, if logged in, name, loyalty value, tier, and last visit summary. It operates as a floating button, opens a drawer/sheet, never auto-opens, pulses subtly once per session, and is disabled only on booking confirmation and payment authorization steps.
- Dynamic Offers System: A non-spammy, personalized offer engine that adapts to user behavior. It encourages repeat visits, increases average spend, and creates exclusivity. Offer logic signals include loyalty value available but unused, near tier upgrade, drop in visit frequency, seasonal usage patterns, high-spend or high-consistency users, and reactivation after inactivity. Offer rules include a maximum of 2 visible offers at any time, offers never stacking, and every offer showing a reason. Offer types include bonus wash credit, discounted Steam Wash credit, and service upgrade unlock.
- Loyalty Points System: A fair and traceable loyalty system that builds trust. It earns 5 loyalty points per 100 Ksh spent, where PointsEarned = floor(amountSpent / 100) * 5. 1 point equals 1 Ksh loyalty value. Points can only be redeemed for bonus wash value and service discounts, and cannot be withdrawn as cash. Every points event is logged in a ledger, allowing users to see when points were earned, why they were earned, and when they were redeemed.
- Fast Booking Wizard: A 3-step booking wizard designed for speed and clarity. Steps include selecting a service, entering details (pickup/drop-off, schedule, load estimate), and confirming the booking. Users can complete the first two steps as guests, and on confirm, the system collects name, phone, email, and password, creates an account silently, and confirms the booking instantly. On confirmation for logged-in users, it shows "You’ll earn X loyalty value from this wash" and applies eligible offers automatically. It features no distractions and disables the concierge on final confirmation.
- Rewards Program Interface: A fintech-style rewards experience that feels calm and premium. The guest view explains the loyalty system with examples and shows a blurred journey strip with a CTA to Check My Status. The logged-in view includes a loyalty summary (loyalty value, lifetime spend, tier badge, next unlock), redeemable rewards (bonus wash options), an offers section (max 2), and a ledger preview (collapsed by default).
- Service Catalog: A single services page with interactive cards and detail drawers. It aims for no unnecessary navigation, with everything accessible without leaving the page. Service cards include the service name, one-line value promise, starting price, and actions (Book, Details, Reviews). The Service Detail Drawer contains the service hero + badge, pricing table, what’s included, relevant FAQs (accordion), reviews preview, and a sticky CTA: Book this service. The Reviews Drawer shows a rating summary, filters, and a list, and allows users to write reviews (login required). Additionally, there’s a “Download Price List (PDF)” button at the top of the `/services` page.
- Contextual FAQs Tool: A smart FAQ system that adapts per page. FAQs are tagged by topic (services, booking, rewards), and pages pull only relevant FAQs. The concierge uses the same FAQ dataset to answer questions.

## Style Guidelines:

- Primary background: Navy #0B1A2A
- Secondary background: #122232
- Accent / CTA: Gold #E6C36A
- Gold used only for: Primary CTAs, Loyalty value numbers, Active states
- Headline font: Playfair
- Body font: PT Sans
- Clear hierarchy: Large headlines, Calm body text, Minimal labels
- Glass navy cards with subtle borders
- Generous whitespace
- Restrained gold icons only where needed
- Max: 3 cards per row (desktop), 1 card per row (mobile)