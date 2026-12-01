/**
 * ============================================================================
 * MYST — CENTRAL SALON DATA FILE (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit ANY text, service, price, package, team member, review, FAQ, hours,
 * image path, social link, or demo dashboard record in this one file.
 *
 * IMAGE RULES:
 * - isSampleImage: false -> Real photo from Myst's Google Maps listing.
 * - isSampleImage: true  -> Sample placeholder image sourced for services
 *   without close-up Maps photos. Replace these in /public/images/ with your
 *   own photography whenever ready.
 * ============================================================================
 */

export type ServiceCategory =
  | 'Hair'
  | 'Skin & Aesthetics'
  | 'Nails'
  | 'Spa & Massage'
  | 'Waxing & Threading'
  | "Men's Grooming"
  | 'Bridal & Draping';

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface SalonInfo {
  name: string;
  localName: string;
  tagline: string;
  subTagline: string;
  description: string;
  architecturalNote: string;
  address: string;
  landmarkNote: string;
  plusCode: string;
  city: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  rating: number;
  reviewCount: number;
  ratingBreakdown: { stars: number; count: number }[];
  clientele: string;
  /** Replace placeholder social URLs with Myst's official handles when ready */
  socialLinks: {
    instagramHandle: string;
    instagramUrl: string;
    facebookUrl: string;
    isPlaceholder: boolean;
  };
}

export interface OpeningHour {
  day: string;
  hours: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: string;
  /** Edit priceDisplay and numericPrice once your rate card is finalized */
  priceDisplay: string;
  numericPrice: number | null;
  isPricePlaceholder: boolean;
  popular?: boolean;
  image: string;
  imageAlt: string;
  isSampleImage: boolean;
}

