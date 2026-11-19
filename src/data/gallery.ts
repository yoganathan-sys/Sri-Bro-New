export interface GalleryItem {
  id: string;
  title: string;
  category: 'bananas' | 'leaves' | 'packaging' | 'transport';
  categoryLabel: string;
  description: string;
  imageUrl: string;
  altText: string;
  tag: string;
}

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gallery-leaves-bundle',
    title: 'Fresh Field Harvested Banana Leaves',
    category: 'leaves',
    categoryLabel: 'Banana Leaves',
    description: 'Dew-fresh large dining leaves harvested early morning, inspected for tear-free edges and supple flexibility.',
    imageUrl: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=80',
    altText: 'Vibrant green large banana leaves fresh from plantation',
    tag: 'Daily Harvest'
  },
  {
    id: 'gallery-bananas-poovan',
    title: 'Golden Sweet Poovan Bananas',
    category: 'bananas',
    categoryLabel: 'Fresh Bananas',
    description: 'Freshly harvested golden Poovan bunches ready for wedding catering and temple pooja distribution.',
    imageUrl: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=1000&q=80',
    altText: 'Golden yellow ripe Poovan bananas in natural light',
    tag: 'Auspicious'
  },
  {
    id: 'gallery-leaf-bundles-tied',
    title: 'Sorting & Moisture-Retaining Bundling',
    category: 'packaging',
    categoryLabel: 'Sorting & Packaging',
    description: 'Leaves sorted by length and bound with natural banana fiber to keep leaves pliable and moist during transit.',
    imageUrl: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=1000&q=80',
    altText: 'Traditional banana leaf bundle tied with natural plant fiber',
    tag: 'Careful Packaging'
  },
  {
    id: 'gallery-red-bananas-sevvazhai',
    title: 'Premium Sevvazhai (Red Banana) Bunches',
    category: 'bananas',
    categoryLabel: 'Fresh Bananas',
    description: 'Heavy, blemish-free red banana bunches carefully packed with padding for marriage stage display and VIP feasts.',
    imageUrl: 'https://images.unsplash.com/photo-1543218024-57a70143c369?auto=format&fit=crop&w=1000&q=80',
    altText: 'Rich maroon-red bananas bunch on display',
    tag: 'Wedding Favorite'
  },
  {
    id: 'gallery-banana-crates-loading',
    title: 'Loading & Wholesale Transport to Chennai & Bengaluru',
    category: 'transport',
    categoryLabel: 'Transportation',
    description: 'Protected ventilated vehicle loading for midnight express runs to Chennai and Bengaluru wholesale distribution hubs.',
    imageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1000&q=80',
    altText: 'Sorted high quality bananas ready for wholesale dispatch',
    tag: 'Express Dispatch'
  },
  {
    id: 'gallery-bananas-robusta-sorting',
    title: 'Grand Naine / Robusta Grading & Inspection',
    category: 'bananas',
    categoryLabel: 'Fresh Bananas',
    description: 'Strict manual quality sorting to ensure zero peel defects, uniform finger size, and maximum customer satisfaction.',
    imageUrl: 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&w=1000&q=80',
    altText: 'Clean fresh bananas cluster on table',
    tag: 'Quality Grading'
  },
  {
    id: 'gallery-catering-spread',
    title: 'Traditional Feast Spread on Fresh Leaves',
    category: 'leaves',
    categoryLabel: 'Banana Leaves',
    description: 'Full Dining Leaves (Muzhu Ilai) laid out for an authentic South Indian wedding banquet.',
    imageUrl: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=1000&q=80',
    altText: 'South Indian meal served traditionally on emerald green fresh banana leaf',
    tag: 'Banquet Dining'
  },
  {
    id: 'gallery-leaf-texture',
    title: 'Lush Fresh Leaf Texture & Water Repellency',
    category: 'packaging',
    categoryLabel: 'Sorting & Packaging',
    description: 'Natural wax coating on fresh leaves enhances dining hygiene and keeps food aromatic and appetizing.',
    imageUrl: 'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&w=1000&q=80',
    altText: 'Close up macro view of pristine green banana leaf veins',
    tag: '100% Natural'
  },
  {
    id: 'gallery-elakki-mini',
    title: 'Fresh Yelakki / Elakki Sweet Bananas',
    category: 'bananas',
    categoryLabel: 'Fresh Bananas',
    description: 'Sweet baby bananas packed in ventilated crates, widely supplied across Bengaluru hotels and IT canteens.',
    imageUrl: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=1000&q=80',
    altText: 'Crisp fresh sweet Elakki bananas in bundle',
    tag: 'Bengaluru Express'
  }
];
