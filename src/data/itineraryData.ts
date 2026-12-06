export type DayIconName =
  | 'TrainFront'
  | 'Building2'
  | 'Camera'
  | 'Mountain'
  | 'Snowflake'
  | 'Flame'
  | 'Landmark'
  | 'Flag'
  | 'Sparkles'
  | 'Home';

export type DayCategoryKind = 'travel' | 'adventure' | 'sightseeing' | 'arrival';

export type ParticleVariant =
  | 'hero-snow'
  | 'alpine-blizzard'
  | 'mist'
  | 'embers'
  | 'golden'
  | 'none';

export interface DayVisualTheme {
  moodLabel: string;
  accentHex: string;
  secondaryHex: string;
  glowRgba: string;
  ambientGradient: string;
  particleVariant: ParticleVariant;
}

export interface ItineraryDay {
  day: number;
  dayPadded: string;
  date: string;
  shortDate: string;
  isoDate: string;
  routeTitle: string;
  shortLabel: string;
  destination: string;
  category: string;
  categoryKind: DayCategoryKind;
  tagline: string;
  travelMode: string;
  elevation: string;
  icon: DayIconName;
  image: string;
  fallbackGradient: string;
  theme: DayVisualTheme;
  activities: string[];
}

export interface DestinationChapter {
  id: string;
  name: string;
  regionTag: string;
  daysLabel: string;
  primaryDay: number;
  elevation: string;
  moodTitle: string;
  description: string;
  image: string;
  fallbackGradient: string;
  accentHex: string;
  particleVariant: ParticleVariant;
  highlights: string[];
}

export interface RouteStop {
  id: string;
  name: string;
  subtitle: string;
  days: number[];
  elevation: string;
  modeToNext?: string;
  xPercent: number;
  yPercent: number;
}

export interface PackingCategory {
  id: string;
  category: string;
  items: { id: string; label: string; essential?: boolean }[];
}

export const TRIP_META = {
  title: 'THE HIMALAYAN ESCAPE',
  subtitle: '11 Days • 5 Destinations • One unforgettable journey',
  heroTagline: '11 DAYS. 5 DESTINATIONS. ENDLESS MEMORIES.',
  dateDisplay: '18 DECEMBER — 28 DECEMBER 2026',
  fullDateRange: '18 December – 28 December 2026',
  startDateISO: '2026-12-18T00:00:00+05:30',
  endDateISO: '2026-12-28T23:59:59+05:30',
  heroImage: '/images/hero-himalayas.jpg',
  overview: {
    startingPoint: 'Mumbai',
    mainDestinations:
      'Chandigarh, Kullu, Manali, Solang Valley, Kasol, Manikaran and Amritsar',
    returnPoint: 'Mumbai',
  },
  footerQuoteLine1: 'Every journey creates a story.',
  footerQuoteLine2: "This one's ours.",
  signature: 'by Raj Ghorpade',
  footerBrand: 'THE HIMALAYAN ESCAPE',
  footerDate: 'DECEMBER 2026',
} as const;