export interface PackageItem {
  id: string;
  title: string;
  tag: string;
  audience: string;
  includes: string[];
  duration: string;
  priceDisplay: string;
  isPricePlaceholder: boolean;
  note: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  imageAlt: string;
  isSampleImage: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  specialty: string;
  bio: string;
  fromMapsReview: boolean;
  isPlaceholder: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  badge?: string;
  rating: number;
  relativeTime: string;
  serviceTag?: string;
  text: string;
  ownerReply?: {
    relativeTime: string;
    text: string;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingRecord {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  serviceIds: string[];
  serviceNames: string[];
  date: string;
  timeSlot: string;
  stylist: string;
  notes: string;
  status: BookingStatus;
  demoPaymentMode: 'Pay at Salon' | 'Demo Advance Deposit';
  demoAmountPaid: number;
  createdAt: string;
}

/* -------------------------------------------------------------------------- */
/* 1. SALON INFORMATION & CONTACT DETAILS                                     */
/* -------------------------------------------------------------------------- */
export const SALON_INFO: SalonInfo = {
  name: 'Myst',
  localName: 'మిస్ట్',
  tagline: 'SALON · NAILS · AESTHETICS',
  subTagline: 'Kompally, Hyderabad',
  description:
    'An architectural, Bali-inspired beauty sanctuary in Kompally bringing together precision haircraft, a tranquil nail bar, and doctor-led aesthetic treatments under sunlit tropical greenery.',
  architecturalNote:
    'Step past stacked natural stone, our signature olive-green spiral staircase, and plant-filled skylight courtyards into calm, unhurried care.',
  address:
    '02-054/6, behind Pullareddy Sweets, Satyam Enclave, Kompally, Hyderabad, Telangana 500067',
  landmarkNote:
    'Behind Pullareddy Sweets · Near Hyndava Nimantran Function Hall, Kompally Road',
  plusCode: 'GFFJ+RX Hyderabad, Telangana',
  city: 'Hyderabad',
  phoneDisplay: '091003 90456',
  phoneHref: 'tel:+919100390456',
  whatsappNumber: '919100390456',
  email: 'mystsalon@gmail.com',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Myst&query_place_id=ChIJW3dfiQ6FyzsRJITz_EgSKXA',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Myst+Satyam+Enclave+Kompally+Hyderabad+500067&output=embed',
  rating: 4.4,
  reviewCount: 615,
  ratingBreakdown: [
    { stars: 5, count: 477 },
    { stars: 4, count: 46 },
    { stars: 3, count: 14 },
    { stars: 2, count: 7 },
    { stars: 1, count: 71 },
  ],
  clientele: 'Unisex Salon · Nail Bar · Aesthetics Studio',
  socialLinks: {
    // PLACEHOLDER: Update with Myst's official Instagram & Facebook links
    instagramHandle: '@mystsalon.kompally',
    instagramUrl: 'https://www.instagram.com/',
    facebookUrl: 'https://www.facebook.com/',
    isPlaceholder: true,
  },
};

/* -------------------------------------------------------------------------- */
/* 2. OPENING HOURS (Verified from Google Maps: 9 AM – 9 PM Daily)            */
/* -------------------------------------------------------------------------- */
export const OPENING_HOURS: OpeningHour[] = [
  { day: 'Monday', hours: '9:00 AM – 9:00 PM' },
  { day: 'Tuesday', hours: '9:00 AM – 9:00 PM' },
  { day: 'Wednesday', hours: '9:00 AM – 9:00 PM' },
  { day: 'Thursday', hours: '9:00 AM – 9:00 PM' },
  { day: 'Friday', hours: '9:00 AM – 9:00 PM' },
  { day: 'Saturday', hours: '9:00 AM – 9:00 PM' },
  { day: 'Sunday', hours: '9:00 AM – 9:00 PM' },
];

export const TIME_SLOTS: string[] = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '07:45 PM',
];

/* -------------------------------------------------------------------------- */
/* 3. SERVICE CATEGORIES (Only categories Myst actually offers)               */
/* -------------------------------------------------------------------------- */
export const SERVICE_CATEGORIES: ('All' | ServiceCategory)[] = [
  'All',
  'Hair',
  'Skin & Aesthetics',
  'Nails',
  'Spa & Massage',
  'Waxing & Threading',
  "Men's Grooming",
  'Bridal & Draping',
];

/* -------------------------------------------------------------------------- */
/* 4. SERVICES CATALOG                                                        */
/* Edit priceDisplay / numericPrice to publish your exact menu rates.         */
/* -------------------------------------------------------------------------- */
export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-haircut',
    name: 'Signature Haircut & Consultation',
    category: 'Hair',
    description:
      'Tailored consultation and precision cut shaped to your natural texture, face framing, and effortless daily styling.',
    duration: '45 mins',
    priceDisplay: 'Ask at salon (custom rate)',
    numericPrice: null,
    isPricePlaceholder: true,
    popular: true,
    image: '/images/myst-styling-stations-04.jpg',
    imageAlt: 'Hair styling stations with suspended round mirrors at Myst salon',
    isSampleImage: false,
  },
  {
    id: 'srv-blowout',
    name: 'Hair Blow Out & Finish',
    category: 'Hair',
    description:
      'Wash, nourishing heat protection, and bouncy salon round-brush blowout for sleek shine or soft movement.',
    duration: '40 mins',
    priceDisplay: 'Ask at salon (custom rate)',
    numericPrice: null,
    isPricePlaceholder: true,
    image: '/images/myst-sample-blowout-07.jpg',
    imageAlt: 'Sample styling image showing salon round-brush hair blowout',
    isSampleImage: true,
  },
  {
    id: 'srv-hair-colour',
    name: 'Hair Colour & Dimensional Makeover',
    category: 'Hair',
    description:
      'Custom global shade, root touch-up, or hand-painted balayage designed for glossy tone and healthy hair integrity.',
    duration: '120–180 mins',
    priceDisplay: 'Starting on consultation',
    numericPrice: null,
    isPricePlaceholder: true,
    popular: true,
    image: '/images/myst-sample-hair-color-02.jpg',
    imageAlt: 'Sample image of hand-painted dimensional hair colour',
    isSampleImage: true,
  },
  {
    id: 'srv-hair-spa-booster',
    name: 'Hair Spa with Booster',
    category: 'Spa & Massage',
    description:
      'Deep-conditioning ritual inside our sage glass-block wash sanctuary with concentrated booster ampoule and relaxing steam.',
    duration: '60 mins',
    priceDisplay: 'Ask at salon (custom rate)',
    numericPrice: null,
    isPricePlaceholder: true,
    popular: true,
    image: '/images/myst-shampoo-sanctuary-05.jpg',
    imageAlt: 'Myst reclining shampoo chairs and sage-green glass-block wash room',
    isSampleImage: false,
  },
  {
    id: 'srv-head-oil-massage',
    name: 'Head Massage & Oil Ritual',
    category: 'Spa & Massage',
    description:
      'Unhurried scalp acupressure and warm botanical oil massage to release tension and restore scalp balance.',
    duration: '35 mins',
    priceDisplay: 'Ask at salon (custom rate)',
    numericPrice: null,
    isPricePlaceholder: true,
    image: '/images/myst-sample-hair-spa-03.jpg',
    imageAlt: 'Sample image of relaxing scalp and hair spa massage ritual',
    isSampleImage: true,
  },
  {
    id: 'srv-hydra-facial',
    name: 'Hydra Facial',
    category: 'Skin & Aesthetics',
    description:
      'Multi-step hydro-dermabrasion, gentle pore extraction, and antioxidant infusion performed in our aesthetic suite for immediate radiance.',
    duration: '60 mins',
    priceDisplay: 'Consultation & rate on inquiry',
    numericPrice: null,
    isPricePlaceholder: true,
    popular: true,
    image: '/images/myst-sample-hydrafacial-01.jpg',
    imageAlt: 'Sample image of hydra facial aesthetic skin treatment',
    isSampleImage: true,
  },
  {
    id: 'srv-beauty-drip',
    name: 'Beauty Drip (Aesthetic Wellness)',
    category: 'Skin & Aesthetics',
    description:
      'Doctor-guided aesthetic wellness infusion tailored after skin and wellness assessment at our Kompally aesthetics clinic.',
    duration: '45 mins',
    priceDisplay: 'Doctor consultation required',
    numericPrice: null,
    isPricePlaceholder: true,
    image: '/images/myst-reception-desk-03.jpg',
    imageAlt: 'Myst concrete reception desk and skin aesthetics consultation area',
    isSampleImage: false,
  },
  {
    id: 'srv-wrinkle-relaxing',
    name: 'Wrinkle-Relaxing & Skin Rejuvenation',
    category: 'Skin & Aesthetics',
    description:
      'Targeted aesthetic skin smoothing and bespoke facial rejuvenation protocols guided by our clinic specialists.',
    duration: '45–60 mins',
    priceDisplay: 'Doctor consultation required',
    numericPrice: null,
    isPricePlaceholder: true,
    image: '/images/myst-bali-courtyard-11.jpg',
    imageAlt: 'Bali-inspired glass shower courtyard and treatment sanctuary at Myst',
    isSampleImage: false,
  },
  {
    id: 'srv-gel-nail-art',
    name: 'Gel Polish & Custom Nail Art',
    category: 'Nails',
    description:
      'Precision cuticle prep, long-wear gel colour, and bespoke hand-painted nail art at our green-marble nail bar.',
    duration: '60 mins',
    priceDisplay: 'Ask at salon (custom rate)',
    numericPrice: null,
    isPricePlaceholder: true,
    popular: true,
    image: '/images/myst-nail-art-pinstripe-07.jpg',
    imageAlt: 'Finished glossy grey pinstripe gel nail art done at Myst nail bar',
    isSampleImage: false,
  },
  {
    id: 'srv-manicure',
    name: 'Signature Manicure',
    category: 'Nails',
    description:
      'Nail shaping, gentle cuticle care, exfoliation, hand massage, and high-gloss or natural buff finish.',
    duration: '40 mins',
    priceDisplay: 'Ask at salon (custom rate)',
    numericPrice: null,
    isPricePlaceholder: true,
    image: '/images/myst-nail-bar-06.jpg',
    imageAlt: 'Myst nail bar with dark green marble desk and scalloped velvet chairs',
    isSampleImage: false,
  },
  {
    id: 'srv-spa-pedicure',
    name: 'Luxury Spa Pedicure',
    category: 'Nails',
    description:
      'Soak, heel refinement, botanical scrub, leg massage, and polish in our stone-wall marble-bowl pedicure lounge.',
    duration: '55 mins',
    priceDisplay: 'Ask at salon (custom rate)',
    numericPrice: null,
    isPricePlaceholder: true,
    popular: true,
    image: '/images/myst-pedicure-lounge-08.jpg',
    imageAlt: 'Myst stone-wall spa pedicure lounge with marble bowls and velvet chairs',
    isSampleImage: false,
  },
  {
    id: 'srv-threading',
    name: 'Eyebrow & Facial Threading',
    category: 'Waxing & Threading',
    description:
      'Clean, symmetrical brow shaping and gentle facial threading tailored to preserve natural arch fullness.',
    duration: '15–25 mins',
    priceDisplay: 'Ask at salon (custom rate)',
    numericPrice: null,
    isPricePlaceholder: true,
    image: '/images/myst-sample-threading-05.jpg',
    imageAlt: 'Sample image of precision eyebrow threading',
    isSampleImage: true,
  },
  {
    id: 'srv-waxing',
    name: 'Gentle Body Waxing',
    category: 'Waxing & Threading',
    description:
      'Hygienic waxing services with soothing post-care lotion for smooth, comfortable results.',
    duration: '20–60 mins',
    priceDisplay: 'Ask at salon (custom rate)',
    numericPrice: null,
    isPricePlaceholder: true,
    image: '/images/myst-skylight-corridor-10.jpg',
    imageAlt: 'Minimalist plant-filled treatment corridor inside Myst',
    isSampleImage: false,
  },
  {
    id: 'srv-mens-grooming',
    name: "Men's Haircut & Beard Trim",
    category: "Men's Grooming",
    description:
      'Sharp scissor or clipper cut paired with crisp beard sculpting, neckline clean-up, and soothing finish.',
    duration: '45 mins',
    priceDisplay: 'Ask at salon (custom rate)',
    numericPrice: null,
    isPricePlaceholder: true,
    popular: true,
    image: '/images/myst-sample-mens-grooming-04.jpg',
    imageAlt: 'Sample image of modern mens haircut and beard trimming',
    isSampleImage: true,
  },
  {
    id: 'srv-saree-draping',
    name: 'Saree Draping & Event Styling',
    category: 'Bridal & Draping',
    description:
      'Crisp, secure traditional or modern saree pleating and pinning paired with polished hair styling for weddings and celebrations.',
    duration: '45–60 mins',
    priceDisplay: 'Ask at salon (custom rate)',
    numericPrice: null,
    isPricePlaceholder: true,
    image: '/images/myst-sample-saree-draping-06.jpg',
    imageAlt: 'Sample image of neat silk saree pleats and bridal draping detail',
    isSampleImage: true,
  },
];

