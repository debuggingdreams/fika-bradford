import { MenuItem, OpeningHour, InstagramPost, StoreInfo, CoffeeOrigin, BrewMethod, JobVacancy } from '../types';

import heroCoffeeImg from '../assets/images/fika_hero_coffee_1785868389582.jpg';
import bakeryPastryImg from '../assets/images/fika_bakery_pastry_1785868406911.jpg';
import matchaLatteImg from '../assets/images/fika_matcha_latte_1785868428349.jpg';
import cafeVibeImg from '../assets/images/fika_cafe_vibe_1785868447975.jpg';

export { heroCoffeeImg, bakeryPastryImg, matchaLatteImg, cafeVibeImg };

export const COFFEE_ORIGINS: CoffeeOrigin[] = [
  {
    id: "ethiopia",
    region: "Yirgacheffe, Gedeb",
    country: "Ethiopia",
    farm: "Banko Gotiti Washing Station",
    altitude: "1,950 – 2,150 m.a.s.l.",
    process: "Washed / Sun Dried on Raised Beds",
    variety: "Heirloom Ethiopian Landraces",
    roastLevel: "Light-Medium Specialty Roast",
    notes: ["Jasmine Blossom", "White Peach", "Bergamot", "Honey Finish"],
    description: "Grown at extraordinary altitudes in southern Ethiopia, this lot delivers elegant tea-like floral aromatics with delicate stone fruit acidity.",
    coordinates: { x: 55, y: 52 },
    imageUrl: heroCoffeeImg,
  },
  {
    id: "colombia",
    region: "Huila, San Agustin",
    country: "Colombia",
    farm: "Finca El Paraiso",
    altitude: "1,750 – 1,900 m.a.s.l.",
    process: "Thermal Shock Anaerobic Fermentation",
    variety: "Castillo & Pink Bourbon",
    roastLevel: "Medium Espresso Roast",
    notes: ["Passionfruit", "Milk Chocolate", "Panela Sugar", "Silky Mouthfeel"],
    description: "An innovative anaerobic fermentation process creates intensely aromatic notes of tropical fruits balanced by rich panela sweetness.",
    coordinates: { x: 28, y: 58 },
    imageUrl: cafeVibeImg,
  },
  {
    id: "japan",
    region: "Uji, Kyoto Prefecture",
    country: "Japan",
    farm: "Shirakawa Tea Estate",
    altitude: "350 m.a.s.l.",
    process: "First-Harvest Shade-Grown & Granite Ground",
    variety: "Gokou & Samidori Cultivars",
    roastLevel: "Ceremonial Grade A",
    notes: ["Rich Umami", "Vibrant Emerald", "Pistachio Cream", "Zero Bitterness"],
    description: "Shaded for 28 days prior to harvest, our Uji ceremonial matcha delivers lush, vibrant green chlorophyll and deep natural umami.",
    coordinates: { x: 82, y: 38 },
    imageUrl: matchaLatteImg,
  },
  {
    id: "guatemala",
    region: "Huehuetenango",
    country: "Guatemala",
    farm: "Finca La Libertad",
    altitude: "1,800 – 2,000 m.a.s.l.",
    process: "Fully Washed with Mountain Spring Water",
    variety: "Bourbon & Caturra",
    roastLevel: "Omni Roast",
    notes: ["Green Apple", "Toasted Almond", "Milk Chocolate", "Crisp Acidity"],
    description: "Shielded from frost by warm winds blowing from the Tehuantepec plain, producing remarkably crisp, chocolatey filter cups.",
    coordinates: { x: 22, y: 48 },
    imageUrl: bakeryPastryImg,
  },
];

