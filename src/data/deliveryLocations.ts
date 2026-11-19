export interface DeliveryZone {
  id: string;
  city: string;
  state: string;
  tamilName: string;
  badge: string;
  heroNote: string;
  dispatchSchedule: {
    morning: string;
    evening: string;
  };
  orderCutoff: string;
  transitProtection: string;
  keyAreas: {
    name: string;
    description: string;
  }[];
  hallCoverage: string;
  hotline: string;
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    tamilName: 'சென்னை & புறநகர் பகுதிகள்',
    badge: 'Same-Day Twice-Daily Dispatch',
    heroNote: 'Direct wholesale distribution from Koyambedu wholesale yard with direct early 4:00 AM hall delivery across all Chennai zones.',
    dispatchSchedule: {
      morning: '4:00 AM - 7:00 AM (Early Breakfast & Muhurtham)',
      evening: '4:30 PM - 7:30 PM (Evening Receptions & Next-Day Prep)'
    },
    orderCutoff: 'Previous day 8:00 PM for early morning delivery; 12:00 PM for evening delivery',
    transitProtection: 'Packed in breathable banana trunk sheath with damp cloth padding to resist coastal humidity',
    keyAreas: [
      {
        name: 'Koyambedu Wholesale Hub & Central Chennai',
        description: 'Wholesale Mandi, Aminjikarai, Kilpauk, Egmore, Choolai, Broadway'
      },
      {
        name: 'T. Nagar, Kodambakkam & Nungambakkam',
        description: 'Retail stores, commercial leaf stalls, hotels, and restaurant chains'
      },
      {
        name: 'Tambaram, Chromepet & GST Corridor',
        description: 'Major marriage halls, community centers, and South Chennai residential caterers'
      },
      {
        name: 'OMR & ECR Coastal Hall Belt',
        description: 'Luxury wedding resorts, IT park cafeterias, and beachside reception venues'
      },
      {
        name: 'Anna Nagar, Mogappair & Ambattur',
        description: 'North-West Chennai catering clusters, industrial canteens, and local bazaars'
      },
      {
        name: 'Porur, Poonamallee & Outer Ring Road',
        description: 'Convention centers, university canteens, and regional vegetable mandis'
      }
    ],
    hallCoverage: 'Full coverage of all Kalyana Mandapams, Community Halls, and Hotel banquet kitchens with doorstep delivery.',
    hotline: '+91 98402 88456'
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    tamilName: 'பெங்களூரு & தொழில் நகரங்கள்',
    badge: 'Night Express Morning 5:00 AM Delivery',
    heroNote: 'Dedicated overnight express refrigerated/covered logistics from farm gate to Bengaluru APMC & wedding halls before dawn.',
    dispatchSchedule: {
      morning: '5:00 AM - 7:30 AM (Daily fresh arrival for morning caterers)',
      evening: 'Scheduled afternoon express for night corporate receptions'
    },
    orderCutoff: 'Previous day 6:00 PM for guaranteed next-morning 5:00 AM delivery in Bengaluru',
    transitProtection: 'Moisture-sealed high-ply cartons and tied rolls preserving crispness against cooler plateau air',
    keyAreas: [
      {
        name: 'Kalasipalya & KR Market (City Market)',
        description: 'Main wholesale trading docks, fruit mandis, and downtown retail vendors'
      },
      {
        name: 'Yeshwanthpur APMC Yard',
        description: 'North Bengaluru wholesale fruit auction center and mass distribution trucks'
      },
      {
        name: 'Jayanagar, JP Nagar & South Convention Hubs',
        description: 'Prominent traditional wedding halls, Brahmin caterers, and temple dining halls'
      },
      {
        name: 'Electronic City, Bommanahalli & Hosur Road',
        description: 'Tech campus food courts, industrial catering contractors, and hotel chains'
      },
      {
        name: 'Whitefield, Marathahalli & East Bengaluru',
        description: 'Major corporate convention venues, banquet clubs, and cloud kitchens'
      },
      {
        name: 'Indiranagar, Koramangala & Central Canteens',
        description: 'Darshinis, fine-dining South Indian restaurants, and festive events'
      }
    ],
    hallCoverage: 'Comprehensive coverage of all convention halls, temple dining halls, and banquet spaces in Bengaluru.',
    hotline: '+91 98402 88456'
  }
];
