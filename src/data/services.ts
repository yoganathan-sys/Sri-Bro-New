export interface ServiceItem {
  id: string;
  title: string;
  tamilTitle: string;
  shortDescription: string;
  description: string;
  features: string[];
  iconName: string; // key for lucide icon
  tag: string;
  actionText: string;
  sampleQuantity: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'wedding-function-supply',
    title: 'Wedding & Function Supply',
    tamilTitle: 'திருமண & விசேஷ ஆர்டர்கள்',
    shortDescription: 'Dedicated complete leaf & banana supply for marriage halls, receptions, and family celebrations.',
    description: 'We specialize in early-morning hall delivery before cooking and breakfast service commences. Provides pristine Full Dining Leaves (Muzhu Ilai) and auspicious fruit varieties (Poovan, Sevvazhai, Robusta) delivered directly to the Mandapam kitchen.',
    features: [
      'Guaranteed 4:00 AM delivery to any hall in Chennai & Bengaluru',
      'Special selection of Auspicious Red Bananas (Sevvazhai) & Poovan',
      'Fresh dew-cut leaves with zero tear guarantee',
      'Dedicated delivery executive coordination with your head caterer'
    ],
    iconName: 'Sparkles',
    tag: 'Priority Service',
    actionText: 'Enquire for Wedding',
    sampleQuantity: '500 - 3,000 Leaves + 10-30 Banana Bunches'
  },
  {
    id: 'banana-wholesale-supply',
    title: 'Banana Wholesale Supply',
    tamilTitle: 'மொத்த வாழை பழ விநியோகம்',
    shortDescription: 'Full truckload, crate, and bunch supplies for regional distributors and market mandis.',
    description: 'Direct procurement from Cauvery delta and Karnataka orchards. We supply consistent daily tonnage with natural ripening facilities, offering Robusta, Poovan, Rasthali, Nendran, and Elakki at mandi-beating wholesale rates.',
    features: [
      'Daily farm fresh dispatches direct to distribution points',
      'Graded and sorted for uniform finger length and weight',
      '100% calcium carbide-free, safe ripening methods',
      'Contract farming options for consistent year-round pricing'
    ],
    iconName: 'Truck',
    tag: 'High Volume',
    actionText: 'Get Wholesale Rates',
    sampleQuantity: '100 kg to Multiple Tons Daily'
  },
  {
    id: 'banana-leaf-store-supply',
    title: 'Banana Leaf Store Supply',
    tamilTitle: 'வாழை இலை கடைகளுக்கான சப்ளை',
    shortDescription: 'Daily morning roll-bundle supply for independent banana leaf vendors and market stalls.',
    description: 'Reliable recurring supply ensuring retail shop owners receive their inventory at 4:30 AM before their customers arrive. Standardized moisture-retaining bales ensure zero loss from wilting.',
    features: [
      'Punctual early morning delivery before retail opening hours',
      'Consistent daily bundled counts (200, 500, 1000 leaves)',
      'High leaf thickness that holds moisture throughout the day',
      'Competitive dealer margins and standing order facility'
    ],
    iconName: 'Store',
    tag: 'Daily Recurring',
    actionText: 'Set Daily Supply',
    sampleQuantity: '500 to 2,000 Leaves Daily'
  },
  {
    id: 'catering-business-supply',
    title: 'Catering Business Supply',
    tamilTitle: 'கேட்டரிங் நிறுவன சப்ளை',
    shortDescription: 'Customized leaf cuts and bananas tailored for large outdoor & indoor catering contractors.',
    description: 'We understand the speed and precision professional caterers need. From pre-cut dining leaves and round plate liners to fresh cooking bananas (Vazhakkai) and dessert fruits, we fulfill end-to-end event bills in a single reliable dispatch.',
    features: [
      'Pre-cut leaves save 10+ kitchen labor hours per event',
      'Plate-sized round cuts ready to insert into stainless buffet plates',
      'Combined delivery of leaves, dessert bananas, and raw cooking bananas',
      'On-call emergency dispatch support on event day'
    ],
    iconName: 'Utensils',
    tag: 'Contract Catering',
    actionText: 'Enquire for Catering',
    sampleQuantity: '1,000 to 10,000 Leaves per Event'
  },
  {
    id: 'bulk-orders',
    title: 'Bulk Orders & Corporate Canteens',
    tamilTitle: 'மொத்த கொள்முதல் ஆர்டர்கள்',
    shortDescription: 'Institutional supply agreements for corporate campuses, temple trusts, and hospital canteens.',
    description: 'Structured bulk supply agreements tailored for tech park cafeterias, educational institutions, community kitchens, and temple devasthanams with strict hygiene and billing protocols.',
    features: [
      'Standardized crate packaging with tamper-evident sealing',
      'Scheduled recurring weekly/monthly supply contracts',
      'Hassle-free direct WhatsApp / Phone ordering hotline',
      'Quality inspection report with every consignment'
    ],
    iconName: 'Boxes',
    tag: 'Institutional',
    actionText: 'Enquire Bulk Order',
    sampleQuantity: 'Weekly / Monthly Standing Tonnages'
  },
  {
    id: 'city-distribution',
    title: 'City Distribution (Chennai & Bengaluru)',
    tamilTitle: 'நகர அளவிலான விநியோகம்',
    shortDescription: 'Punctual point-to-point delivery covering all major zones in Chennai and Bengaluru.',
    description: 'Equipped with dedicated logistics vehicles ensuring moisture-controlled transit. Our drivers know wedding hall corridors, APMC loading docks, and hotel delivery bays for seamless drop-offs.',
    features: [
      'Real-time WhatsApp driver location updates',
      'Dedicated logistics routes covering Chennai & Bengaluru daily',
      'Ventilated covered transport preventing sun scorch and dust',
      'Doorstep unloading directly into kitchen / storage cold room'
    ],
    iconName: 'MapPin',
    tag: 'Logistics Ready',
    actionText: 'Check City Route',
    sampleQuantity: 'Local & Citywide Dispatch'
  },
  {
    id: 'export-enquiries',
    title: 'Export Enquiries & Interstate Supply',
    tamilTitle: 'ஏற்றுமதி & மாநிலங்களுக்கிடையேயான சப்ளை',
    shortDescription: 'Compliant packaging and grade-A sorting for overseas buyers and interstate merchants.',
    description: 'Export-grade packaging with high-density corrugated boxes, moisture absorbents, and temperature-tolerant packaging for international air-freight and inter-state logistics to Mumbai, Delhi, Hyderabad, and Gulf destinations.',
    features: [
      'Phytosanitary compliant leaf washing and grading',
      'Custom vacuum packing pouches for extended international shelf life',
      'Proximity to Chennai International Airport cargo terminal',
      'Assistance with export packing documentation'
    ],
    iconName: 'Globe2',
    tag: 'Interstate & Export',
    actionText: 'Enquire for Export',
    sampleQuantity: 'Consignment / Pallet Scale'
  }
];