export const BREW_METHODS: BrewMethod[] = [
  {
    id: "v60",
    name: "V60 Pour Over",
    ratio: "1:16 (15g coffee / 240g water)",
    grindSize: "Medium-Fine (Sea Salt consistency)",
    waterTemp: "93°C / 200°F",
    brewTime: "2:45 – 3:00 min",
    description: "Highlights clean, bright, and nuanced floral or fruity acidity with a transparent light body.",
    steps: [
      { time: "0:00 - 0:45", action: "The Bloom", detail: "Pour 45g of water in steady concentric circles. Allow CO2 gas to bloom for 45s." },
      { time: "0:45 - 1:30", action: "First Main Pour", detail: "Pour smoothly up to 150g total weight. Keep water level consistent." },
      { time: "1:30 - 2:15", action: "Final Pour & Drawdown", detail: "Top up to 240g total. Give a slight tap and gentle swirl to flatten the bed." },
    ],
  },
  {
    id: "espresso",
    name: "Double Ristretto Espresso",
    ratio: "1:2 (18g in / 36g out)",
    grindSize: "Ultra-Fine Specialty Grind",
    waterTemp: "93.5°C",
    brewTime: "26 – 28 sec",
    description: "Concentrated, velvety extraction with dense golden crema and deep chocolate praline body.",
    steps: [
      { time: "0:00 - 0:05", action: "Pre-infusion", detail: "Low pressure saturates the puck evenly before full 9-bar pressure begins." },
      { time: "0:05 - 0:20", action: "Peak Flow Rate", detail: "Rich mahogany crema streams smoothly like warm honey." },
      { time: "0:20 - 0:27", action: "Blonding Point", detail: "Stop extraction precisely at 36g to avoid bitter tail end." },
    ],
  },
  {
    id: "matcha_whisk",
    name: "Traditional Bamboo Whisk Uji Matcha",
    ratio: "2.5g matcha / 60ml 75°C water",
    grindSize: "Ultra-fine Granite Powder",
    waterTemp: "75°C / 167°F",
    brewTime: "45 sec",
    description: "Hand-whisked in a 'W' motion using a 100-prong Chasen bamboo whisk until micro-bubbles form.",
    steps: [
      { time: "0:00 - 0:10", action: "Sift & Paste", detail: "Sift 2.5g matcha through fine mesh; add 15ml warm water to form smooth paste." },
      { time: "0:10 - 0:35", action: "Rapid W-Whisking", detail: "Whisk vigorously back and forth from wrist until a dense jade foam forms." },
      { time: "0:35 - 0:45", action: "Pouring & Layering", detail: "Pour over ice and cold oat milk or enjoy warm as pure ceremonial shot." },
    ],
  },
];

export const JOB_VACANCIES: JobVacancy[] = [
  {
    id: "v1",
    title: "Senior Specialty Barista",
    location: "448 Thornton Road, Bradford BD8",
    type: "Full-Time (38h / week)",
    description: "We are looking for a passionate barista skilled in dialling in single-origins, latte art, and creating warm fika moments.",
    requirements: [
      "2+ years experience in specialty coffee",
      "Proficient in manual espresso extraction & milk texturing",
      "Keen eye for hospitality & customer connections",
      "Knowledge of alternative brew methods (V60, Aeropress)",
    ],
  },
  {
    id: "v2",
    title: "Artisan Pastry & Bakery Assistant",
    location: "448 Thornton Road, Bradford BD8",
    type: "Part-Time / Early Shift",
    description: "Work alongside our master baker to craft fresh daily Swedish cardamom buns, sourdough pastries, and croissants.",
    requirements: [
      "Loves working with laminated dough & sourdough starters",
      "Early morning availability (6:30 AM start)",
      "High attention to hygiene & detail",
    ],
  },
];

export const PRESS_QUOTES = [
  {
    quote: "A quiet counterpoint to a world that rarely stops. FIKA Bradford serves considered cups that invite pause and perspective.",
    source: "Monocle Magazine",
    location: "UK Cafe Guide",
  },
  {
    quote: "Uncompromised single-origin coffee paired with the finest cardamom buns in West Yorkshire. An absolute sanctuary.",
    source: "Specialty Coffee Review",
    location: "Top 10 Independent Cafes",
  },
  {
    quote: "The pistachio oat latte and Uji matcha layering are works of art. The atmosphere is warm, serene, and deeply hospitable.",
    source: "Wallpaper* Design",
    location: "Editorial Selects",
  },
];


export const FIKA_STORE_INFO: StoreInfo = {
  name: "FIKA Bradford",
  tagline: "Speciality Coffee & Artisan Bakery",
  address: "448 Thornton Road",
  city: "Bradford",
  postcode: "BD8 9BS",
  country: "United Kingdom",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=FIKA+448+Thornton+Road+Bradford+BD8+9BS",
  instagramHandle: "@fika_bradford",
  instagramUrl: "https://www.instagram.com/fika_bradford/?hl=en",
  stampetUrl: "https://stampet.com/join/fika-bradford?utm_source=ig&utm_medium=social&utm_content=link_in_bio",
  hygieneRating: "5 Star Hygiene Rated",
  halalCertified: true,
};

export const OPENING_HOURS: OpeningHour[] = [
  { day: "Monday – Thursday", hours: "08:00 – 18:00" },
  { day: "Friday", hours: "08:00 – 20:00" },
  { day: "Saturday", hours: "09:00 – 20:00" },
  { day: "Sunday", hours: "09:00 – 18:00" },
];

