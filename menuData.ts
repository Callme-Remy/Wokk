import { MenuItem } from '../types';

import wokSizzlerImg from '../assets/images/wok_sizzler_hero_1785840532457.jpg';
import misterWokFeastImg from '../assets/images/mister_wok_feast_1785840555973.jpg';

export const MENU_ITEMS: MenuItem[] = [
  // Popular Highlights
  {
    id: 'sweet-sour-chicken',
    name: 'Sweet and Sour Chicken',
    category: 'popular',
    price: 1850,
    description: 'Crispy diced chicken breast tossed in homemade tangy sweet & sour wok glaze with pineapples, capsicums, and onions. A timeless Mister Wok classic.',
    spiciness: 'none',
    isPopular: true,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    tags: ['Best Seller', 'Sweet & Tangy', 'Generous Portion'],
    portionSize: 'Serves 2-3 people'
  },
  {
    id: 'veg-fried-rice',
    name: 'Vegetable Fried Rice',
    category: 'rice_noodles',
    price: 1100,
    description: 'Fragrant jasmine rice wok-tossed on high flame with farm-fresh diced carrots, sweet peas, spring onions, and dark superior soy.',
    spiciness: 'none',
    isPopular: true,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian', 'Must Have Side'],
    portionSize: 'Large Bowl'
  },
  {
    id: 'sizzling-beef-black-pepper',
    name: 'Sizzling Beef in Black Pepper Sauce',
    category: 'sizzlers',
    price: 2450,
    description: 'Tender marinated beef strips served piping hot on a sizzling cast-iron platter, smothered in crushed black pepper glaze, garlic, and scallions.',
    spiciness: 'medium',
    isPopular: true,
    isHalal: true,
    image: wokSizzlerImg,
    tags: ['Signature Sizzler', 'Hot & Savory', 'Chef Recommended'],
    portionSize: 'Serves 2-3 people'
  },
  {
    id: 'chicken-lollipops',
    name: 'Crispy Chicken Lollipops (6 pcs)',
    category: 'chicken',
    price: 1650,
    description: 'French-trimmed chicken wings spiced in garlic-ginger batter, fried to deep golden perfection, served with house chilli garlic dipping sauce.',
    spiciness: 'mild',
    isPopular: true,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
    tags: ['Popular Starter', 'Kid Friendly'],
    portionSize: '6 Pieces'
  },
  {
    id: 'tree-tomato-juice',
    name: 'Signature Fresh Tree Tomato Juice',
    category: 'drinks',
    price: 550,
    description: 'Freshly blended local Kenyan tree tomato (tamarillo) juice, lightly chilled. Tangy, refreshing, and the ultimate complement to rich wok meals.',
    spiciness: 'none',
    isPopular: true,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    tags: ['Mister Wok Special', '100% Fresh Juice', 'Highly Recommended'],
    portionSize: '500ml Glass'
  },
  {
    id: 'sizzling-chicken-chilli',
    name: 'Sizzling Chilli Garlic Chicken',
    category: 'sizzlers',
    price: 2250,
    description: 'Juicy chicken morsels stir-fried with green chillies, cracked garlic cloves, and dark savory glaze served sizzling at your table.',
    spiciness: 'spicy',
    isPopular: true,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80',
    tags: ['Signature Sizzler', 'Spicy'],
    portionSize: 'Serves 2-3 people'
  },

  // Poultry & Chicken Specialties
  {
    id: 'kung-pao-chicken',
    name: 'Kung Pao Chicken with Cashews',
    category: 'chicken',
    price: 1950,
    description: 'Wok-charred chicken breast cooked with crunchy roasted cashews, dried red chillies, szechuan peppercorns, and sweet soy glaze.',
    spiciness: 'medium',
    isPopular: false,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    tags: ['Nutty & Spicy', 'Authentic Wok'],
    portionSize: 'Serves 2-3 people'
  },
  {
    id: 'spicy-chicken-wings',
    name: 'Wok-Tossed Spicy Chicken Wings (8 pcs)',
    category: 'chicken',
    price: 1750,
    description: 'Succulent wings fried till extra crispy then tossed in spicy szechuan wok sauce with chopped red pepper flakes and coriander.',
    spiciness: 'spicy',
    isPopular: true,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80',
    tags: ['Crowd Favorite', '7+ Mentioned in Reviews'],
    portionSize: '8 Pieces'
  },

  // Beef & Lamb
  {
    id: 'crispy-shredded-beef',
    name: 'Crispy Shredded Beef in Sweet Chilli',
    category: 'beef_lamb',
    price: 2350,
    description: 'Finely flash-fried beef strips tossed in sticky red sweet chilli glaze, toasted sesame seeds, and julienned cucumbers.',
    spiciness: 'mild',
    isPopular: true,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    tags: ['Extra Crispy', 'House Favorite'],
    portionSize: 'Serves 2-3 people'
  },
  {
    id: 'mongolian-lamb',
    name: 'Mongolian Cumin Lamb',
    category: 'beef_lamb',
    price: 2850,
    description: 'Sliced tender lamb wok-seared with crushed roasted cumin seeds, dried red chillies, leeks, and savory hoisin blend.',
    spiciness: 'medium',
    isPopular: false,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=800&q=80',
    tags: ['Rich & Aromatic', 'Halal Premium Lamb'],
    portionSize: 'Serves 2-3 people'
  },

  // Seafood
  {
    id: 'sweet-chilli-prawns',
    name: 'Sizzling King Prawns in Garlic Butter',
    category: 'seafood',
    price: 3450,
    description: 'Jumbo coastal ocean prawns seared in garlic, shallots, light soy, and butter glaze served sizzling on iron skillet.',
    spiciness: 'mild',
    isPopular: true,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80',
    tags: ['Seafood Premium', 'Sizzling'],
    portionSize: 'Serves 2 people'
  },
  {
    id: 'sweet-sour-fish',
    name: 'Crispy Fish Fillet in Sweet & Sour Sauce',
    category: 'seafood',
    price: 2650,
    description: 'Fresh Nile perch fillet fried crisp and coated in sweet tamarind pineapple glaze with sweet peppers.',
    spiciness: 'none',
    isPopular: false,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
    tags: ['Fresh Fish'],
    portionSize: 'Serves 2 people'
  },

  // Rice & Noodles
  {
    id: 'mister-wok-special-fried-rice',
    name: 'Mister Wok Special House Fried Rice',
    category: 'rice_noodles',
    price: 1550,
    description: 'Loaded wok-fried rice with tender diced chicken, juicy prawns, egg ribbon, spring onions, and secret wok aromatics.',
    spiciness: 'none',
    isPopular: true,
    isHalal: true,
    image: misterWokFeastImg,
    tags: ['House Signature', 'Family Size'],
    portionSize: 'Extra Large Bowl'
  },
  {
    id: 'chicken-hakka-noodles',
    name: 'Chicken Hakka Chow Mein Noodles',
    category: 'rice_noodles',
    price: 1450,
    description: 'Soft wheat egg-free noodles wok-tossed over high heat with tender chicken strips, crisp cabbage, carrot julienne, and soy sauce.',
    spiciness: 'mild',
    isPopular: true,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    tags: ['Kids & Family Favorite', 'Authentic Chow Mein'],
    portionSize: 'Large Bowl'
  },
  {
    id: 'singapore-rice-vermicelli',
    name: 'Singapore Spicy Curry Rice Noodles',
    category: 'rice_noodles',
    price: 1650,
    description: 'Thin rice vermicelli noodles tossed with yellow mild curry spices, stir-fried vegetables, chicken, and sesame oil.',
    spiciness: 'medium',
    isPopular: false,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80',
    tags: ['Spicy Noodle'],
    portionSize: 'Large Bowl'
  },

  // Vegetarian
  {
    id: 'szechuan-mapo-tofu-veg',
    name: 'Vegetarian Mapo Tofu with Mushroom',
    category: 'vegetarian',
    price: 1650,
    description: 'Silken tofu cubes braised with minced shiitake mushrooms, chili bean paste, Szechuan pepper, and scallions.',
    spiciness: 'spicy',
    isPopular: false,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegan/Veg', 'Authentic Szechuan'],
    portionSize: 'Serves 2 people'
  },
  {
    id: 'stir-fry-chinese-greens',
    name: 'Stir-Fried Pak Choy & Bok Choy in Garlic',
    category: 'vegetarian',
    price: 1350,
    description: 'Crisp green Chinese pak choy wok-flashed with crushed fresh garlic, sesame oil, and light vegetable broth sauce.',
    spiciness: 'none',
    isPopular: false,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    tags: ['Healthy', 'Fresh Greens'],
    portionSize: 'Serves 2 people'
  },

  // Soups & Starters
  {
    id: 'chicken-sweetcorn-soup',
    name: 'Chicken & Sweetcorn Soup',
    category: 'soups_starters',
    price: 750,
    description: 'Comforting golden velvet soup infused with shredded chicken, sweet corn kernels, egg drop ribbons, and white pepper.',
    spiciness: 'none',
    isPopular: true,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    tags: ['Classic Starter', 'Kid Friendly'],
    portionSize: 'Per Bowl'
  },
  {
    id: 'hot-and-sour-soup',
    name: 'Szechuan Hot & Sour Soup',
    category: 'soups_starters',
    price: 800,
    description: 'Spicy and tangy broth laden with shredded wood ear fungus, bamboo shoots, tofu, chicken, and black vinegar spice.',
    spiciness: 'medium',
    isPopular: false,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80',
    tags: ['Warm & Tangy'],
    portionSize: 'Per Bowl'
  },
  {
    id: 'crispy-spring-rolls-4pcs',
    name: 'Crispy Veg Spring Rolls (4 pcs)',
    category: 'soups_starters',
    price: 950,
    description: 'Golden fried pastry rolls stuffed with seasoned cabbage, glass noodles, and carrots. Served with sweet plum sauce.',
    spiciness: 'none',
    isPopular: true,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80',
    tags: ['Vegetarian', 'Crunchy Starter'],
    portionSize: '4 Pieces'
  },

  // Drinks & Beverages
  {
    id: 'fresh-passion-juice',
    name: 'Fresh Passion Fruit Juice',
    category: 'drinks',
    price: 450,
    description: 'Freshly squeezed Kenyan passion fruit juice served ice-cold.',
    spiciness: 'none',
    isPopular: false,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=800&q=80',
    tags: ['Fresh Juice'],
    portionSize: '500ml Glass'
  },
  {
    id: 'chinese-jasmine-green-tea',
    name: 'Authentic Jasmine Green Tea Pot',
    category: 'drinks',
    price: 400,
    description: 'Traditional fragrant Chinese green tea infused with real jasmine blossom buds. Perfect palate cleanser.',
    spiciness: 'none',
    isPopular: false,
    isHalal: true,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    tags: ['Hot Tea', 'Digestive'],
    portionSize: 'Serves 2-3 Cups'
  }
];