/* -------------------------------------------------------------------------- */
/* 5. PACKAGES & VALUE RITUALS (No invented prices)                           */
/* -------------------------------------------------------------------------- */
export const PACKAGES: PackageItem[] = [
  {
    id: 'pkg-value-card',
    title: 'Myst Value Card',
    tag: 'In-Salon Membership',
    audience: 'Regular Guests',
    includes: [
      'Prepaid salon privileges across Hair, Nails & Aesthetics',
      'Flexible redemption across 9 AM – 9 PM daily appointments',
      'Ask at our Kompally reception desk for current Value Card tiers',
    ],
    duration: 'Multi-visit',
    priceDisplay: 'Inquire at reception',
    isPricePlaceholder: true,
    note: 'Seen on our reception Value Card standee.',
  },
  {
    id: 'pkg-celebration-draping',
    title: 'Celebration Hair, Nails & Saree Draping',
    tag: 'Bridal & Festive Prep',
    audience: 'Bridesmaids, Family & Events',
    includes: [
      'Precision Saree Draping & Pleat Setting',
      'Hair Blow Out or Event Hair Styling',
      'Gel Polish or Classic Manicure at the Nail Bar',
    ],
    duration: '2.5 hrs',
    priceDisplay: 'Custom event quote',
    isPricePlaceholder: true,
    note: 'Book together or customize per guest.',
  },
  {
    id: 'pkg-bali-reset',
    title: 'Head-to-Toe Reset Ritual',
    tag: 'Most Requested Trio',
    audience: 'Hair & Nail Care',
    includes: [
      'Hair Spa with Booster & Relaxing Wash',
      'Signature Haircut & Blow Dry',
      'Custom Nail Art or Spa Pedicure',
    ],
    duration: '2.5–3 hrs',
    priceDisplay: 'Custom combo quote',
    isPricePlaceholder: true,
    note: 'Inspired by guest favourites at Myst.',
  },
  {
    id: 'pkg-glow-clinic',
    title: 'Aesthetic Glow Consultation',
    tag: 'Clinic Care',
    audience: 'Skin & Wellness',
    includes: [
      'One-on-one skin assessment',
      'Hydra Facial session',
      'Optional Beauty Drip wellness guidance',
    ],
    duration: '90 mins',
    priceDisplay: 'Doctor consultation',
    isPricePlaceholder: true,
    note: 'Tailored to your skin goals.',
  },
];

