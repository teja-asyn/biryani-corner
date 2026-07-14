import type { MenuCategory, MenuItem } from '@/types'

/** All categories extracted from the Biryani Corner menu PDF */
export const menuCategories: MenuCategory[] = [
  {
    id: 'biryani',
    name: 'Biryani Corner',
    description: 'Signature Hyderabadi dum biryanis layered with fragrant basmati and royal spices',
    icon: 'biryani',
  },
  {
    id: 'snacks-non-veg',
    name: 'Non-Vegetarian Starters',
    description: 'Crispy, fiery South Indian appetisers from our tawa and fryer',
    icon: 'starters',
  },
  {
    id: 'snacks-veg',
    name: 'Vegetarian Starters',
    description: 'Street-style chaats and golden fritters to begin your feast',
    icon: 'veg-starters',
  },
  {
    id: 'curries-non-veg',
    name: 'Curries Corner — Non-Veg',
    description: 'Slow-simmered gravies celebrating Andhra, Chettinad and Mughlai traditions',
    icon: 'curries',
  },
  {
    id: 'curries-veg',
    name: 'Curries Corner — Vegetarian',
    description: 'Creamy, aromatic vegetarian curries crafted with fresh produce',
    icon: 'veg-curries',
  },
  {
    id: 'rice',
    name: 'Rice Corner',
    description: 'Fragrant basmati preparations from steamed simplicity to saffron luxury',
    icon: 'rice',
  },
  {
    id: 'breads',
    name: 'Indian Breads from Tandoor',
    description: 'Hand-stretched naans and parathas baked in our clay tandoor',
    icon: 'breads',
  },
  {
    id: 'sides',
    name: 'Sides',
    description: 'Cooling raitas, chutneys and crisp accompaniments',
    icon: 'sides',
  },
  {
    id: 'desserts',
    name: 'Sweet Corner',
    description: 'Time-honoured Indian desserts to conclude your royal feast',
    icon: 'desserts',
  },
  {
    id: 'tandoori',
    name: 'Tandoori',
    description: 'Charcoal-kissed tandoor specials marinated in house spice blends',
    icon: 'tandoori',
  },
  {
    id: 'thali',
    name: 'Thali Corner',
    description: 'Complete royal platters with curries, rice, bread and sides',
    icon: 'thali',
  },
]

