import type { Tour, Testimonial, DownloadableDocument } from './types';

// HERO IMAGES
// Use locally imported hero images if you have added them under /public/images/hero/1.jpg .. etc.
// Fallback to Unsplash originals if local files are not yet provided.
export const HERO_IMAGES = [
  '/images/hero/1.jpg',
  '/images/hero/2.jpg',
  '/images/hero/3.jpg',
  '/images/hero/4.jpg'
];

export const TOURS_DATA: Tour[] = [
  {
    images: [
      '/images/small-cards/Jet Ski Zanzi Bar.jpg',
      '/images/small-cards/olga-budko-Zanzibar.jpg',
    ],
    name: 'Zanzibar Getaway',
    slug: 'zanzibar-getaway',
    flyerUrl: '/flyers/zanzibar-getaway.pdf',
    destination: 'Tanzania',
    description: 'Relax on the pristine white-sand beaches of the Spice Islands. Explore historic Stone Town and swim with turtles.',
    itinerary: ['Return ticket from Windhoek to Zanzibar', 'Boat Trip', 'Dolphin Snorkel'],
    priceRange: 'N$ 27,300 pp · N$ 2,500.00 Non-Refundable Deposit',
    upcomingDates: ['09 - 15 Jul 2027', '15 - 21 Dec 2027'],
  },
  {
    images: [
      '/images/small-cards/CPT.jpg',
      '/images/small-cards/CPT 2.jpg',
      '/images/small-cards/Capetown Camps Bay.jpg',
    ],
    name: 'Cape Town Adventure',
    slug: 'cape-town-adventure',
    flyerUrl: '/flyers/cape-town-adventure.pdf',
    destination: 'South Africa',
    description: 'Experience the vibrant culture and breathtaking landscapes of the Mother City, from Table Mountain to the Cape Winelands.',
    itinerary: ['Table Mountain', 'Daily Breakfast (included)', 'Wine Tasting', 'Soufriere Boat Cruise'],
    priceRange: 'N$ 7,500 pp · N$ 1,000.00 Non-Refundable Deposit',
    upcomingDates: ['23 - 28 May 2027', '26 - 31 Aug 2027', '12 - 17 Dec 2027', '30 Dec 2027 - 04 Jan 2028'],
    extras: { dinner: 'own cost' },
  },
  {
    images: [
      '/images/small-cards/Tunduvala Angola.jpg',
    ],
    name: 'Lubango Wonders',
    slug: 'lubango-wonders',
    flyerUrl: '/flyers/lubango-wonders.pdf',
    destination: 'Angola',
    description: 'Discover the raw, untouched beauty of Angola. From the bustling capital Luanda to the stunning Kalandula Falls.',
    itinerary: ['Cristo Rei Miradouro', 'Pulukua Resort', 'Beach Hopping'],
    priceRange: 'N$ 6,000 pp · N$ 1,000.00 Non-Refundable Deposit',
    upcomingDates: ['01 - 06 May 2027', '26 Sep - 01 Oct 2027'],
  },
  {
    images: [
      '/images/hero/Victoria Falls.jpg',
      '/images/hero/An aerial view of the victoria falls in zimbabwe.jpg',
    ],
    name: 'Victoria Falls',
    slug: 'victoria-falls',
    flyerUrl: '/flyers/victoria-falls.pdf',
    destination: 'Zambia',
    description: 'Experience the awe-inspiring Victoria Falls and the nearby Livingstone attractions for a memorable, water-themed escape.',
    itinerary: ['Day Visit to Victoria Falls', 'Livingstone Waterfront', 'Sunset Cruise (Optional)'],
    priceRange: 'N$ 8,600 pp · N$ 1,000.00 Non-Refundable Deposit',
    upcomingDates: ['30 Jun - 05 Jul 2027', '18 - 24 Dec 2027'],
  },
  {
    images: [
      '/images/small-cards/Lesotho.jpg',
      '/images/small-cards/Lesotho 1.jpg',
    ],
    name: 'Lesotho Highlands Escape',
    slug: 'lesotho-highlands-escape',
    flyerUrl: '/flyers/lesotho-highlands-escape.pdf',
    destination: 'Lesotho',
    description: 'Snow-sport friendly escape to Afriski and scenic canyon views at Maletsunyane and Maliba Lodge.',
    itinerary: ['Accommodation', 'Round-trip flight', 'Afriski Mountain Resort snow', 'Maletsunyane', 'Daily breakfast', 'Maliba Lodge'],
    priceRange: 'N$ 14,800 pp · N$ 2,000.00 Non-Refundable Deposit',
    upcomingDates: ['24 - 30 Jul 2027'],
  },
  {
    images: [
      '/images/small-cards/Bali Top view.jpg',
      '/images/small-cards/Bali Top view 2.jpg',
      '/images/small-cards/Bali Nusa pendia Island.jpg',
    ],
    name: 'Bali Cultural & Adventure',
    slug: 'bali-cultural-adventure',
    flyerUrl: '/flyers/bali-cultural-adventure.pdf',
    destination: 'Indonesia',
    description: 'Explore temples, waterfalls, and iconic Bali experiences with comfortable stays and local highlights.',
    itinerary: ['Round-trip flight', '5 Nights Accommodation', 'Daily breakfast', 'Tibumana waterfall', 'Lempuyang Temple', 'Bali nest', 'Bali Swings', 'Floating breakfast', 'Ubud Market', 'Clubbing'],
    priceRange: 'N$ 37,500 pp · N$ 5,000.00 Non-Refundable Deposit',
    upcomingDates: ['03 - 09 Oct 2027'],
  },
  {
    // TODO: placeholder image (borrowed from Cape Town) until real Maldives photos are supplied
    images: [
      '/images/small-cards/sunset--cruise-cape-town.jpg',
    ],
    name: 'Maldives Seaside Retreat',
    slug: 'maldives-seaside-retreat',
    flyerUrl: '/flyers/maldives-seaside-retreat.pdf',
    destination: 'Maldives',
    description: 'Luxury island escape — more information and packages coming soon.',
    itinerary: ['More info coming soon'],
    priceRange: 'N$ 59,500 pp · More info coming soon',
    upcomingDates: [],
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    quote: 'Travel planning was excellent from start to finish, and the wine tasting was the highlight of our Cape Town trip. A great overall experience.',
    name: 'Visto Kadila',
    tripCountry: 'Cape Town',
    tripDate: '28 Dec 2025 - 2 Jan 2026',
    rating: 4,
  },
  {
    quote: "Cape Town was wonderful — the shopping was definitely my favourite part of the trip!",
    name: 'Anonymous Traveler',
    tripCountry: 'Cape Town',
    tripDate: 'Dec 2025',
  },
  {
    quote: 'Camps Bay and Table Mountain were absolute highlights of our Cape Town trip.',
    name: 'Anonymous Traveler',
    tripCountry: 'Cape Town',
    tripDate: 'Dec 2025',
  },
  {
    quote: 'An excellent trip overall — the boat cruise and the breakfasts were the best part of our Cape Town adventure.',
    name: 'Anonymous Traveler',
    tripCountry: 'Cape Town',
    tripDate: '28 Dec 2025 - 2 Jan 2026',
    rating: 5,
  },
  {
    quote: 'Everything was excellent — from the planning to the staff service. Camps Bay and the Waterfront activities were the highlights of our trip!',
    name: 'Awalistus Johanna',
    tripCountry: 'Cape Town',
    tripDate: 'Dec 2025',
    rating: 5,
  },
];