export const ITINERARY_DAYS: ItineraryDay[] = [
  {
    day: 1,
    dayPadded: '01',
    date: '18 December 2026',
    shortDate: '18 DEC',
    isoDate: '2026-12-18',
    routeTitle: 'Mumbai → Delhi',
    shortLabel: 'Mumbai → Delhi',
    destination: 'Mumbai → Delhi',
    category: 'Travel',
    categoryKind: 'travel',
    tagline: 'All aboard the overnight express as warm city twilight gives way to northern rails.',
    travelMode: 'Overnight Train (Mumbai → Delhi)',
    elevation: '14 m → 216 m',
    icon: 'TrainFront',
    image: '/images/day1-train.jpg',
    fallbackGradient: 'from-[#091322] via-[#1C2A45] to-[#7C3414]',
    theme: {
      moodLabel: 'City Twilight & Rails',
      accentHex: '#F59E0B',
      secondaryHex: '#93C5FD',
      glowRgba: 'rgba(245, 158, 11, 0.35)',
      ambientGradient: 'radial-gradient(circle at 75% 20%, rgba(245, 158, 11, 0.16), transparent 60%)',
      particleVariant: 'none',
    },
    activities: ['Board the train to Delhi.', 'Overnight train journey.'],
  },
  {
    day: 2,
    dayPadded: '02',
    date: '19 December 2026',
    shortDate: '19 DEC',
    isoDate: '2026-12-19',
    routeTitle: 'Delhi → Chandigarh',
    shortLabel: 'Chandigarh',
    destination: 'Delhi → Chandigarh',
    category: 'Arrival & Leisure',
    categoryKind: 'arrival',
    tagline: 'Warm evening lights in Delhi before settling into Chandigarh’s calm boulevards.',
    travelMode: 'Road Transfer (Delhi → Chandigarh)',
    elevation: '216 m → 321 m',
    icon: 'Building2',
    image: '/images/day2-delhi-chandigarh.jpg',
    fallbackGradient: 'from-[#101E33] via-[#3A2847] to-[#C25E28]',
    theme: {
      moodLabel: 'Warm Sunset Arrival',
      accentHex: '#FB923C',
      secondaryHex: '#FBBF24',
      glowRgba: 'rgba(251, 146, 60, 0.35)',
      ambientGradient: 'radial-gradient(circle at 70% 25%, rgba(251, 146, 60, 0.18), transparent 60%)',
      particleVariant: 'none',
    },
    activities: [
      'Arrive in Delhi.',
      'Transfer to Chandigarh.',
      'Hotel check-in.',
      'Leisure time.',
    ],
  },
  {
    day: 3,
    dayPadded: '03',
    date: '20 December 2026',
    shortDate: '20 DEC',
    isoDate: '2026-12-20',
    routeTitle: 'Chandigarh Sightseeing → Manali',
    shortLabel: 'Chandigarh → Manali',
    destination: 'Chandigarh → Manali',
    category: 'Sightseeing & Travel',
    categoryKind: 'sightseeing',
    tagline: 'Emerald gardens, serene blue lake waters, and an overnight climb into the Himalayas.',
    travelMode: 'Sightseeing & Overnight Bus to Manali',
    elevation: '321 m → 2,050 m',
    icon: 'Camera',
    image: '/images/day3-chandigarh.jpg',
    fallbackGradient: 'from-[#0B2226] via-[#163C32] to-[#1D4E6E]',
    theme: {
      moodLabel: 'Green Gardens & Lake',
      accentHex: '#38BDF8',
      secondaryHex: '#34D399',
      glowRgba: 'rgba(56, 189, 248, 0.35)',
      ambientGradient: 'radial-gradient(circle at 70% 20%, rgba(52, 211, 153, 0.16), transparent 60%)',
      particleVariant: 'mist',
    },
    activities: [
      'Visit Rock Garden.',
      'Visit Sukhna Lake.',
      'Explore the local market.',
      'Board the overnight bus to Manali.',
    ],
  },
  {
    day: 4,
    dayPadded: '04',
    date: '21 December 2026',
    shortDate: '21 DEC',
    isoDate: '2026-12-21',
    routeTitle: 'Kullu → Manali',
    shortLabel: 'Kullu → Manali',
    destination: 'Kullu → Manali',
    category: 'Adventure & Sightseeing',
    categoryKind: 'adventure',
    tagline: 'Glacial Beas rapids, towering deodar pine forests, and ancient hillside shrines.',
    travelMode: 'Rafting & Valley Transfer to Manali',
    elevation: '1,279 m → 2,050 m',
    icon: 'Mountain',
    image: '/images/day4-manali.jpg',
    fallbackGradient: 'from-[#081F1A] via-[#163C32] to-[#2B5D7C]',
    theme: {
      moodLabel: 'Pine Forests & Alpine River',
      accentHex: '#34D399',
      secondaryHex: '#7CD4FD',
      glowRgba: 'rgba(52, 211, 153, 0.36)',
      ambientGradient: 'radial-gradient(circle at 75% 20%, rgba(52, 211, 153, 0.18), transparent 60%)',
      particleVariant: 'alpine-blizzard',
    },
    activities: [
      'River rafting in Kullu.',
      'Transfer to Manali hotel.',
      'Visit Hadimba Temple.',
      'Visit Vashisht Hot Springs.',
      'Explore Mall Road.',
      'Visit Tibetan Monastery.',
    ],
  },
  {
    day: 5,
    dayPadded: '05',
    date: '22 December 2026',
    shortDate: '22 DEC',
    isoDate: '2026-12-22',
    routeTitle: 'Solang Valley',
    shortLabel: 'Solang Valley',
    destination: 'Solang Valley',
    category: 'Snow & Adventure',
    categoryKind: 'adventure',
    tagline: 'Into the mountains, chasing snow and adventure.',
    travelMode: 'Full-Day Mountain Excursion',
    elevation: '2,560 m Alpine Snow',
    icon: 'Snowflake',
    image: '/images/day5-solang.jpg',
    fallbackGradient: 'from-[#09172B] via-[#1E476E] to-[#7CD4FD]',
    theme: {
      moodLabel: 'Icy Peaks & Snowfall',
      accentHex: '#7CD4FD',
      secondaryHex: '#E0F2FE',
      glowRgba: 'rgba(124, 212, 253, 0.42)',
      ambientGradient: 'radial-gradient(circle at 75% 20%, rgba(124, 212, 253, 0.22), transparent 62%)',
      particleVariant: 'alpine-blizzard',
    },
    activities: [
      'Full-day excursion to Solang Valley.',
      'Explore the snow-covered surroundings.',
      'Enjoy available snow and adventure activities.',
    ],
  },
  {
    day: 6,
    dayPadded: '06',
    date: '23 December 2026',
    shortDate: '23 DEC',
    isoDate: '2026-12-23',
    routeTitle: 'Kullu → Kasol',
    shortLabel: 'Kullu → Kasol',
    destination: 'Kullu → Kasol',
    category: 'Camping & Celebration',
    categoryKind: 'adventure',
    tagline: 'Forest twilight, crackling campfire embers, and midnight DJ beats under pine stars.',
    travelMode: 'Transfer to Kasol Riverside Camp',
    elevation: '1,580 m Parvati Valley',
    icon: 'Flame',
    image: '/images/day6-kasol-camp.jpg',
    fallbackGradient: 'from-[#080F1E] via-[#261816] to-[#B44A1C]',
    theme: {
      moodLabel: 'Campfire Glow & Forest Night',
      accentHex: '#F97316',
      secondaryHex: '#FBBF24',
      glowRgba: 'rgba(249, 115, 22, 0.42)',
      ambientGradient: 'radial-gradient(circle at 75% 80%, rgba(249, 115, 22, 0.22), transparent 62%)',
      particleVariant: 'embers',
    },
    activities: [
      'Kullu activities.',
      'Transfer to Kasol.',
      'Check in at Kasol camp.',
      'Bonfire night.',
      'DJ night.',
    ],
  },
  {
    day: 7,
    dayPadded: '07',
    date: '24 December 2026',
    shortDate: '24 DEC',
    isoDate: '2026-12-24',
    routeTitle: 'Kasol → Manikaran → Amritsar',
    shortLabel: 'Kasol → Manikaran',
    destination: 'Kasol → Manikaran → Amritsar',
    category: 'Exploration & Overnight Travel',
    categoryKind: 'sightseeing',
    tagline: 'Steaming Parvati river gorge and sacred Manikaran springs before descending to Punjab.',
    travelMode: 'Sightseeing & Overnight Bus to Amritsar',
    elevation: '1,760 m → 234 m',
    icon: 'Landmark',
    image: '/images/day7-manikaran.jpg',
    fallbackGradient: 'from-[#0E2420] via-[#1E443B] to-[#6E5629]',
    theme: {
      moodLabel: 'Parvati Mist & Sacred Springs',
      accentHex: '#FBBF24',
      secondaryHex: '#5EEAD4',
      glowRgba: 'rgba(251, 191, 36, 0.34)',
      ambientGradient: 'radial-gradient(circle at 75% 25%, rgba(94, 234, 212, 0.14), transparent 60%)',
      particleVariant: 'mist',
    },
    activities: [
      'Kasol sightseeing.',
      'Visit Manikaran Sahib.',
      'Explore the hot springs.',
      'Explore Kasol Market.',
      'Board overnight bus to Amritsar.',
    ],
  },
  {
    day: 8,
    dayPadded: '08',
    date: '25 December 2026',
    shortDate: '25 DEC',
    isoDate: '2026-12-25',
    routeTitle: 'Amritsar',
    shortLabel: 'Wagah & Party',
    destination: 'Amritsar',
    category: 'Celebration & Sightseeing',
    categoryKind: 'sightseeing',
    tagline: 'Thunderous pride at the Wagah Border ceremony followed by a festive poolside night.',
    travelMode: 'Hotel Transfer & Wagah Border Excursion',
    elevation: '234 m Punjab Plains',
    icon: 'Flag',
    image: '/images/day8-wagah.jpg',
    fallbackGradient: 'from-[#161524] via-[#3A2815] to-[#D97706]',
    theme: {
      moodLabel: 'Warm Amber & Cultural Pride',
      accentHex: '#FBBF24',
      secondaryHex: '#F97316',
      glowRgba: 'rgba(251, 191, 36, 0.38)',
      ambientGradient: 'radial-gradient(circle at 75% 25%, rgba(251, 191, 36, 0.2), transparent 60%)',
      particleVariant: 'golden',
    },
    activities: [
      'Hotel transfer and check-in.',
      'Visit Wagah Border.',
      'Watch the Beating Retreat Ceremony.',
      'Return to hotel.',
      'Pool party.',
    ],
  },
  {
    day: 9,
    dayPadded: '09',
    date: '26 December 2026',
    shortDate: '26 DEC',
    isoDate: '2026-12-26',
    routeTitle: 'Amritsar',
    shortLabel: 'Golden Temple',
    destination: 'Amritsar',
    category: 'History & Spirituality',
    categoryKind: 'sightseeing',
    tagline: 'Luminous golden reflections on the Amrit Sarovar and timeless tribute at Jallianwala Bagh.',
    travelMode: 'City Heritage Walk',
    elevation: '234 m Old Amritsar',
    icon: 'Sparkles',
    image: '/images/day9-golden-temple.jpg',
    fallbackGradient: 'from-[#12121F] via-[#3E2E14] to-[#EAB308]',
    theme: {
      moodLabel: 'Golden Temple Radiance',
      accentHex: '#F59E0B',
      secondaryHex: '#FDE68A',
      glowRgba: 'rgba(245, 158, 11, 0.42)',
      ambientGradient: 'radial-gradient(circle at 70% 25%, rgba(245, 158, 11, 0.22), transparent 60%)',
      particleVariant: 'golden',
    },
    activities: ['Visit Golden Temple.', 'Visit Jallianwala Bagh.'],
  },
  {
    day: 10,
    dayPadded: '10',
    date: '27 December 2026',
    shortDate: '27 DEC',
    isoDate: '2026-12-27',
    routeTitle: 'Delhi → Mumbai',
    shortLabel: 'Delhi → Mumbai',
    destination: 'Delhi → Mumbai',
    category: 'Return Journey',
    categoryKind: 'travel',
    tagline: 'Evening skies fading into sunrise tracks as the return express carries stories southward.',
    travelMode: 'Transfer to Delhi & Overnight Return Train',
    elevation: '216 m → 14 m',
    icon: 'TrainFront',
    image: '/images/day10-return-train.jpg',
    fallbackGradient: 'from-[#091322] via-[#2B2240] to-[#C2410C]',
    theme: {
      moodLabel: 'Evening Sky to Sunrise',
      accentHex: '#FB7185',
      secondaryHex: '#F59E0B',
      glowRgba: 'rgba(251, 113, 133, 0.35)',
      ambientGradient: 'radial-gradient(circle at 75% 25%, rgba(251, 113, 133, 0.16), transparent 60%)',
      particleVariant: 'none',
    },
    activities: [
      'Transfer to Delhi.',
      'Board the return train to Mumbai.',
      'Overnight train journey.',
    ],
  },
  {
    day: 11,
    dayPadded: '11',
    date: '28 December 2026',
    shortDate: '28 DEC',
    isoDate: '2026-12-28',
    routeTitle: 'Mumbai',
    shortLabel: 'Mumbai Arrival',
    destination: 'Mumbai',
    category: 'Arrival',
    categoryKind: 'arrival',
    tagline: 'Morning arrival at Bandra Terminus at 9:15 AM — eleven days etched in memory.',
    travelMode: 'Train Arrival at Bandra Terminus (BDTS)',
    elevation: '14 m Coastal Return',
    icon: 'Home',
    image: '/images/day11-mumbai.jpg',
    fallbackGradient: 'from-[#101E33] via-[#472A3E] to-[#F59E0B]',
    theme: {
      moodLabel: 'Morning Homecoming',
      accentHex: '#F59E0B',
      secondaryHex: '#FDA4AF',
      glowRgba: 'rgba(245, 158, 11, 0.38)',
      ambientGradient: 'radial-gradient(circle at 75% 25%, rgba(245, 158, 11, 0.18), transparent 60%)',
      particleVariant: 'golden',
    },
    activities: [
      'Arrive at Bandra Terminus (BDTS).',
      'Scheduled arrival: 9:15 AM.',
      'Trip completed!',
    ],
  },
];

