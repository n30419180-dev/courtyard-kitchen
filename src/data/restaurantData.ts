export type MenuCategory =
  | 'Starters'
  | 'Main Course'
  | 'Breads & Rice'
  | 'Beverages'
  | 'Desserts';

export type MenuFilterCategory = 'All' | MenuCategory;

export interface SignatureDish {
  id: string;
  name: string;
  description: string;
  priceInr: number;
  image: string;
  imageAlt: string;
  category: MenuCategory;
  isVegetarian: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceInr: number;
  category: MenuCategory;
  isVegetarian: boolean;
  note?: string;
}

export type GalleryPlateKey =
  | 'starters-plate'
  | 'main-course-plate'
  | 'dessert-plate'
  | 'courtyard-interior-plate'
  | 'dining-table-plate'
  | 'preparation-craft-plate';

export type GalleryCategory = 'All' | 'Cuisine' | 'Atmosphere & Craft';

export interface GalleryItem {
  id: string;
  plateKey: GalleryPlateKey;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  subjectLabel: string;
  caption: string;
  detailNote: string;
  accentTone: 'olive' | 'terracotta' | 'mustard';
}

export interface VisitReason {
  index: string;
  title: string;
  description: string;
}

export interface OpeningHourRow {
  days: string;
  lunch: string;
  dinner: string;
}

export const BRAND_INFO = {
  name: 'THE COURTYARD KITCHEN',
  tagline: 'Fresh Flavours. Warm Moments. Good Food.',
  cuisineLabel: 'Contemporary Indian Dining',
  studioCredit: 'Concept website designed by Digital Growth Studio.',
  demoBannerNotice:
    'Illustrative portfolio concept: all menu items, INR prices, hours, address, and contact details shown on this website are demonstration content only.',
  illustrativeAddress: '12 Courtyard Lane, Sample District, City 000001 (Illustrative Placeholder)',
  illustrativePhone: '+91 00000 00000 (Sample Placeholder)',
  illustrativeEmail: 'hello@courtyardkitchen.example (Sample Placeholder)',
  illustrativeLandmark: 'Opposite Sample Botanical Park, Courtyard Quarter',
};

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_courtyard_table_1796998651604.jpg',
  alt: 'An inviting contemporary Indian dining table set in warm afternoon sunlight with paneer curry, charred paneer tikka, saffron vegetable biryani, garlic naan, mint chutney, and cooling raita.',
};

