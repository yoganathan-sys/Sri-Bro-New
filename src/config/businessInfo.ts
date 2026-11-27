export interface DeliveryHub {
  city: string;
  state: string;
  timing: string;
  coverage: string[];
  keyMarkets: string[];
  minimumLeadTime: string;
}

export interface PhoneInfo {
  display: string;
  tel: string;
  raw: string;
}

export interface BusinessConfig {
  companyName: string;
  tagline: string;
  shortDescription: string;
  phone: {
    display: string;
    tel: string;
    primary: PhoneInfo;
    secondary: PhoneInfo;
  };
  whatsapp: {
    display: string;
    number: string; // digits only with country code e.g. 916369595170
  };
  email: {
    address: string;
    display: string;
  };
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    pincode: string;
    full: string;
    landmark: string;
    googleMapsUrl: string;
  };
  operatingHours: {
    title: string;
    hours: string;
    dispatchSchedule: string;
  };
  deliveryHubs: DeliveryHub[];
  socials: {
    facebook: string;
    instagram: string;
    youtube: string;
  };
}

export const BUSINESS_CONFIG: BusinessConfig = {
  companyName: "Kavitha Industry",
  tagline: "Fresh Bananas & Banana Leaves, Supplied with Care.",
  shortDescription: "Your trusted partner for quality banana and fresh banana leaf supply. Serving wholesalers, retailers, wedding functions and catering businesses across Chennai & Bengaluru.",
  phone: {
    display: "+91 6369595170",
    tel: "+916369595170",
    primary: {
      display: "+91 6369595170",
      tel: "+916369595170",
      raw: "6369595170",
    },
    secondary: {
      display: "+91 8072615880",
      tel: "+918072615880",
      raw: "8072615880",
    },
  },
  whatsapp: {
    display: "+91 6369595170",
    number: "916369595170",
  },
  email: {
    address: "kavithat470@gmail.com",
    display: "kavithat470@gmail.com",
  },
  address: {
    line1: "Wholesale Mandi Gate 4, G-Block Complex",
    line2: "Near Koyambedu Wholesale Market Complex",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600092",
    full: "Wholesale Mandi Gate 4, G-Block Complex, Near Koyambedu Wholesale Market Complex, Chennai, Tamil Nadu - 600092",
    landmark: "Opposite Wholesale Banana Auction Yard",
    googleMapsUrl: "https://maps.google.com/?q=Koyambedu+Wholesale+Market+Complex+Chennai",
  },
  operatingHours: {
    title: "Wholesale & Event Dispatch Hours",
    hours: "24 Hours Service for Bulk & Event Orders",
    dispatchSchedule: "Daily Batch Dispatch: 4:00 AM (Morning) & 5:00 PM (Evening)",
  },
  deliveryHubs: [
    {
      city: "Chennai",
      state: "Tamil Nadu",
      timing: "Twice Daily Dispatch (4:00 AM & 5:00 PM)",
      coverage: [
        "Koyambedu Wholesale Hub",
        "T. Nagar & Central Chennai",
        "Tambaram, Chromepet & GST Road",
        "OMR & ECR Marriage Halls & Resorts",
        "Anna Nagar, Mogappair & Ambattur",
        "Porur, Poonamallee & Outer Ring Road",
        "All Major Kalyana Mandapams & Hotels"
      ],
      keyMarkets: ["Koyambedu Mandi", "Kothawal Chavadi", "Tambaram Market"],
      minimumLeadTime: "Same-day morning dispatch or scheduled event delivery"
    },
    {
      city: "Bengaluru",
      state: "Karnataka",
      timing: "Overnight Express Supply (Arrives by 5:00 AM Daily)",
      coverage: [
        "Kalasipalya & City Market (KR Market)",
        "Yeshwanthpur APMC Yard",
        "Electronic City, Bommanahalli & Hosur Road",
        "Whitefield, Marathahalli & East Bengaluru",
        "Jayanagar, JP Nagar & South Convention Centers",
        "Indiranagar, Koramangala & Central Canteens",
        "All Wedding Halls & Catering Hubs"
      ],
      keyMarkets: ["Kalasipalya Market", "Yeshwanthpur APMC", "Russell Market"],
      minimumLeadTime: "Order before 6:00 PM for next-morning 5:00 AM delivery"
    }
  ],
  socials: {
    facebook: "https://facebook.com/kavithaindustry",
    instagram: "https://instagram.com/kavithaindustry",
    youtube: "https://youtube.com/@kavithaindustry"
  }
};