export const DESTINATION_CHAPTERS: DestinationChapter[] = [
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    regionTag: 'City Beautiful · Foothills',
    daysLabel: 'Days 02–03',
    primaryDay: 3,
    elevation: '321 m',
    moodTitle: 'Sculptures & Quiet Lake Waters',
    description:
      'Relax after the overnight rail journey before exploring the mosaic artistry of Rock Garden, Sukhna Lake reflections, and vibrant local markets.',
    image: '/images/dest-rock-garden.jpg',
    fallbackGradient: 'from-[#0B2226] via-[#163C32] to-[#1D4E6E]',
    accentHex: '#38BDF8',
    particleVariant: 'mist',
    highlights: ['Rock Garden', 'Sukhna Lake', 'Local Market'],
  },
  {
    id: 'kullu-manali',
    name: 'Kullu & Manali',
    regionTag: 'Beas Valley · Cedar Forests',
    daysLabel: 'Days 04 & 06',
    primaryDay: 4,
    elevation: '1,279 – 2,050 m',
    moodTitle: 'Rapids, Deodar Groves & Hot Springs',
    description:
      'Dive into glacial river rafting in Kullu before ascending through cedar forests to Hadimba Temple, Vashisht Hot Springs, Mall Road, and the Tibetan Monastery.',
    image: '/images/dest-kullu-beas.jpg',
    fallbackGradient: 'from-[#081F1A] via-[#163C32] to-[#2B5D7C]',
    accentHex: '#34D399',
    particleVariant: 'alpine-blizzard',
    highlights: ['Kullu River Rafting', 'Hadimba Temple', 'Vashisht Hot Springs', 'Mall Road'],
  },
  {
    id: 'solang',
    name: 'Solang Valley',
    regionTag: 'High Alpine Snow Point',
    daysLabel: 'Day 05',
    primaryDay: 5,
    elevation: '2,560 m',
    moodTitle: 'Powder Peaks & Cold Blue Light',
    description:
      'Full-day alpine immersion surrounded by towering snow-blanketed Himalayan walls, crisp mountain winds, and snow adventure sports.',
    image: '/images/day5-solang.jpg',
    fallbackGradient: 'from-[#09172B] via-[#1E476E] to-[#7CD4FD]',
    accentHex: '#7CD4FD',
    particleVariant: 'alpine-blizzard',
    highlights: ['Full-Day Excursion', 'Snow Slopes', 'Mountain Adventures'],
  },
  {
    id: 'kasol-manikaran',
    name: 'Kasol & Manikaran',
    regionTag: 'Parvati Valley · Pine Camp',
    daysLabel: 'Days 06–07',
    primaryDay: 6,
    elevation: '1,580 – 1,760 m',
    moodTitle: 'Campfire Embers & Geothermal Springs',
    description:
      'Unwind beneath towering pines with bonfire warmth and DJ night in Kasol, then wake up to Manikaran Sahib’s steaming springs and riverside bazaars.',
    image: '/images/dest-kasol-valley.jpg',
    fallbackGradient: 'from-[#080F1E] via-[#261816] to-[#B44A1C]',
    accentHex: '#F97316',
    particleVariant: 'embers',
    highlights: ['Kasol Camp', 'Bonfire & DJ Night', 'Manikaran Sahib', 'Hot Springs'],
  },
  {
    id: 'amritsar',
    name: 'Amritsar',
    regionTag: 'Punjab · Heritage & Gold',
    daysLabel: 'Days 08–09',
    primaryDay: 9,
    elevation: '234 m',
    moodTitle: 'Border Ceremony & Golden Reflections',
    description:
      'Feel the electric atmosphere of the Wagah Beating Retreat Parade and evening pool party before a serene morning at the Golden Temple and Jallianwala Bagh.',
    image: '/images/day9-golden-temple.jpg',
    fallbackGradient: 'from-[#12121F] via-[#3E2E14] to-[#EAB308]',
    accentHex: '#FBBF24',
    particleVariant: 'golden',
    highlights: ['Golden Temple', 'Jallianwala Bagh', 'Wagah Border', 'Pool Party'],
  },
  {
    id: 'manali-town',
    name: 'Manali Panorama',
    regionTag: 'High Altitude Ridge',
    daysLabel: 'Days 04–05 Base',
    primaryDay: 4,
    elevation: '2,050 m',
    moodTitle: 'Snow-Dusted Ridges Over Town',
    description:
      'Our mountain base nestled below snow-dusted pine ridges, connecting Kullu rapids, Solang snow slopes, and cosy winter evenings.',
    image: '/images/dest-manali-valley.jpg',
    fallbackGradient: 'from-[#09172B] via-[#163C32] to-[#7CD4FD]',
    accentHex: '#93C5FD',
    particleVariant: 'hero-snow',
    highlights: ['Tibetan Monastery', 'Mountain Base', 'Winter Evenings'],
  },
];