export const GALLERY_IMAGES: string[] = [
    'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80', // Safari Adventure
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80', // Table Mountain
    'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80', // African Sunset
    'https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80', // Zanzibar Beach
    'https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80', // Cultural Market
    'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80', // Waterfall
];

export const DOWNLOADS_DATA: DownloadableDocument[] = [
  // Trip Brochures
  {
    title: 'Zanzibar Getaway Brochure',
    description: 'Complete details about our Zanzibar Getaway: itinerary, inclusions, pricing (N$ 27,300 pp), and booking information.',
    fileUrl: '#',
    category: 'Trip Brochure',
  },
  {
    title: 'Cape Town Adventure Brochure',
    description: 'Explore the Mother City with this detailed guide. Activities, sights, pricing (N$ 7,500 pp), and travel tips.',
    fileUrl: '#',
    category: 'Trip Brochure',
  },
  {
    title: 'Lubango Wonders Brochure',
    description: 'Discover Angola\'s hidden gems. Itinerary, Cristo Rei, Pulukua Resort, pricing (N$ 6,000 pp).',
    fileUrl: '#',
    category: 'Trip Brochure',
  },
  {
    title: 'Victoria Falls Brochure',
    description: 'Experience the awe-inspiring Victoria Falls. Activities, Livingstone, pricing (N$ 8,600 pp).',
    fileUrl: '#',
    category: 'Trip Brochure',
  },
  {
    title: 'Lesotho Highlands Brochure',
    description: 'Snow, adventure, and scenic beauty. Afriski, Maletsunyane, pricing (N$ 14,800 pp).',
    fileUrl: '#',
    category: 'Trip Brochure',
  },
  {
    title: 'Bali Cultural & Adventure Brochure',
    description: 'Temples, waterfalls, and island magic. 5-night package, full itinerary, pricing (N$ 37,500 pp).',
    fileUrl: '#',
    category: 'Trip Brochure',
  },
  
  // Policy & Legal Documents
  {
    title: 'Terms & Conditions',
    description: 'General terms and conditions. Read before booking any tour with Now Now Tours & Safaris.',
    fileUrl: '#',
    category: 'Legal Document',
  },
  {
    title: 'Indemnity Form',
    description: 'Risk acknowledgment and indemnity form. Required for all tour bookings.',
    fileUrl: '#',
    category: 'Legal Document',
  },
  
  // Travel Guides & Checklists
  {
    title: 'Essential Travel Checklist',
    description: 'Complete packing checklist and travel preparation guide. Never leave anything behind!',
    fileUrl: '#',
    category: 'Travel Guide',
  },
  {
    title: 'Tour Dates Calendar',
    description: 'Full calendar of all upcoming tour departures for 2027. Plan your adventure now!',
    fileUrl: '#',
    category: 'Travel Guide',
  },
  {
    title: 'Travel Insurance Guide',
    description: 'Important information about travel insurance recommendations and coverage options.',
    fileUrl: '#',
    category: 'Travel Guide',
  },
];