/* -------------------------------------------------------------------------- */
/* 6. WORK & ARCHITECTURE GALLERY (Real Google Maps Photos)                   */
/* -------------------------------------------------------------------------- */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Sculptural Spiral Staircase',
    caption: 'Signature olive-green staircase framed by river pebbles and sunlight.',
    category: 'Architecture',
    image: '/images/myst-spiral-staircase-02.jpg',
    imageAlt: 'Signature olive-green curved spiral staircase inside Myst Kompally',
    isSampleImage: false,
  },
  {
    id: 'gal-2',
    title: 'Pinstripe Gel Nail Art',
    caption: 'Glossy grey gel manicure with fine white pinstripe detailing.',
    category: 'Nail Bar Work',
    image: '/images/myst-nail-art-pinstripe-07.jpg',
    imageAlt: 'Grey pinstripe gel nail art photographed by a Myst guest',
    isSampleImage: false,
  },
  {
    id: 'gal-3',
    title: 'Stone-Wall Pedicure Sanctuary',
    caption: 'Velvet wingback chairs, natural stone, and marble pedicure bowls.',
    category: 'Spa Lounge',
    image: '/images/myst-pedicure-lounge-08.jpg',
    imageAlt: 'Luxury stone-wall spa pedicure lounge at Myst',
    isSampleImage: false,
  },
  {
    id: 'gal-4',
    title: 'Bali Open-Air Courtyard',
    caption: 'Open-sky glass enclosure with white river pebbles and tropical palms.',
    category: 'Sanctuary',
    image: '/images/myst-bali-courtyard-11.jpg',
    imageAlt: 'Open-air Bali-inspired glass courtyard inside Myst',
    isSampleImage: false,
  },
  {
    id: 'gal-5',
    title: 'Green-Marble Nail Bar',
    caption: 'Terrazzo nail stations paired with dusty-blush scalloped velvet seating.',
    category: 'Nail Bar',
    image: '/images/myst-nail-bar-06.jpg',
    imageAlt: 'Myst nail bar interior with polish wall and blush chairs',
    isSampleImage: false,
  },
  {
    id: 'gal-6',
    title: 'Hair Styling Floor',
    caption: 'Ceiling-suspended round mirrors and sunlit tropical greenery.',
    category: 'Hair Studio',
    image: '/images/myst-styling-stations-04.jpg',
    imageAlt: 'Hair styling floor with suspended circular mirrors at Myst',
    isSampleImage: false,
  },
  {
    id: 'gal-7',
    title: 'Sage Glass Shampoo Room',
    caption: 'Translucent sage-green glass blocks and reclining wash basins.',
    category: 'Hair Spa',
    image: '/images/myst-shampoo-sanctuary-05.jpg',
    imageAlt: 'Shampoo wash station with sage-green glass block wall at Myst',
    isSampleImage: false,
  },
  {
    id: 'gal-8',
    title: 'Garden-View Pedicure Deck',
    caption: 'Picture window overlooking lush trees in Satyam Enclave.',
    category: 'Spa Lounge',
    image: '/images/myst-pedicure-garden-09.jpg',
    imageAlt: 'Sunlit pedicure lounge overlooking greenery at Myst',
    isSampleImage: false,
  },
];