export const ROUTE_STOPS: RouteStop[] = [
  {
    id: 'mumbai-start',
    name: 'Mumbai',
    subtitle: 'Starting Point',
    days: [1],
    elevation: '14 m',
    modeToNext: 'Overnight Train',
    xPercent: 8,
    yPercent: 78,
  },
  {
    id: 'delhi-transit',
    name: 'Delhi',
    subtitle: 'Rail Gateway',
    days: [2, 10],
    elevation: '216 m',
    modeToNext: 'Road Transfer',
    xPercent: 22,
    yPercent: 60,
  },
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    subtitle: 'Rock Garden & Lake',
    days: [2, 3],
    elevation: '321 m',
    modeToNext: 'Overnight Bus',
    xPercent: 35,
    yPercent: 48,
  },
  {
    id: 'kullu',
    name: 'Kullu',
    subtitle: 'River Rafting Valley',
    days: [4, 6],
    elevation: '1,279 m',
    modeToNext: 'Mountain Road',
    xPercent: 48,
    yPercent: 34,
  },
  {
    id: 'manali',
    name: 'Manali',
    subtitle: 'Cedar Forests & Temples',
    days: [4],
    elevation: '2,050 m',
    modeToNext: 'Snow Excursion',
    xPercent: 60,
    yPercent: 22,
  },
  {
    id: 'solang',
    name: 'Solang Valley',
    subtitle: 'Snow Peak Summit',
    days: [5],
    elevation: '2,560 m',
    modeToNext: 'Valley Descent',
    xPercent: 72,
    yPercent: 14,
  },
  {
    id: 'kasol',
    name: 'Kasol & Manikaran',
    subtitle: 'Camp, Bonfire & Springs',
    days: [6, 7],
    elevation: '1,760 m',
    modeToNext: 'Overnight Bus',
    xPercent: 82,
    yPercent: 36,
  },
  {
    id: 'amritsar',
    name: 'Amritsar',
    subtitle: 'Wagah & Golden Temple',
    days: [8, 9],
    elevation: '234 m',
    modeToNext: 'Delhi → Return Train',
    xPercent: 90,
    yPercent: 62,
  },
  {
    id: 'mumbai-end',
    name: 'Mumbai (BDTS)',
    subtitle: 'Homecoming · 9:15 AM',
    days: [11],
    elevation: '14 m',
    xPercent: 94,
    yPercent: 82,
  },
];