export const ABOUT_MEDIA = {
  image: '/src/assets/images/about_courtyard_interior_1796998653191.jpg',
  alt: 'Sunlit interior of The Courtyard Kitchen with warm limewashed arches, olive green upholstered banquettes, oak dining tables, linen napkins, and potted indoor greenery.',
};

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    description: 'Marinated paneer with aromatic spices.',
    priceInr: 249,
    image: '/src/assets/images/dish_paneer_tikka_1796998655185.jpg',
    imageAlt: 'Grilled Paneer Tikka cubes with charred edges, roasted bell peppers, onions, fresh mint chutney, and lime wedge on a stoneware plate.',
    category: 'Starters',
    isVegetarian: true,
  },
  {
    id: 'butter-paneer-masala',
    name: 'Butter Paneer Masala',
    description: 'A rich, creamy paneer curry.',
    priceInr: 299,
    image: '/src/assets/images/dish_butter_paneer_1796998654016.jpg',
    imageAlt: 'Butter Paneer Masala in a stoneware bowl swirled with cream and garnished with fresh coriander and ginger alongside warm butter naan.',
    category: 'Main Course',
    isVegetarian: true,
  },
  {
    id: 'vegetable-biryani',
    name: 'Vegetable Biryani',
    description: 'Fragrant rice with vegetables and spices.',
    priceInr: 229,
    image: '/src/assets/images/dish_vegetable_biryani_1796998653736.jpg',
    imageAlt: 'Aromatic Vegetable Biryani in an earthen clay handi pot with saffron-tinted basmati rice, mint, fried onions, and cucumber raita.',
    category: 'Breads & Rice',
    isVegetarian: true,
  },
  {
    id: 'gulab-jamun',
    name: 'Gulab Jamun',
    description: 'Traditional sweet dumplings in syrup.',
    priceInr: 99,
    image: '/src/assets/images/dish_gulab_jamun_1796998655291.jpg',
    imageAlt: 'Three warm golden Gulab Jamun dumplings in cardamom syrup garnished with slivered pistachios and dried rose petals in a cream ceramic bowl.',
    category: 'Desserts',
    isVegetarian: true,
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Main Course',
  'Breads & Rice',
  'Beverages',
  'Desserts',
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters (5 items)
  {
    id: 'starter-paneer-tikka',
    name: 'Paneer Tikka',
    description: 'Marinated paneer cubes char-grilled with roasted peppers, onions, and mint chutney.',
    priceInr: 249,
    category: 'Starters',
    isVegetarian: true,
    note: 'House Favourite',
  },
  {
    id: 'starter-dahi-puri-chaat',
    name: 'Crisp Dahi Puri Chaat',
    description: 'Hollow crisp puris filled with spiced potatoes, chilled yogurt, tamarind glaze, and fine sev.',
    priceInr: 179,
    category: 'Starters',
    isVegetarian: true,
  },
  {
    id: 'starter-hara-bhara-kebab',
    name: 'Hara Bhara Kebab',
    description: 'Pan-seared spinach, green pea, and potato patties finished with toasted cumin and roasted cashew.',
    priceInr: 219,
    category: 'Starters',
    isVegetarian: true,
  },
  {
    id: 'starter-aloo-tikki-chole',
    name: 'Courtyard Aloo Tikki Chaat',
    description: 'Golden griddled potato medallions layered with spiced chickpeas, pomegranate, and mint-coriander drizzle.',
    priceInr: 189,
    category: 'Starters',
    isVegetarian: true,
  },
  {
    id: 'starter-tandoori-broccoli',
    name: 'Malai Tandoori Broccoli',
    description: 'Tender florets roasted in a mild cardamom-yogurt marinade with toasted sesame and lime.',
    priceInr: 239,
    category: 'Starters',
    isVegetarian: true,
  },

  // Main Course (5 items)
  {
    id: 'main-butter-paneer-masala',
    name: 'Butter Paneer Masala',
    description: 'Soft paneer simmered in a rich, velvety tomato-butter gravy finished with dried fenugreek and cream.',
    priceInr: 299,
    category: 'Main Course',
    isVegetarian: true,
    note: 'House Favourite',
  },
  {
    id: 'main-dal-courtyard',
    name: 'Slow-Simmered Black Dal',
    description: 'Creamy whole black lentils cooked gently with tomatoes, ginger, warm spices, and a touch of butter.',
    priceInr: 259,
    category: 'Main Course',
    isVegetarian: true,
  },
  {
    id: 'main-kadhai-subzi',
    name: 'Seasonal Kadhai Subzi',
    description: 'Garden vegetables tossed with crushed coriander seeds, bell peppers, and rustic onion-tomato masala.',
    priceInr: 249,
    category: 'Main Course',
    isVegetarian: true,
  },
  {
    id: 'main-palak-paneer',
    name: 'Lasooni Palak Paneer',
    description: 'Cottage cheese folded into bright, silky spiced spinach tempered with roasted garlic and cumin.',
    priceInr: 289,
    category: 'Main Course',
    isVegetarian: true,
  },
  {
    id: 'main-chana-masala',
    name: 'Amritsari Chana Masala',
    description: 'Hearty chickpeas simmered in an aromatic roasted-spice gravy with ginger juliennes and tangy amchur.',
    priceInr: 239,
    category: 'Main Course',
    isVegetarian: true,
  },

  // Breads & Rice (5 items)
  {
    id: 'bread-vegetable-biryani',
    name: 'Vegetable Biryani',
    description: 'Fragrant long-grain basmati rice layered with spiced seasonal vegetables, saffron, mint, and raita.',
    priceInr: 229,
    category: 'Breads & Rice',
    isVegetarian: true,
    note: 'House Favourite',
  },
  {
    id: 'bread-garlic-naan',
    name: 'Roasted Garlic & Coriander Naan',
    description: 'Soft tandoor-baked flatbread brushed with melted butter, roasted garlic, and fresh coriander.',
    priceInr: 79,
    category: 'Breads & Rice',
    isVegetarian: true,
  },
  {
    id: 'bread-lachha-paratha',
    name: 'Flaky Whole-Wheat Lachha Paratha',
    description: 'Crisp, multi-layered whole-wheat bread cooked on the griddle with a light brush of ghee.',
    priceInr: 69,
    category: 'Breads & Rice',
    isVegetarian: true,
  },
  {
    id: 'bread-tandoori-roti',
    name: 'Whole-Wheat Tandoori Roti',
    description: 'Classic puffed clay-oven wheat flatbread served warm plain or brushed with butter.',
    priceInr: 49,
    category: 'Breads & Rice',
    isVegetarian: true,
  },
  {
    id: 'bread-jeera-pulao',
    name: 'Aromatic Jeera Basmati Pulao',
    description: 'Fluffy aged basmati rice tempered with cracked cumin seeds, bay leaf, and fresh coriander.',
    priceInr: 159,
    category: 'Breads & Rice',
    isVegetarian: true,
  },

  // Beverages (5 items)
  {
    id: 'bev-mango-lassi',
    name: 'Cardamom Mango Lassi',
    description: 'Chilled churned yogurt blended with ripe Alphonso-style mango notes and a whisper of green cardamom.',
    priceInr: 129,
    category: 'Beverages',
    isVegetarian: true,
    note: 'Guest Choice',
  },
  {
    id: 'bev-nimbu-shikanji',
    name: 'Fresh Mint Nimbu Shikanji',
    description: 'Sparkling spiced lime cooler muddled with garden mint, roasted cumin, and black salt.',
    priceInr: 99,
    category: 'Beverages',
    isVegetarian: true,
  },
  {
    id: 'bev-masala-chaas',
    name: 'Roasted Cumin Masala Chaas',
    description: 'Light, cooling buttermilk whisked with toasted jeera, ginger, green chilli, and chopped coriander.',
    priceInr: 89,
    category: 'Beverages',
    isVegetarian: true,
  },
  {
    id: 'bev-kokum-cooler',
    name: 'Spiced Kokum & Ginger Cooler',
    description: 'Tangy coastal-inspired crimson cooler finished with fresh ginger juice and cracked ice.',
    priceInr: 119,
    category: 'Beverages',
    isVegetarian: true,
  },
  {
    id: 'bev-masala-chai',
    name: 'Courtyard Masala Chai',
    description: 'Assam-style tea brewed with crushed ginger, cardamom pods, cinnamon, and creamy milk.',
    priceInr: 79,
    category: 'Beverages',
    isVegetarian: true,
  },

  // Desserts (5 items)
  {
    id: 'des-gulab-jamun',
    name: 'Gulab Jamun',
    description: 'Warm, golden khoya dumplings steeped in cardamom-rose syrup with slivered pistachios.',
    priceInr: 99,
    category: 'Desserts',
    isVegetarian: true,
    note: 'House Favourite',
  },
  {
    id: 'des-kesar-rasmalai',
    name: 'Kesar Pista Rasmalai',
    description: 'Delicate poached paneer medallions chilled in saffron-infused reduced milk and crushed almonds.',
    priceInr: 139,
    category: 'Desserts',
    isVegetarian: true,
  },
  {
    id: 'des-malai-kulfi',
    name: 'Matka Malai Kulfi',
    description: 'Dense, slow-reduced traditional Indian ice cream served in an earthen pot with rose petals.',
    priceInr: 129,
    category: 'Desserts',
    isVegetarian: true,
  },
  {
    id: 'des-moong-dal-halwa',
    name: 'Warm Moong Dal Halwa',
    description: 'Rich, slow-roasted lentil pudding fragrant with ghee, cardamom, and toasted cashew slivers.',
    priceInr: 149,
    category: 'Desserts',
    isVegetarian: true,
  },
  {
    id: 'des-gulkand-phirni',
    name: 'Rose & Gulkand Phirni',
    description: 'Chilled ground-rice custard set in clay bowls and topped with sweet rose preserve and pistachio.',
    priceInr: 119,
    category: 'Desserts',
    isVegetarian: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-starters',
    plateKey: 'starters-plate',
    title: 'Small Plates & Street-Style Starters',
    category: 'Cuisine',
    subjectLabel: 'Indian Starters',
    caption: 'Smoky skewers, crisp chaat platters, and bright herb chutneys designed to begin every table gathering.',
    detailNote: 'Pairing vibrant textures—charred grill marks, crisp puris, and cooling yogurt—for relaxed sharing.',
    accentTone: 'terracotta',
  },
  {
    id: 'gallery-mains',
    plateKey: 'main-course-plate',
    title: 'Comforting Curries & Tandoor Breads',
    category: 'Cuisine',
    subjectLabel: 'Main-Course Dishes',
    caption: 'Velvety gravies and slow-simmered lentils served warm alongside blistered flatbreads and fragrant rice.',
    detailNote: 'Balanced warmth and familiar North Indian aromas tailored for family-style centre-table dining.',
    accentTone: 'olive',
  },
  {
    id: 'gallery-desserts',
    plateKey: 'dessert-plate',
    title: 'Cardamom, Rose & Festive Sweets',
    category: 'Cuisine',
    subjectLabel: 'Traditional Desserts',
    caption: 'Syrup-soaked classics, saffron-scented milk sweets, and chilled earthen-pot kulfis to linger over.',
    detailNote: 'A gentle sweet finish perfumed with green cardamom, crushed pistachios, and dried rose petals.',
    accentTone: 'mustard',
  },
  {
    id: 'gallery-interior',
    plateKey: 'courtyard-interior-plate',
    title: 'Sunlit Arches & Olive Banquettes',
    category: 'Atmosphere & Craft',
    subjectLabel: 'Restaurant Interiors',
    caption: 'Warm limewashed walls, woven pendant lights, and terracotta greenery create an unhurried neighbourhood retreat.',
    detailNote: 'Thoughtful daylight, comfortable seating, and natural textures suited to weekday lunches and weekend dinners.',
    accentTone: 'olive',
  },
  {
    id: 'gallery-table',
    plateKey: 'dining-table-plate',
    title: 'Shared Tables & Tactile Tableware',
    category: 'Atmosphere & Craft',
    subjectLabel: 'Dining Table Arrangements',
    caption: 'Hand-finished stoneware bowls, warm oak surfaces, soft cream linens, and brushed brass cutlery for effortless hosting.',
    detailNote: 'Every place setting is arranged to encourage passing bowls, unhurried conversation, and warm company.',
    accentTone: 'terracotta',
  },
  {
    id: 'gallery-prep',
    plateKey: 'preparation-craft-plate',
    title: 'Whole Spices & Aromatic Tempering',
    category: 'Atmosphere & Craft',
    subjectLabel: 'Food Preparation Details',
    caption: 'Green cardamom, cumin, star anise, and saffron threads carefully measured to layer gentle warmth into every dish.',
    detailNote: 'An editorial celebration of the foundational spices and everyday kitchen rituals behind Indian hospitality.',
    accentTone: 'mustard',
  },
];

