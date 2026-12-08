export interface DestinationItem {
  id: string;
  name: string;
  subtitle: string;
  distanceFromTemple: string;
  description: string;
  bestTime: string;
  image: string;
}

export interface StayListing {
  id: string;
  name: string;
  category: "Hotels" | "Guest Houses" | "Dharamshalas";
  area: string;
  indicativeRange: string;
  highlights: string[];
  isDemo: true;
}

export interface TravelEssential {
  title: string;
  category: "Dining" | "Transport" | "Parking" | "Guidelines";
  summary: string;
  details: string[];
}

export const OFFICIAL_PORTALS = {
  templeCommittee: "https://shrimahakaleshwar.com/",
  mpTourismUjjain: "https://www.mptourism.com/destination-ujjain.php",
};

export const BHASMA_AARTI_INFO = {
  ritualWindow: "4:00 AM – 6:00 AM (Daily Pre-Dawn)",
  reportingWindow: "Entry generally begins around 12:30 AM – 2:30 AM (check official pass)",
  keyFacts: [
    {
      label: "Sacred Significance",
      text: "Mahakaleshwar is the only Dakshinamurti (south-facing) Jyotirlinga among the twelve Jyotirlingas. The pre-dawn Bhasma Aarti is a centuries-old ritual symbolizing transcendence beyond time.",
    },
    {
      label: "Dress Code & Etiquette",
      text: "Traditional attire is required for Garbhagriha/Nandi Hall entry when permitted (dhoti-sola for men, saree for women). Mobile phones, leather belts, and cameras are restricted inside.",
    },
    {
      label: "Verified Registration Only",
      text: "Permissions are issued exclusively by Shri Mahakaleshwar Temple Management Committee (SMTMC) with valid government photo ID (Aadhaar/Passport). This showcase does not issue or sell tickets.",
    },
  ],
};

export const UJJAIN_DESTINATIONS: DestinationItem[] = [
  {
    id: "ram-ghat",
    name: "Ram Ghat",
    subtitle: "Sacred Banks of River Shipra",
    distanceFromTemple: "~1.4 km",
    description:
      "The oldest bathing ghat on the holy Shipra River and the heart of Kumbh Simhastha. At dusk, hundreds of oil lamps illuminate the water during the serene Shipra Aarti.",
    bestTime: "Sunrise & Evening Aarti (6:00 PM – 7:30 PM)",
    image: "/frames/ezgif-frame-045.jpg",
  },
  {
    id: "harsiddhi-mata",
    name: "Harsiddhi Mata Temple",
    subtitle: "Revered Shakti Peetha",
    distanceFromTemple: "~450 m",
    description:
      "One of the 51 Shakti Peethas, celebrated for its twin towering Deepa Stambhas (lamp pillars) adorned with over a thousand oil lamps during Navratri and festive evenings.",
    bestTime: "Evening Lamp Lighting",
    image: "/frames/ezgif-frame-085.jpg",
  },
  {
    id: "kal-bhairav",
    name: "Kal Bhairav Temple",
    subtitle: "Guardian Deity of Ujjain",
    distanceFromTemple: "~5.5 km",
    description:
      "Dedicated to the fierce protector deity of Ujjain along the Shipra's banks, deeply woven into ancient Tantric and Shaivite traditions.",
    bestTime: "Morning (7:00 AM – 11:00 AM)",
    image: "/frames/ezgif-frame-125.jpg",
  },
  {
    id: "mangalnath",
    name: "Mangalnath Temple",
    subtitle: "Birthplace of Mars (Mangal)",
    distanceFromTemple: "~6.0 km",
    description:
      "Perched above the Shipra River, regarded in ancient Indian astronomy and Puranas as the clear meridian point and birthplace of planet Mars.",
    bestTime: "Tuesday Mornings & Sunset",
    image: "/frames/ezgif-frame-165.jpg",
  },
  {
    id: "sandipani-ashram",
    name: "Sandipani Ashram",
    subtitle: "Ancient Seat of Learning",
    distanceFromTemple: "~4.8 km",
    description:
      "The tranquil heritage ashram where Lord Krishna, Balarama, and Sudama received their education under Guru Sandipani beside Gomti Kund.",
    bestTime: "Morning Hours (8:00 AM – 12:00 PM)",
    image: "/frames/ezgif-frame-200.jpg",
  },
];