export const MENU_ITEMS: MenuItem[] = [
  // SPECIALTIES FROM PHOTO GRID
  {
    id: "sp1",
    name: "Fika Special Halawat",
    category: "bakes",
    price: "£4.90",
    description: "Warm shredded Halawat pastry topped with crushed roasted pistachios, rose water infusion, and served alongside cold iced drinks.",
    tags: ["Photo Grid Special", "Halal Specialty", "Must Try"],
    popular: true,
    image: heroCoffeeImg,
  },
  {
    id: "sp2",
    name: "Iced Tiramisu Latte",
    category: "coffee",
    price: "£4.90",
    description: "Rich espresso over iced vanilla milk, crowned with mascarpone whip, ladyfinger dust, and dark cocoa powder.",
    tags: ["Signature Iced", "Bestseller"],
    popular: true,
    image: heroCoffeeImg,
  },
  {
    id: "sp3",
    name: "Mont Blanc Specialty",
    category: "coffee",
    price: "£5.20",
    description: "Cold-steeped double ristretto espresso layered under a thick, velvety sweet vanilla cream cold foam.",
    tags: ["House Specialty", "Decadent"],
    popular: true,
    image: cafeVibeImg,
  },
  {
    id: "sp4",
    name: "V60 Double Bloom Filter",
    category: "coffee",
    price: "£4.50",
    description: "Single-origin Colombia High Tide beans poured with precision double-bloom technique for clean fruit notes.",
    tags: ["Pour Over", "Single Origin"],
    popular: true,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800",
  },

  // COFFEE
  {
    id: "c1",
    name: "Pistachio Latte",
    category: "coffee",
    price: "£4.60",
    description: "Rich espresso layered with creamy steamed oat milk and authentic Mediterranean pistachio praline sauce.",
    tags: ["Signature", "Customer Favorite", "Hot or Iced"],
    popular: true,
    image: heroCoffeeImg,
  },
  {
    id: "c2",
    name: "Spanish Latte",
    category: "coffee",
    price: "£4.40",
    description: "Double espresso shot combined with silky sweet condensed milk and texture-rich microfoam milk.",
    tags: ["Popular", "Sweet & Smooth"],
    popular: true,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "c3",
    name: "Speciality Flat White",
    category: "coffee",
    price: "£3.80",
    description: "Double ristretto extraction of single-origin beans topped with velvety micro-texture milk.",
    tags: ["Classic", "Single Origin"],
    image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "c4",
    name: "Iced Caramel Cold Foam",
    category: "coffee",
    price: "£4.80",
    description: "Slow-steeped 18-hour cold brew over ice, topped with thick house-made salted caramel cold foam.",
    tags: ["Iced", "Refreshing"],
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "c5",
    name: "Cortado",
    category: "coffee",
    price: "£3.60",
    description: "Equal parts double espresso and warm silky milk, reducing acidity while highlighting bean chocolate notes.",
    tags: ["Balanced"],
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "c6",
    name: "Mocha",
    category: "coffee",
    price: "£4.20",
    description: "Rich single-origin espresso blended with premium Belgian dark chocolate ganache and textured milk.",
    tags: ["Belgian Choc"],
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=800",
  },

  // MATCHA
  {
    id: "m1",
    name: "Pistachio & White Choc Matcha",
    category: "matcha",
    price: "£4.90",
    description: "First-harvest ceremonial grade Uji matcha paired with natural pistachio paste and white chocolate drizzle.",
    tags: ["Must Try", "Ceremonial Uji"],
    popular: true,
    image: matchaLatteImg,
  },
  {
    id: "m2",
    name: "Fresh Strawberry Matcha",
    category: "matcha",
    price: "£4.80",
    description: "Hand-crushed British strawberry reduction topped with creamy oat milk and vibrant green whisked Uji matcha.",
    tags: ["Bestseller", "Iced Special"],
    popular: true,
    image: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "m3",
    name: "Blueberry Cloud Matcha",
    category: "matcha",
    price: "£4.90",
    description: "Wild blueberry compote base, silky vanilla oat milk layer, crowned with ceremonial Grade-A matcha foam.",
    tags: ["Iced", "Antioxidant"],
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "m4",
    name: "Classic Ceremonial Matcha Latte",
    category: "matcha",
    price: "£4.20",
    description: "Pure stone-ground Ceremonial Uji Matcha whisked with bamboo chasen, served with milk of choice.",
    tags: ["Pure & Clean", "No Added Sugar"],
    image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&q=80&w=800",
  },

  // BAKES
  {
    id: "b1",
    name: "Swedish Cardamom Bun (Kardemummabulle)",
    category: "bakes",
    price: "£3.80",
    description: "Traditional twisted sourdough pastry infused with freshly cracked green cardamom and pearled sugar.",
    tags: ["Authentic Fika", "Fresh Baked Daily"],
    popular: true,
    image: bakeryPastryImg,
  },
  {
    id: "b2",
    name: "Pistachio & Raspberry Croissant",
    category: "bakes",
    price: "£4.50",
    description: "Flaky French butter croissant filled with smooth pistachio frangipane and tart raspberry glaze.",
    tags: ["Decadent", "House Special"],
    popular: true,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "b3",
    name: "Basque Burnt Cheesecake",
    category: "bakes",
    price: "£4.80",
    description: "Caramelized crust with a molten, creamy custard center. Baked fresh daily in small batches.",
    tags: ["Gluten-Free Friendly", "Signature Dessert"],
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "b4",
    name: "Artisan Sea Salt Choc Chunk Cookie",
    category: "bakes",
    price: "£3.20",
    description: "Thick soft-baked cookie packed with 70% dark chocolate chunks and finished with Maldon sea salt flakes.",
    tags: ["Warm & Gooey"],
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=800",
  },

  // OTHER DRINKS
  {
    id: "d1",
    name: "Golden Hour Turmeric Latte",
    category: "drinks",
    price: "£4.20",
    description: "Organic wild turmeric, Sri Lankan cinnamon, ginger, and black pepper infused with steamed coconut milk.",
    tags: ["Wellness", "Caffeine Free"],
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "d2",
    name: "Belgian Hot Chocolate",
    category: "drinks",
    price: "£4.00",
    description: "Real melted 60% dark chocolate melted into silky steamed milk with optional blowtorched marshmallow.",
    tags: ["Indulgent"],
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "d3",
    name: "Iced Peach & Hibiscus Tea",
    category: "drinks",
    price: "£3.80",
    description: "Cold-brewed organic hibiscus blossoms infused with white peach puree and fresh mint sprigs.",
    tags: ["Refresher", "Iced"],
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800",
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: "p1",
    imageUrl: heroCoffeeImg,
    caption: "Morning light & warm Pistachio Lattes at 448 Thornton Road. Slow down and take your Fika moment. ☕✨ #FikaBradford #SpecialityCoffee",
    likes: 342,
    comments: 28,
    url: "https://www.instagram.com/fika_bradford/?hl=en",
  },
  {
    id: "p2",
    imageUrl: matchaLatteImg,
    caption: "Layers of fresh strawberry puree & whisked ceremonial Uji matcha. Your favorite summer iced drink is back! 🍓🍵 #BradfordMatcha #Fika",
    likes: 418,
    comments: 34,
    url: "https://www.instagram.com/fika_bradford/?hl=en",
  },
  {
    id: "p3",
    imageUrl: bakeryPastryImg,
    caption: "Freshly pulled from the oven: Cardamom buns with cracked spices & caramelized pearl sugar. Perfect pairing with a flat white. 🥐 #FikaBakery",
    likes: 520,
    comments: 41,
    url: "https://www.instagram.com/fika_bradford/?hl=en",
  },
  {
    id: "p4",
    imageUrl: cafeVibeImg,
    caption: "A quiet space designed for pause, connection, and great conversations in Bradford BD8. Drop by today! 🌿 #FikaBradford #HalalCafe",
    likes: 289,
    comments: 19,
    url: "https://www.instagram.com/fika_bradford/?hl=en",
  },
];

export const FIKA_FAQS = [
  {
    q: "What does 'Fika' mean?",
    a: "Fika (pronounced fee-kah) is a cherished Swedish cultural concept. It translates to taking a dedicated pause in your day to relax, enjoy a hot coffee, and savor something sweet with good company or quiet mindfulness.",
  },
  {
    q: "Is everything on the menu Halal?",
    a: "Yes, 100%! FIKA Bradford is fully Halal certified across all our coffee drinks, specialty sauces, and daily baked pastries.",
  },
  {
    q: "Where are you located in Bradford?",
    a: "We are situated at 448 Thornton Road, Bradford, BD8 9BS. We are easily accessible with street parking nearby and right on the main bus routes from Bradford city centre.",
  },
  {
    q: "Do you offer milk alternatives?",
    a: "Absolutely! We offer Premium Oat Milk, Almond Milk, and Coconut Milk for all our coffees, matchas, and teas at no extra charge.",
  },
];