/* -------------------------------------------------------------------------- */
/* 7. TEAM SECTION (Real names from Maps reviews + neutral placeholders)      */
/* -------------------------------------------------------------------------- */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-sarfraaz',
    name: 'Sarfraaz',
    initials: 'SR',
    role: 'Hair Stylist',
    specialty: 'Precision Haircuts & Styling',
    bio: 'Highlighted by Myst guests on Google Maps for attentive consultations and neat, tailored haircuts.',
    fromMapsReview: true,
    isPlaceholder: false,
  },
  {
    id: 'team-sunny',
    name: 'Sunny',
    initials: 'SN',
    role: 'Hair & Grooming Specialist',
    specialty: "Men's Haircuts & Beard Trimming",
    bio: 'Trusted by returning clients on Google Maps for consistent haircuts and sharp beard grooming.',
    fromMapsReview: true,
    isPlaceholder: false,
  },
  {
    id: 'team-aesthetics',
    name: 'Aesthetics Doctor (Edit Name)',
    initials: 'AD',
    role: 'Medical Aesthetics & Skin',
    specialty: 'Hydra Facial, Beauty Drip & Skin Care',
    bio: 'Placeholder profile — update with your resident aesthetics doctor or skin specialist details in salonData.ts.',
    fromMapsReview: false,
    isPlaceholder: true,
  },
  {
    id: 'team-nails',
    name: 'Lead Nail Artist (Edit Name)',
    initials: 'NA',
    role: 'Nail Bar & Spa Specialist',
    specialty: 'Gel Nails, Nail Art & Spa Pedicure',
    bio: 'Placeholder profile — update with your nail technician name and specialties in salonData.ts.',
    fromMapsReview: false,
    isPlaceholder: true,
  },
];