/** Every menu item and price sourced from the official menu PDF */
export const menuItems: MenuItem[] = [
  // ── Biryani Corner ──
  {
    id: 'biryani-special',
    name: 'Biryani Corner Special',
    price: 25.8,
    description:
      'Our crown jewel — a lavish dum biryani layered with premium basmati, saffron, fried onions and our secret masala blend, sealed and slow-cooked to perfection.',
    categoryId: 'biryani',
    isVeg: false,
    spiceLevel: 2,
    isPopular: true,
    isChefRecommendation: true,
  },
  {
    id: 'biryani-chicken-mutton',
    name: 'Biryani Chicken / Mutton',
    price: [
      { label: 'Chicken', price: 15.9 },
      { label: 'Mutton', price: 16.9 },
    ],
    description:
      'Classic Hyderabadi dum biryani with tender meat, aromatic rice and a medley of whole spices — the timeless favourite.',
    categoryId: 'biryani',
    isVeg: false,
    spiceLevel: 2,
    isPopular: true,
  },
  {
    id: 'dum-ka-biryani',
    name: 'Dum Ka Chicken Biryani / Mutton Biryani',
    price: [
      { label: 'Chicken', price: 17.9 },
      { label: 'Mutton', price: 18.9 },
    ],
    description:
      'Slow-cooked on dum with rich masala gravy folded into fragrant basmati — deep, soulful flavours in every grain.',
    categoryId: 'biryani',
    isVeg: false,
    spiceLevel: 2,
    isChefRecommendation: true,
  },
  {
    id: 'gongura-biryani',
    name: 'Gongura Chicken Biryani / Mutton Biryani',
    price: 17.9,
    description:
      'Andhra-inspired biryani with tangy gongura (sorrel leaves) lending a distinctive sour-spicy note to the rice.',
    categoryId: 'biryani',
    isVeg: false,
    spiceLevel: 3,
    isPopular: true,
  },
  {
    id: 'chicken-fry-piece-biryani',
    name: 'Chicken Fry Piece Biryani',
    price: 18.9,
    description:
      'Crispy fried chicken pieces nestled in spiced basmati — a textural masterpiece of crunch and aroma.',
    categoryId: 'biryani',
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'mutton-fry-piece-biryani',
    name: 'Mutton Fry Piece Biryani',
    price: 17.9,
    description:
      'Succulent mutton fry pieces layered with golden rice, caramelised onions and house biryani masala.',
    categoryId: 'biryani',
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'chicken-65-biryani',
    name: 'Chicken 65 Biryani',
    price: 14.9,
    description:
      'Fiery Chicken 65 tossed with spiced basmati — a bold fusion of South Indian heat and Hyderabadi elegance.',
    categoryId: 'biryani',
    isVeg: false,
    spiceLevel: 3,
    isPopular: true,
  },
  {
    id: 'egg-biryani',
    name: 'Egg Biryani',
    price: 15.9,
    description:
      'Hard-boiled eggs marinated in masala and layered with fragrant dum rice — comfort food elevated.',
    categoryId: 'biryani',
    isVeg: false,
    spiceLevel: 1,
  },
  {
    id: 'gobi-65-biryani',
    name: 'Gobi 65 Biryani',
    price: 15.9,
    description:
      'Crispy cauliflower 65 folded into spiced basmati — a vegetarian biryani with serious attitude.',
    categoryId: 'biryani',
    isVeg: true,
    spiceLevel: 2,
  },
  {
    id: 'guttu-vankai-biryani',
    name: 'Guttu Vankai Biryani',
    price: 15.9,
    description:
      'Stuffed baby eggplants cooked Andhra-style, then layered with aromatic rice for an earthy, luxurious bite.',
    categoryId: 'biryani',
    isVeg: true,
    spiceLevel: 2,
    isChefRecommendation: true,
  },
  {
    id: 'paneer-65-biryani',
    name: 'Paneer 65 Biryani',
    price: 15.9,
    description:
      'Cubes of paneer 65 mingled with saffron-kissed rice — creamy, spicy and utterly indulgent.',
    categoryId: 'biryani',
    isVeg: true,
    spiceLevel: 2,
  },

  // ── Non-Vegetarian Starters ──
  {
    id: 'chicken-555',
    name: 'Chicken 555',
    price: 14.9,
    description:
      'Hyderabad\'s legendary dry-fried chicken — intensely spiced, deeply caramelised and irresistibly crunchy.',
    categoryId: 'snacks-non-veg',
    isVeg: false,
    spiceLevel: 3,
    isPopular: true,
  },
  {
    id: 'chicken-65',
    name: 'Chicken 65',
    price: 14.9,
    description:
      'Deep-fried chicken tossed with curry leaves, green chillies and yogurt marinade — a Chennai classic.',
    categoryId: 'snacks-non-veg',
    isVeg: false,
    spiceLevel: 3,
    isPopular: true,
  },
  {
    id: 'chilli-chicken',
    name: 'Chilli Chicken',
    price: 14.9,
    description:
      'Crispy chicken wok-tossed in a glossy Indo-Chinese sauce with capsicum and spring onions.',
    categoryId: 'snacks-non-veg',
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'chicken-pakora',
    name: 'Chicken Pakora',
    price: 14.9,
    description:
      'Tender chicken morsels coated in spiced gram flour batter and fried to golden perfection.',
    categoryId: 'snacks-non-veg',
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'chicken-lollipops',
    name: 'Chicken Lollipops',
    price: 14.9,
    description:
      'Frenched chicken drumettes marinated in secret spices and fried until crisp outside, juicy within.',
    categoryId: 'snacks-non-veg',
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'mirapa-kodi',
    name: 'Mirapa Kodi',
    price: 14.9,
    description:
      'Andhra-style green chilli chicken — fiery, tangy and packed with the punch of fresh mirchi.',
    categoryId: 'snacks-non-veg',
    isVeg: false,
    spiceLevel: 3,
  },
  {
    id: 'apollo-fish',
    name: 'Apollo Fish',
    price: 15.9,
    description:
      'Hyderabadi bar snack legend — boneless fish fillets in a bold, spicy masala crust.',
    categoryId: 'snacks-non-veg',
    isVeg: false,
    spiceLevel: 3,
    isChefRecommendation: true,
  },
  {
    id: 'tawa-fish-fry',
    name: 'Tawa Fish Fry (3pcs)',
    price: 15.9,
    description:
      'Three pieces of fresh fish pan-seared on a hot tawa with coastal spice rub and lemon.',
    categoryId: 'snacks-non-veg',
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'royyalu-fry',
    name: 'Royyalu Fry',
    price: 16.9,
    description:
      'Coastal Andhra prawns flash-fried with garlic, curry leaves and a whisper of red chilli.',
    categoryId: 'snacks-non-veg',
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'royyala-65',
    name: 'Royyala 65',
    price: 16.9,
    description:
      'Juicy prawns in the signature 65 masala — yogurt-tenderised, spice-crusted and deeply satisfying.',
    categoryId: 'snacks-non-veg',
    isVeg: false,
    spiceLevel: 3,
  },

  // ── Vegetarian Starters ──
  {
    id: 'samosa-chat',
    name: 'Samosa Chat (1pc)',
    price: 9.9,
    description:
      'Crushed samosa topped with tangy tamarind chutney, yogurt, sev and fresh coriander.',
    categoryId: 'snacks-veg',
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: 'papri-chat',
    name: 'Papri Chat (BC\'s Special Chat)',
    price: 10.9,
    description:
      'Our house-special chaat with crisp papdi, chickpeas, potatoes and a symphony of chutneys.',
    categoryId: 'snacks-veg',
    isVeg: true,
    spiceLevel: 1,
    isPopular: true,
    isChefRecommendation: true,
  },
  {
    id: 'aloo-tikki',
    name: 'Aloo Tikki (2pc)',
    price: 10.9,
    description:
      'Two golden potato patties pan-fried until crisp, served with mint and tamarind chutneys.',
    categoryId: 'snacks-veg',
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: 'mirapakaya-bajji',
    name: 'Mirapakaya Bajji (5pc)',
    price: 10.9,
    description:
      'Five large green chillies stuffed, battered and fried — an Andhra teatime delicacy.',
    categoryId: 'snacks-veg',
    isVeg: true,
    spiceLevel: 3,
  },
  {
    id: 'samosa',
    name: 'Samosa (3pc)',
    price: 9.9,
    description:
      'Three flaky pastry triangles filled with spiced potatoes and peas — the quintessential Indian snack.',
    categoryId: 'snacks-veg',
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: 'chilli-paneer',
    name: 'Chilli Paneer',
    price: 13.9,
    description:
      'Cottage cheese cubes tossed in a sweet-spicy Indo-Chinese glaze with bell peppers.',
    categoryId: 'snacks-veg',
    isVeg: true,
    spiceLevel: 2,
    isPopular: true,
  },
  {
    id: 'paneer-65',
    name: 'Paneer 65',
    price: 13.9,
    description:
      'Crispy fried paneer in the iconic 65 masala — bold, tangy and utterly moreish.',
    categoryId: 'snacks-veg',
    isVeg: true,
    spiceLevel: 2,
  },
  {
    id: 'gobi-65',
    name: 'Gobi 65',
    price: 13.9,
    description:
      'Cauliflower florets deep-fried and tossed in fiery South Indian 65 seasoning.',
    categoryId: 'snacks-veg',
    isVeg: true,
    spiceLevel: 2,
  },

  // ── Curries Corner — Non-Veg ──
  {
    id: 'andhra-chicken-curry',
    name: 'Andhra Chicken Curry',
    price: 18.9,
    description:
      'Bold Andhra-style chicken in a fiery red gravy with tamarind, curry leaves and ground spices.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 3,
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    price: 18.9,
    description:
      'Tandoori chicken simmered in a velvety tomato-butter sauce enriched with cream and fenugreek.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 1,
    isPopular: true,
    isChefRecommendation: true,
  },
  {
    id: 'chicken-chukka',
    name: 'Chicken Chukka',
    price: 18.9,
    description:
      'Chettinad dry-fried chicken with roasted spices, black pepper and caramelised onions.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 3,
  },
  {
    id: 'chicken-chettinad',
    name: 'Chicken Chettinad',
    price: 18.9,
    description:
      'Tamil Nadu\'s finest — chicken in a peppery, coconut-based gravy with freshly ground masala.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 3,
  },
  {
    id: 'chicken-gongura',
    name: 'Chicken Gongura',
    price: 18.9,
    description:
      'Tangy sorrel leaf gravy enveloping tender chicken — a beloved Andhra comfort dish.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'chicken-tikka-masala',
    name: 'Chicken Tikka Masala',
    price: 18.9,
    description:
      'Chargrilled tikka pieces bathed in a rich, spiced tomato-cream gravy.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 2,
    isPopular: true,
  },
  {
    id: 'saag-chicken',
    name: 'Saag Chicken',
    price: 18.9,
    description:
      'Tender chicken simmered in a lush spinach purée with garlic, ginger and garam masala.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 1,
  },
  {
    id: 'chicken-vindaloo',
    name: 'Chicken Vindaloo',
    price: 18.9,
    description:
      'Goan-Portuguese heritage curry with vinegar, Kashmiri chilli and bold aromatics.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 3,
  },
  {
    id: 'lamb-curry',
    name: 'Lamb Curry',
    price: 19.9,
    description:
      'Slow-braised lamb in a deeply flavoured onion-tomato gravy — fall-off-the-bone tender.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'gongura-mutton',
    name: 'Gongura Mutton',
    price: 19.9,
    description:
      'Mutton cooked low and slow with tangy gongura leaves — an Andhra royal preparation.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 2,
    isChefRecommendation: true,
  },
  {
    id: 'lamb-saag',
    name: 'Lamb Saag',
    price: 19.9,
    description:
      'Succulent lamb pieces in a creamy spinach gravy infused with whole spices.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 1,
  },
  {
    id: 'lamb-kurma',
    name: 'Lamb Kurma',
    price: 19.9,
    description:
      'Mild, luxurious lamb curry with cashew, coconut and delicate whole spices.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 1,
  },
  {
    id: 'lamb-vindaloo',
    name: 'Lamb Vindaloo',
    price: 19.9,
    description:
      'Fiery Goan lamb vindaloo with vinegar tang and layers of chilli heat.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 3,
  },
  {
    id: 'fish-malabar',
    name: 'Fish Malabar',
    price: 21.9,
    description:
      'Kerala coastal fish curry with coconut milk, kokum and Malabar spice blend.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 2,
  },
  {
    id: 'bcs-fish-curry',
    name: "BC's Fish Curry",
    price: 21.9,
    description:
      'Our signature house fish curry — tangy, aromatic and crafted from a guarded family recipe.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 2,
    isPopular: true,
    isChefRecommendation: true,
  },
  {
    id: 'kerala-prawn-curry',
    name: 'Kerala Prawn Curry',
    price: 22.9,
    description:
      'Fresh prawns in a coconut-based Kerala gravy with curry leaves and raw mango.',
    categoryId: 'curries-non-veg',
    isVeg: false,
    spiceLevel: 2,
  },

  // ── Curries Corner — Vegetarian ──
  {
    id: 'dal-tadka',
    name: 'Dal Tadka',
    price: 13.9,
    description:
      'Yellow lentils tempered with ghee, cumin, garlic and dried red chillies.',
    categoryId: 'curries-veg',
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: 'gutti-vankaya',
    name: 'Gutti Vankaya',
    price: 15.9,
    description:
      'Baby eggplants stuffed with peanut-coconut masala and slow-cooked Andhra-style.',
    categoryId: 'curries-veg',
    isVeg: true,
    spiceLevel: 2,
    isChefRecommendation: true,
  },
  {
    id: 'mix-veg-korma',
    name: 'Mix Veg Korma',
    price: 15.9,
    description:
      'Seasonal vegetables in a mild cashew-coconut gravy — elegant and comforting.',
    categoryId: 'curries-veg',
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: 'malai-kofta',
    name: 'Malai Kofta',
    price: 16.9,
    description:
      'Soft paneer-potato dumplings in a rich, creamy tomato-onion sauce.',
    categoryId: 'curries-veg',
    isVeg: true,
    spiceLevel: 1,
    isPopular: true,
  },
  {
    id: 'kadai-paneer',
    name: 'Kadai Paneer',
    price: 16.9,
    description:
      'Paneer and capsicum wok-tossed in a coarse kadai masala with tomatoes and coriander.',
    categoryId: 'curries-veg',
    isVeg: true,
    spiceLevel: 2,
  },
  {
    id: 'palak-paneer',
    name: 'Palak Paneer',
    price: 16.9,
    description:
      'Cottage cheese cubes nestled in a vibrant, silky spinach gravy.',
    categoryId: 'curries-veg',
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: 'paneer-lababdar',
    name: 'Paneer Lababdar',
    price: 16.9,
    description:
      'Paneer in a luscious tomato-cashew gravy with a hint of cream and kasuri methi.',
    categoryId: 'curries-veg',
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    price: 16.9,
    description:
      'Silken paneer in a buttery, mildly sweet tomato gravy — a vegetarian classic.',
    categoryId: 'curries-veg',
    isVeg: true,
    spiceLevel: 1,
    isPopular: true,
  },

  // ── Rice Corner ──
  {
    id: 'fried-rice-veg-egg',
    name: 'Fried Rice Vegetable / Egg',
    price: 13.9,
    description:
      'Wok-tossed basmati with seasonal vegetables or egg, soy and subtle Indo-Chinese seasoning.',
    categoryId: 'rice',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'fried-rice-chicken',
    name: 'Fried Rice Chicken',
    price: 14.9,
    description:
      'Fragrant fried rice with tender chicken pieces, spring onion and house spice blend.',
    categoryId: 'rice',
    isVeg: false,
    spiceLevel: 1,
  },
  {
    id: 'curd-rice',
    name: 'Curd (Yoghurt) Rice',
    price: 11.9,
    description:
      'South Indian comfort — cooled rice folded with yogurt, tempered mustard seeds and curry leaves.',
    categoryId: 'rice',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'jeera-rice',
    name: 'Jeera (Cumin) Rice',
    price: 9.0,
    description:
      'Basmati rice tempered with roasted cumin seeds in ghee — simple and aromatic.',
    categoryId: 'rice',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'saffron-rice',
    name: 'Saffron Rice',
    price: 8.0,
    description:
      'Golden basmati infused with premium saffron strands — a regal accompaniment.',
    categoryId: 'rice',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'steamed-basmati-rice',
    name: 'Steamed Basmati Rice',
    price: 7.0,
    description:
      'Fluffy long-grain basmati steamed to perfection — the ideal canvas for curries.',
    categoryId: 'rice',
    isVeg: true,
    spiceLevel: 0,
  },

  // ── Indian Breads from Tandoor ──
  {
    id: 'plain-naan',
    name: 'Plain Naan',
    price: 3.9,
    description: 'Soft leavened flatbread baked in the tandoor until lightly charred.',
    categoryId: 'breads',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'garlic-naan',
    name: 'Garlic Naan',
    price: 4.9,
    description: 'Naan brushed with garlic butter and fresh coriander — a timeless pairing.',
    categoryId: 'breads',
    isVeg: true,
    spiceLevel: 0,
    isPopular: true,
  },
  {
    id: 'wholemeal-roti',
    name: 'Wholemeal Roti',
    price: 4.9,
    description: 'Whole wheat roti cooked on the tawa — wholesome and hearty.',
    categoryId: 'breads',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'butter-naan',
    name: 'Butter Naan',
    price: 5.5,
    description: 'Classic naan generously brushed with melted butter.',
    categoryId: 'breads',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'cheese-naan',
    name: 'Cheese Naan',
    price: 5.9,
    description: 'Naan stuffed with melted cheese — indulgent and pull-apart soft.',
    categoryId: 'breads',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'cheese-garlic-naan',
    name: 'Cheese & Garlic Naan',
    price: 6.9,
    description: 'The ultimate naan — cheese-stuffed with aromatic garlic butter.',
    categoryId: 'breads',
    isVeg: true,
    spiceLevel: 0,
    isPopular: true,
  },
  {
    id: 'peshwari-naan',
    name: 'Peshwari Naan',
    price: 5.9,
    description: 'Sweet naan filled with coconut, sultanas and nuts — a Mughlai treat.',
    categoryId: 'breads',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'lacha-paratha',
    name: 'Lacha Paratha',
    price: 5.9,
    description: 'Flaky layered paratha with visible crisp strands — perfect for scooping gravies.',
    categoryId: 'breads',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'aloo-paratha',
    name: 'Aloo Paratha',
    price: 5.9,
    description: 'Whole wheat paratha stuffed with spiced mashed potato.',
    categoryId: 'breads',
    isVeg: true,
    spiceLevel: 1,
  },

  // ── Sides ──
  {
    id: 'papad',
    name: 'Papad',
    price: 4.9,
    description: 'Crispy roasted lentil wafer — the essential Indian crunch.',
    categoryId: 'sides',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'mixed-raita',
    name: 'Mixed Raita',
    price: 3.9,
    description: 'Cooling yogurt with cucumber, onion and roasted cumin.',
    categoryId: 'sides',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'sweet-mango-chutney',
    name: 'Sweet Mango Chutney',
    price: 3.9,
    description: 'Tangy-sweet mango relish to balance bold curries.',
    categoryId: 'sides',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'pickle',
    name: 'Pickle',
    price: 3.9,
    description: 'Traditional Indian achar — fiery, tangy and intensely flavoured.',
    categoryId: 'sides',
    isVeg: true,
    spiceLevel: 2,
  },
  {
    id: 'mint-chutney',
    name: 'Mint Chutney',
    price: 3.9,
    description: 'Fresh mint and coriander chutney with green chilli kick.',
    categoryId: 'sides',
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: 'onion-salad',
    name: 'Onion Salad',
    price: 3.9,
    description: 'Sliced onions with lemon and chaat masala — sharp and refreshing.',
    categoryId: 'sides',
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: 'garden-salad',
    name: 'Garden Salad',
    price: 5.9,
    description: 'Fresh mixed greens with cucumber, tomato and light vinaigrette.',
    categoryId: 'sides',
    isVeg: true,
    spiceLevel: 0,
  },

  // ── Sweet Corner ──
  {
    id: 'gulab-jamun',
    name: 'Gulab Jamun (2pcs)',
    price: 9.0,
    description: 'Two warm milk-solid dumplings soaked in rose-cardamom sugar syrup.',
    categoryId: 'desserts',
    isVeg: true,
    spiceLevel: 0,
    isPopular: true,
  },
  {
    id: 'rasamalai',
    name: 'Rasamalai',
    price: 9.0,
    description: 'Soft paneer discs in chilled, saffron-infused sweetened milk.',
    categoryId: 'desserts',
    isVeg: true,
    spiceLevel: 0,
  },
  {
    id: 'double-ka-meetha',
    name: 'Double Ka Meetha',
    price: 9.0,
    description: 'Hyderabadi bread pudding fried in ghee and bathed in rabri — a royal dessert.',
    categoryId: 'desserts',
    isVeg: true,
    spiceLevel: 0,
    isChefRecommendation: true,
  },
  {
    id: 'qubani-ka-meetha',
    name: 'Qubani Ka Meetha',
    price: 9.0,
    description: 'Dried apricot compote topped with cream — the crown jewel of Hyderabadi sweets.',
    categoryId: 'desserts',
    isVeg: true,
    spiceLevel: 0,
    isPopular: true,
  },
  {
    id: 'mango-pistachio-kulfi',
    name: 'Mango & Pistachio Kulfi',
    price: 9.0,
    description: 'Traditional Indian ice cream dense with mango and crushed pistachios.',
    categoryId: 'desserts',
    isVeg: true,
    spiceLevel: 0,
  },

  // ── Tandoori ──
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka (4pc)',
    price: 13.9,
    description: 'Four pieces of yogurt-marinated chicken chargrilled in the tandoor.',
    categoryId: 'tandoori',
    isVeg: false,
    spiceLevel: 2,
    isPopular: true,
  },
  {
    id: 'tandoori-murgh',
    name: 'Tandoori Murgh (Half / Full)',
    price: [
      { label: 'Half', price: 11.9 },
      { label: 'Full', price: 18.9 },
    ],
    description:
      'Classic tandoori chicken with vibrant red marinade, smoky char and juicy meat.',
    categoryId: 'tandoori',
    isVeg: false,
    spiceLevel: 2,
    isChefRecommendation: true,
  },

  // ── Thali Corner ──
  {
    id: 'vegetable-thali',
    name: 'Vegetable Thali',
    price: 15.9,
    description:
      'A complete vegetarian platter with dal, seasonal curry, rice, bread, raita and dessert.',
    categoryId: 'thali',
    isVeg: true,
    spiceLevel: 1,
    isPopular: true,
  },
  {
    id: 'non-veg-thali',
    name: 'Non-Veg Thali',
    price: 16.9,
    description:
      'Royal non-vegetarian thali with choice curry, rice, naan, papad, raita and sweet.',
    categoryId: 'thali',
    isVeg: false,
    spiceLevel: 2,
    isPopular: true,
  },
]

export const signatureDishes = menuItems.filter(
  (item) => item.isChefRecommendation || item.isPopular,
).slice(0, 8)