export const DEFAULT_PACKING_LIST: PackingCategory[] = [
  {
    id: 'clothes',
    category: 'Clothes & Winter Wear',
    items: [
      { id: 'jacket', label: 'Insulated heavy winter / puffer jacket', essential: true },
      { id: 'thermals', label: 'Thermal innerwear (2–3 sets top & bottom)', essential: true },
      { id: 'sweaters', label: 'Fleece mid-layer & warm sweaters' },
      { id: 'socks', label: 'Woollen socks (4–5 pairs)' },
      { id: 'swimwear', label: 'Swimwear / extra change for Amritsar pool party' },
    ],
  },
  {
    id: 'accessories',
    category: 'Accessories',
    items: [
      { id: 'gloves-cap', label: 'Waterproof gloves, woollen beanie & muffler', essential: true },
      { id: 'footwear', label: 'Sturdy grip trekking / snow-friendly shoes', essential: true },
      { id: 'sunglasses', label: 'UV sunglasses for bright Solang snow glare' },
      { id: 'headscarf', label: 'Scarf / bandana for Golden Temple & Manikaran Sahib' },
      { id: 'neck-pillow', label: 'Inflatable neck pillow for overnight train & bus' },
    ],
  },
  {
    id: 'travel-essentials',
    category: 'Travel Essentials',
    items: [
      { id: 'gov-id', label: 'Original Govt. Photo ID (Aadhar / Passport)', essential: true },
      { id: 'tickets', label: 'Train tickets & trip booking confirmations', essential: true },
      { id: 'cash', label: 'Sufficient cash (limited ATMs in hill towns)' },
      { id: 'powerbank', label: 'High-capacity power bank (10,000+ mAh)', essential: true },
      { id: 'charger', label: 'Phone charger, cables & earphones' },
    ],
  },
  {
    id: 'personal-items',
    category: 'Personal Items',
    items: [
      { id: 'moisturizer', label: 'Rich moisturizer & SPF lip balm for cold dry winds' },
      { id: 'sunscreen', label: 'Sunscreen SPF 50+ (mountain sun & snow reflection)' },
      { id: 'meds', label: 'Personal prescriptions, motion-sickness & cold tablets', essential: true },
      { id: 'bottle', label: 'Insulated water bottle & hand sanitizer / wet wipes' },
      { id: 'camera', label: 'Camera / cleared storage for mountain shots' },
    ],
  },
];

export const TRIP_ESSENTIALS = {
  datesSummary: '18 December – 28 December 2026 (11 Days)',
  departureDetails: [
    'Day 1 (18 Dec): Board the train from Mumbai to Delhi.',
    'Overnight train journey to Delhi before Day 2 transfer to Chandigarh.',
  ],
  returnDetails: [
    'Day 10 (27 Dec): Transfer to Delhi and board the return overnight train to Mumbai.',
    'Day 11 (28 Dec): Arrive at Bandra Terminus (BDTS) · Scheduled arrival: 9:15 AM.',
  ],
  reminders: [
    'Layer up for December sub-zero chill in Solang Valley, Manali, and Kasol nights.',
    'Keep a small daypack handy for overnight bus transitions (Chandigarh → Manali, Kasol → Amritsar).',
    'Carry valid Government Photo ID for railway boarding, hotel check-ins, and Wagah Border.',
    'Carry a scarf or head-covering for serene visits to Manikaran Sahib and Golden Temple.',
  ],
} as const;