/* -------------------------------------------------------------------------- */
/* 8. REAL CUSTOMER REVIEWS (Verbatim from Google Maps Listing)               */
/* -------------------------------------------------------------------------- */
export const REAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-aafreen',
    author: 'Aafreen Ahmed',
    badge: 'Local Guide · 18 reviews',
    rating: 5,
    relativeTime: '4 months ago',
    serviceTag: 'Facials',
    text: 'I got a Hydra facial and a beauty drip here at Myst, and let me tell you my experience here was exceptional. They have one of the best doctors as well as aesthetics will take care of all your beauty needs. And the place looks right as if we stepped in Bali. One of the most luxurious aesthetic clinic in the city .',
  },
  {
    id: 'rev-sonal',
    author: 'Sonal Garg',
    badge: 'Local Guide · 17 reviews',
    rating: 5,
    relativeTime: '4 months ago',
    serviceTag: 'Hair Spa, Hair Cut & Nail Art',
    text: 'Took 3 services - Hair Spa, Hair Cut and Nail Art. And trust me guys all were amazing. Loved the ambience, staff is friendly and listen to what you need exactly.',
  },
  {
    id: 'rev-srija',
    author: 'Srija Yamjala',
    badge: '4 reviews',
    rating: 5,
    relativeTime: '2 months ago',
    serviceTag: 'Haircut',
    text: 'I had a great experience at the salon! Sarfraaz did an excellent job with my haircut. He understood exactly what I wanted and did a really neat and professional job. I’m very happy with the result and would definitely recommend him. Thank you, Sarfraaz! 😊',
  },
  {
    id: 'rev-anil',
    author: 'Anil Charan',
    rating: 5,
    relativeTime: '3 years ago',
    serviceTag: "Haircut & Beard Trim",
    text: 'I always go to this place for my haircut and beard trimming, sunny is good',
    ownerReply: {
      relativeTime: '3 years ago',
      text: 'Dear Anil Charan, Thank you for trusting us.It means a lot and inspire us more to keep up the good work. Looking forward to serve you more often.',
    },
  },
  {
    id: 'rev-mahesh',
    author: 'Mahesh sharma',
    rating: 5,
    relativeTime: '4 years ago',
    text: 'Nice Service and I am satisfied with their service and prices.',
  },
];

/* -------------------------------------------------------------------------- */
/* 9. FREQUENTLY ASKED QUESTIONS                                              */
/* -------------------------------------------------------------------------- */
export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Do you welcome both women and men at Myst?',
    answer:
      'Yes. Myst is a unisex salon, nail bar, and aesthetics studio offering haircuts, hair spa, skin treatments, nails, saree draping, and men’s haircut and beard grooming.',
  },
  {
    id: 'faq-2',
    question: 'What are Myst’s opening hours in Kompally?',
    answer:
      'We are open seven days a week from 9:00 AM to 9:00 PM, including weekends.',
  },
  {
    id: 'faq-3',
    question: 'How do I confirm exact service pricing?',
    answer:
      'Because treatments such as hair colour, Hydra Facials, Beauty Drips, and custom nail art depend on hair length, skin consultation, or design complexity, exact rates are shared during consultation or by calling +91 91003 90456.',
  },
  {
    id: 'faq-4',
    question: 'Can I request a specific stylist when booking?',
    answer:
      'Yes. You can select your preferred stylist—such as Sarfraaz or Sunny—or choose Any Available Specialist when booking online.',
  },
  {
    id: 'faq-5',
    question: 'Where in Kompally is Myst located?',
    answer:
      'We are at 02-054/6, behind Pullareddy Sweets, Satyam Enclave, Kompally, Hyderabad 500067 (near Hyndava Nimantran Function Hall).',
  },
];