export const VISIT_REASONS: VisitReason[] = [
  {
    index: '01',
    title: 'Freshly Inspired Flavours',
    description:
      'A thoughtful balance of familiar North Indian classics, bright street-food starters, and cooling beverages crafted for everyday enjoyment.',
  },
  {
    index: '02',
    title: 'A Welcoming Dining Space',
    description:
      'Natural daylight, warm earthy materials, and comfortable seating arranged so guests immediately feel relaxed and at home.',
  },
  {
    index: '03',
    title: 'Something for Every Occasion',
    description:
      'From casual weekday lunches and evening catch-ups with friends to celebratory family dinners, the menu scales gracefully for every table.',
  },
  {
    index: '04',
    title: 'A Place to Share Good Moments',
    description:
      'Generous plates designed for the centre of the table, encouraging unhurried meals, easy conversation, and memorable time together.',
  },
];

export const OPENING_HOURS: OpeningHourRow[] = [
  { days: 'Monday – Thursday', lunch: '12:00 PM – 3:30 PM', dinner: '6:30 PM – 10:30 PM' },
  { days: 'Friday – Saturday', lunch: '12:00 PM – 4:00 PM', dinner: '6:30 PM – 11:00 PM' },
  { days: 'Sunday', lunch: '12:00 PM – 4:00 PM', dinner: '6:30 PM – 10:30 PM' },
];

export const PREFERRED_TIME_SLOTS: string[] = [
  '12:30 PM (Lunch)',
  '1:30 PM (Lunch)',
  '2:30 PM (Lunch)',
  '7:00 PM (Dinner)',
  '7:30 PM (Dinner)',
  '8:00 PM (Dinner)',
  '8:30 PM (Dinner)',
  '9:00 PM (Dinner)',
];

export const GUEST_COUNT_OPTIONS: string[] = [
  '1 Guest',
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '7–8 Guests',
  '9–12 Guests',
  '12+ Guests (Group Enquiry)',
];