// Clearly labeled demo/sample accommodation listings for showcase UI
export const SAMPLE_STAYS: StayListing[] = [
  {
    id: "stay-1",
    name: "Sample Heritage Courtyard Hotel",
    category: "Hotels",
    area: "Near Mahakal Lok Corridor (Demo Area)",
    indicativeRange: "₹2,800 – ₹5,500 / night (Sample)",
    highlights: ["Walking distance to Corridor", "Pure Veg Dining", "Family Suites"],
    isDemo: true,
  },
  {
    id: "stay-2",
    name: "Sample Shipra View Residency",
    category: "Hotels",
    area: "Freeganj / Station Road (Demo Area)",
    indicativeRange: "₹2,200 – ₹4,200 / night (Sample)",
    highlights: ["10 min from Ujjain Jn", "24h Travel Desk", "Parking Available"],
    isDemo: true,
  },
  {
    id: "stay-3",
    name: "Sample Avantika Pilgrim Guest House",
    category: "Guest Houses",
    area: "Harsiddhi Marg (Demo Area)",
    indicativeRange: "₹1,200 – ₹2,400 / night (Sample)",
    highlights: ["Quiet Courtyard", "Hot Water", "Early Aarti Wake-up Support"],
    isDemo: true,
  },
  {
    id: "stay-4",
    name: "Sample Narmada Serenity Rooms",
    category: "Guest Houses",
    area: "Ram Ghat Road (Demo Area)",
    indicativeRange: "₹1,000 – ₹1,900 / night (Sample)",
    highlights: ["Close to Shipra Ghat", "Clean AC & Non-AC Rooms"],
    isDemo: true,
  },
  {
    id: "stay-5",
    name: "Sample Shri Mahakal Yatri Niwas",
    category: "Dharamshalas",
    area: "Temple Precinct (Demo Area)",
    indicativeRange: "₹400 – ₹900 / night (Sample)",
    highlights: ["Pilgrim Friendly", "Community Bhojanalaya", "Locker Facility"],
    isDemo: true,
  },
  {
    id: "stay-6",
    name: "Sample Avantika Samaj Dharamshala",
    category: "Dharamshalas",
    area: "Begum Bagh Road (Demo Area)",
    indicativeRange: "₹350 – ₹800 / night (Sample)",
    highlights: ["Budget Group Rooms", "24h Check-in Desk", "Walking Distance"],
    isDemo: true,
  },
];

export const TRAVEL_ESSENTIALS: TravelEssential[] = [
  {
    title: "Satvik & Local Dining",
    category: "Dining",
    summary: "Pure vegetarian eateries and temple bhojanalayas around the precinct.",
    details: [
      "Shri Mahakaleshwar Annakshetra offers subsidized prasad meals for pilgrims.",
      "Freeganj & Tower Chowk feature Malwa specialties: Dal Bafla, Poha-Jalebi, and Bhutte ka Kees.",
    ],
  },
  {
    title: "Reaching Ujjain",
    category: "Transport",
    summary: "Well-connected by rail and air via Indore.",
    details: [
      "Nearest Railhead: Ujjain Junction (UJN) — ~2 km from the temple (~10 min by e-rickshaw).",
      "Nearest Airport: Devi Ahilyabai Holkar Airport, Indore (IDR) — ~55 km (~1.5 hrs by road).",
    ],
  },
  {
    title: "Parking & Shuttle Zones",
    category: "Parking",
    summary: "Designated outer parking zones keep the corridor pedestrian-friendly.",
    details: [
      "Harihara / Char Dham Temple parking & Triveni Sangrahalaya parking serve Mahakal Lok visitors.",
      "Battery-operated e-carts assist senior citizens along the Mahakal Lok corridor.",
    ],
  },
  {
    title: "Visitor Guidelines",
    category: "Guidelines",
    summary: "Respectful conduct inside the sacred premises.",
    details: [
      "Carry original government photo ID for all special darshan or Bhasma Aarti passes.",
      "Use official cloakrooms for mobile phones, bags, and footwear before entering the sanctum queue.",
    ],
  },
];