/* -------------------------------------------------------------------------- */
/* 10. DEMO OWNER DASHBOARD CONFIG & SAMPLE BOOKINGS                          */
/* Note: Demo-only credentials and sample bookings for previewing the UI.     */
/* -------------------------------------------------------------------------- */
export const DEMO_OWNER_CREDENTIALS = {
  email: 'owner@mystsalon.demo',
  pin: 'myst2026',
};

export const INITIAL_SAMPLE_BOOKINGS: BookingRecord[] = [
  {
    id: 'MYST-1041',
    customerName: 'Ananya Rao',
    customerPhone: '+91 98490 11223',
    customerEmail: 'ananya.demo@example.com',
    serviceIds: ['srv-hydra-facial', 'srv-gel-nail-art'],
    serviceNames: ['Hydra Facial', 'Gel Polish & Custom Nail Art'],
    date: '2026-12-01',
    timeSlot: '11:30 AM',
    stylist: 'Aesthetics Doctor (Edit Name)',
    notes: 'Sample demo booking — first-time skin consultation',
    status: 'Confirmed',
    demoPaymentMode: 'Demo Advance Deposit',
    demoAmountPaid: 500,
    createdAt: '2026-12-01T09:15:00.000Z',
  },
  {
    id: 'MYST-1042',
    customerName: 'Rohan Deshmukh',
    customerPhone: '+91 98480 44556',
    customerEmail: 'rohan.demo@example.com',
    serviceIds: ['srv-mens-grooming'],
    serviceNames: ["Men's Haircut & Beard Trim"],
    date: '2026-12-01',
    timeSlot: '02:00 PM',
    stylist: 'Sunny',
    notes: 'Sample demo booking',
    status: 'Completed',
    demoPaymentMode: 'Pay at Salon',
    demoAmountPaid: 0,
    createdAt: '2026-12-01T10:05:00.000Z',
  },
  {
    id: 'MYST-1043',
    customerName: 'Meera Nair',
    customerPhone: '+91 97011 77889',
    customerEmail: 'meera.demo@example.com',
    serviceIds: ['srv-haircut', 'srv-hair-spa-booster'],
    serviceNames: ['Signature Haircut & Consultation', 'Hair Spa with Booster'],
    date: '2026-12-01',
    timeSlot: '05:00 PM',
    stylist: 'Sarfraaz',
    notes: 'Sample demo booking — prefers low layers',
    status: 'Pending',
    demoPaymentMode: 'Demo Advance Deposit',
    demoAmountPaid: 500,
    createdAt: '2026-12-01T12:20:00.000Z',
  },
  {
    id: 'MYST-1044',
    customerName: 'Kavya Reddy',
    customerPhone: '+91 99123 33445',
    customerEmail: 'kavya.demo@example.com',
    serviceIds: ['srv-saree-draping', 'srv-spa-pedicure'],
    serviceNames: ['Saree Draping & Event Styling', 'Luxury Spa Pedicure'],
    date: '2026-12-02',
    timeSlot: '10:30 AM',
    stylist: 'Any Available Specialist',
    notes: 'Sample demo booking — evening family function',
    status: 'Confirmed',
    demoPaymentMode: 'Demo Advance Deposit',
    demoAmountPaid: 500,
    createdAt: '2026-11-30T18:10:00.000Z',
  },
  {
    id: 'MYST-1045',
    customerName: 'Vikram Kulkarni',
    customerPhone: '+91 90001 55667',
    customerEmail: 'vikram.demo@example.com',
    serviceIds: ['srv-head-oil-massage'],
    serviceNames: ['Head Massage & Oil Ritual'],
    date: '2026-11-30',
    timeSlot: '06:30 PM',
    stylist: 'Sunny',
    notes: 'Sample demo booking — rescheduled earlier',
    status: 'Cancelled',
    demoPaymentMode: 'Pay at Salon',
    demoAmountPaid: 0,
    createdAt: '2026-11-29T16:40:00.000Z',
  },
];
