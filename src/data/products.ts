export interface ProductItem {
  id: string;
  name: string;
  tamilName: string;
  category: 'bananas' | 'leaves';
  subtitle: string;
  description: string;
  availableVarieties: string[];
  unit: string;
  minOrder: string;
  features: string[];
  idealFor: string[];
  image: string;
  badge?: string;
}

export const PRODUCTS_DATA: ProductItem[] = [
  // --- Category A: Fresh Bananas ---
  {
    id: 'robusta-grand-naine',
    name: 'Robusta / Grand Naine Bananas',
    tamilName: 'ரோபஸ்டா / பச்சை வாழை',
    category: 'bananas',
    subtitle: 'Premium Grade Thick-Skinned Wholesome Bananas',
    description: 'High-yield, long-shelf-life bananas sourced directly from certified orchards. Uniform finger size, naturally ripened, ideal for high-volume retail and event distribution.',
    availableVarieties: ['Grade-A 7-8 Inch Fingers', 'Whole Bunches (Thaar)', 'Packaged Crate Units (13-15 kg)'],
    unit: 'Per Crate / Bunch / Ton',
    minOrder: '5 Crates / 100 kg',
    features: [
      'Uniform fruit size with clean skin',
      'Naturally ethylene-ripened without harmful carbides',
      'Extended shelf life suitable for transit',
      'Consistent daily supply in bulk'
    ],
    idealFor: ['Retail Supermarkets', 'Wedding Feasts', 'Catering Companies', 'Export Consignments'],
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80',
    badge: 'High Bulk Demand'
  },
  {
    id: 'poovan-banana',
    name: 'Poovan Bananas',
    tamilName: 'பூவன் பழம்',
    category: 'bananas',
    subtitle: 'Aromatic, Tangy-Sweet Traditional South Indian Variety',
    description: 'The quintessential Tamil Nadu variety famous for its distinctive sweet and slight tangy taste. Golden yellow skin when ripe, exceptionally soft texture, highly preferred for temple pooja and traditional feasts.',
    availableVarieties: ['Full Bunch (Thaar)', 'Hand Clusters', 'Commercial Crate Boxes'],
    unit: 'Per Bunch / Crate (15 kg)',
    minOrder: '3 Bunches / 50 kg',
    features: [
      'Authentic native sweet aroma',
      'Rich golden peel with fine pulp',
      'Essential item for Tamil weddings & rituals',
      'Freshly cut bunches from Cauvery delta belt'
    ],
    idealFor: ['Weddings & Muhurtham', 'Temple Prasadam', 'Local Fruit Outlets', 'Traditional Catering'],
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=800&q=80',
    badge: 'Wedding Favorite'
  },
  {
    id: 'rasthali-banana',
    name: 'Rasthali Bananas',
    tamilName: 'ரஸ்தாளி பழம்',
    category: 'bananas',
    subtitle: 'Royal Sweet Silk-Texture Dessert Bananas',
    description: 'Renowned for its silky texture, delightful honey aroma, and thin peel. Sourced freshly from river delta groves and handled with protective cushioning to avoid bruise marks.',
    availableVarieties: ['Selected Large Bunches', 'Cleaned Cluster Boxes'],
    unit: 'Per Bunch / Box',
    minOrder: '3 Bunches / 45 kg',
    features: [
      'Thin peel with melt-in-mouth pulp',
      'High sugar brix value and supreme fragrance',
      'Gentle handling to preserve delicate skin',
      'Selected harvest at optimal maturity'
    ],
    idealFor: ['Luxury Catering', 'VIP Dining', 'Function Gift Baskets', 'Premium Fruit Markets'],
    image: 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&w=800&q=80',
    badge: 'Premium Dessert'
  },
  {
    id: 'sevvazhai-red-banana',
    name: 'Red Banana (Sevvazhai)',
    tamilName: 'செவ்வாழை',
    category: 'bananas',
    subtitle: 'Nutrient-Rich Exotic Red Bananas for Auspicious Functions',
    description: 'Distinctive maroon-red peel, creamy pinkish-flesh, and rich berry-like sweetness. An indispensable item for Tamil weddings, baby showers (Seemantham), and premium retail stalls.',
    availableVarieties: ['Heavy Bunches (18-24 kg)', 'Single Hand Trays', 'Export Pack Cartons'],
    unit: 'Per Bunch / Kilogram',
    minOrder: '2 Bunches / 40 kg',
    features: [
      'Stunning vibrant maroon peel',
      'Super rich in beta-carotene and antioxidants',
      'Essential auspicious item for wedding stages',
      'Carefully wrapped to prevent skin scarring'
    ],
    idealFor: ['Marriage Stages & Muhurtham Plates', 'Seemantham Functions', 'Export Inquiries', 'Nutraceutical Outlets'],
    image: 'https://images.unsplash.com/photo-1543218024-57a70143c369?auto=format&fit=crop&w=800&q=80',
    badge: 'Auspicious Special'
  },
  {
    id: 'nendran-banana',
    name: 'Nendran Bananas',
    tamilName: 'நேந்திரன் பழம்',
    category: 'bananas',
    subtitle: 'Firm, Rich Kerala Variety for Chips, Halwa & Culinary Use',
    description: 'Long thick golden fingers, high starch and firm texture. Perfect both ripe for table/dessert use and raw for traditional banana chips manufacturing and Kerala wedding feasts.',
    availableVarieties: ['Raw Unripened Grade-A (Chips Spec)', 'Naturally Ripened Golden Table Grade'],
    unit: 'Per Quintal / Crate',
    minOrder: '100 kg / 1 Quintal',
    features: [
      'High dry-matter content ideal for crispy frying',
      'Uniform sizing for commercial slicers',
      'Straight from farm to chips manufacturers',
      'Daily truckload supplies to Chennai & Bengaluru'
    ],
    idealFor: ['Banana Chips Manufacturers', 'Kerala Catering & Sadya', 'Snack Bakeries', 'Wholesale Markets'],
    image: 'https://images.unsplash.com/photo-1596386461350-326ccb383e9f?auto=format&fit=crop&w=800&q=80',
    badge: 'Industrial & Catering'
  },
  {
    id: 'elakki-yelakki-banana',
    name: 'Elakki / Yelakki Bananas',
    tamilName: 'ஏலக்கி / நெய் வாழை',
    category: 'bananas',
    subtitle: 'Petite, Fragrant, Honey-Sweet Mini Bananas',
    description: 'Small sized, highly fragrant bananas with thin yellow skin and luscious honey-sweet flavor. Widely demanded across Bengaluru and Chennai for lunch boxes, catering spreads, and temple offerings.',
    availableVarieties: ['Standard Bunches', 'Air-Ventilated Crate Packs (12 kg)'],
    unit: 'Per Crate / Bunch',
    minOrder: '5 Crates / 60 kg',
    features: [
      'Compact size loved by guests and kids',
      'Intense natural sweet flavor',
      'Direct sourcing from Karnataka & Hosur farm belts',
      'Consistent round-the-year availability'
    ],
    idealFor: ['Bengaluru & Chennai Tech Canteens', 'Wedding Dining Trays', 'Buffet Displays', 'Retail Stalls'],
    image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=800&q=80',
    badge: 'Bengaluru Top Seller'
  },
  {
    id: 'monthan-raw-cooking-banana',
    name: 'Monthan / Raw Cooking Bananas (Vazhakkai)',
    tamilName: 'மொந்தன் / வாழைக்காய்',
    category: 'bananas',
    subtitle: 'Sturdy Raw Green Bananas for Daily Catering & Bajji / Curry',
    description: 'Freshly harvested firm green Monthan bananas. Clean cylindrical shape with rich pulp, perfect for wedding bajji, catering curries, and industrial food processing.',
    availableVarieties: ['Direct Bunch Cuts', 'Gunny Bags (50 kg)', 'Plastic Crates (25 kg)'],
    unit: 'Per Bag / Crate / Ton',
    minOrder: '100 kg / 2 Bags',
    features: [
      'Hard, green, unripened culinary standard',
      'Fresh cut stems, zero sap bleeding on peel',
      'Thick meaty pulp with minimal peel wastage',
      'Mass volume daily supply capability'
    ],
    idealFor: ['Wedding Kitchens', 'Industrial Canteens', 'Mess & Hotel Chains', 'Vegetable Mandis'],
    image: 'https://images.unsplash.com/photo-1566393028639-d108a42c46a7?auto=format&fit=crop&w=800&q=80',
    badge: 'Bulk Kitchen Essential'
  },

  // --- Category B: Fresh Banana Leaves (Vazha Ilai) ---
  {
    id: 'full-dining-leaf-muzhu-ilai',
    name: 'Full Dining Banana Leaf (Muzhu Ilai)',
    tamilName: 'முழு வாழை இலை (தலை வாழை)',
    category: 'leaves',
    subtitle: 'Complete 3.5 to 4.5 Feet Traditional Feast Dining Leaf',
    description: 'Unblemished, broad, supple full banana leaves with intact tips (Thala Vazha Ilai). The ultimate choice for traditional South Indian wedding feasts, Seemantham, and VIP celebratory meals.',
    availableVarieties: ['Standard Length (3.5 - 4 ft)', 'Jumbo Wedding Cut (4.5+ ft)', 'Moisture-Sealed Bundles of 100 / 200'],
    unit: 'Bundle of 100 / 200 Pieces',
    minOrder: '200 Leaves (2 Bundles)',
    features: [
      'Washed and sanitized with pure natural water',
      'Pliable, tear-resistant leaf structure',
      'Retains deep emerald green color for 36+ hours',
      'Fresh morning harvest packed in breathable banana stem wrap'
    ],
    idealFor: ['Marriage Halls (Kalyana Mandapams)', 'Seemantham & Housewarmings', 'Luxury Traditional Feasts', 'VIP Reception Tables'],
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
    badge: 'Wedding Signature'
  },
  {
    id: 'tiffin-cut-leaf',
    name: 'Tiffin & Breakfast Cut Leaves (Tiffin Ilai)',
    tamilName: 'டிபன் வாழை இலை',
    category: 'leaves',
    subtitle: 'Uniform 2 to 2.5 Feet Precision Sized Leaves for Breakfast & Tiffin',
    description: 'Pre-cut to ideal breakfast table and thali proportions. Clean square-cut edges save kitchen prep time for caterers, hotels, and morning tiffin counters in Chennai and Bengaluru.',
    availableVarieties: ['2 Feet Square Cut', '2.5 Feet Medium Cut', 'Tied Bundles of 200 / 500 Pieces'],
    unit: 'Bundle of 200 / 500 Pieces',
    minOrder: '500 Leaves (1 Master Bundle)',
    features: [
      'Pre-trimmed stem rib for effortless table placement',
      'Zero prep time needed in busy kitchens',
      'Wrapped in moist cloth liners to preserve dew-freshness',
      'Uniform size minimizes table overflow and mess'
    ],
    idealFor: ['Hotel Morning Tiffin Buffets', 'Corporate Canteens', 'Evening Tiffin Catering', 'Mess & Fast Food Outlets'],
    image: 'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&w=800&q=80',
    badge: 'High Daily Volume'
  },
  {
    id: 'round-plate-cut-leaf',
    name: 'Round Plate Cut Leaves (Thattu Ilai)',
    tamilName: 'வட்ட தட்டு இலை',
    category: 'leaves',
    subtitle: 'Die-Cut Circular Banana Leaves for Stainless Steel & Melamine Plates',
    description: 'Machine-cut perfect circular banana leaf liners that fit seamlessly inside standard 10", 11", and 12" catering dining plates. Eliminates kitchen trimming labor and guarantees aesthetic hygiene.',
    availableVarieties: ['10-inch Diameter', '11-inch Standard Plate', '12-inch Large Plate', 'Vacuum/Pouch Packed 100s'],
    unit: 'Packs of 100 / 500 / 1000 Pieces',
    minOrder: '1000 Pieces',
    features: [
      'Precision machine-cut circular diameter',
      'No tearing or kitchen trimming required',
      'Food-grade wax-free 100% natural hygiene',
      'Compact packing easy to store in cold rooms'
    ],
    idealFor: ['Buffet Caterers', 'Restaurant Plate Liners', 'Party Halls', 'Food Stalls & Exhibitions'],
    image: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=800&q=80',
    badge: 'Ready-to-Serve'
  },
  {
    id: 'catering-bulk-leaf-bundles',
    name: 'Catering Wholesale Leaf Bundles (Kattu Ilai)',
    tamilName: 'மொத்த கட்டு இலை',
    category: 'leaves',
    subtitle: 'Heavy Commercial Bundles for Event Organizers & Leaf Retailers',
    description: 'Bulk packed field bundles of 500 and 1,000 leaves tied with natural plant fiber. Sourced from high-density leaf plantation varieties known for leaf elasticity and aromatic aroma when hot food is served.',
    availableVarieties: ['500-Leaf Roll Bundle', '1000-Leaf Jumbo Bale', 'Moisture Insulated Transport Pack'],
    unit: 'Bale of 500 / 1000 Leaves',
    minOrder: '1000 Leaves',
    features: [
      'Wholesale pricing tiered for event contractors',
      'Heavy-duty leaf texture that withstands heavy gravies and hot sambar',
      'Same-day harvest to hall dispatch coordination',
      'Emergency supplementary supplies on event day'
    ],
    idealFor: ['Wedding Caterers', 'Banana Leaf Retail Shops', 'Community Feasts (Annadhanam)', 'Convention Centers'],
    image: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=800&q=80',
    badge: 'Cost-Effective Bulk'
  },
  {
    id: 'export-grade-fresh-leaves',
    name: 'Export Graded Banana Leaves',
    tamilName: 'ஏற்றுமதி தர வாழை இலை',
    category: 'leaves',
    subtitle: 'Treated, Graded & Vacuum Packed for Interstate & International Transit',
    description: 'Strictly sorted leaves free from tears, spots, or dirt. Trimmed, sanitized, and vacuum sealed or wax-carton packed to preserve freshness during air-cargo or long-distance intercity transit.',
    availableVarieties: ['Vacuum Sealed Pouches of 50', 'Export Corrugated Boxes with Gel Packs'],
    unit: 'Cartons of 200 / 500 Leaves',
    minOrder: '500 Leaves (Export/Interstate Spec)',
    features: [
      'Strict quality screening: zero pest defects, zero leaf tears',
      'Double-ply moisture barrier packing',
      'Compliant with international phytosanitary standards',
      'Prompt clearance handling for airport cargo consignments'
    ],
    idealFor: ['International Exporters (Gulf, Europe, Singapore)', 'Interstate Long-Distance Buyers', 'Overseas Indian Restos'],
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
    badge: 'Export Quality'
  },
  {
    id: 'pooja-rituals-special-cut',
    name: 'Pooja & Rituals Fresh Leaf Sets',
    tamilName: 'பூஜை & விசேஷ இலை',
    category: 'leaves',
    subtitle: 'Sacred Untouched Banana Leaves for Mandir & Home Rituals',
    description: 'Carefully chosen tender green leaves harvested with traditional reverence. Specifically suited for Ganesha Chaturthi, Pongal, Diwali, Navratri, temple pujas, and homams.',
    availableVarieties: ['Single Tender Tip Leaf (Kuruthu Ilai)', 'Family Packs of 25 / 50'],
    unit: 'Pack of 25 / 50 Leaves',
    minOrder: '50 Leaves',
    features: [
      'Sacred tender bright green leaves',
      'Hand-picked without mechanical damage',
      'Packaged in clean cloth wrappers',
      'Early 4:00 AM dispatch for auspicious morning rituals'
    ],
    idealFor: ['Temple Trusts & Archakars', 'Festival Celebrations', 'Pooja Stores', 'Housewarming Ceremonies'],
    image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=800&q=80',
    badge: 'Rituals & Pooja'
  }
];
