/* ==========================================================================
   Recipixx — Multi-API Recipe Search Engine
   Layer 1: Local/Featured (36 curated Indian recipes)
   Layer 2: Spoonacular API (380k+ recipes)
   Layer 3: Edamam API (2.6M+ recipes from global food blogs)
   Layer 4: TheMealDB (community-driven fallback)
   ========================================================================== */

// ==================== API CONFIGURATION ====================
// Spoonacular and Edamam are reached through our own serverless proxies in
// /api so their credentials never reach the browser bundle. TheMealDB needs
// no credentials, so it is still called directly.
const SPOONACULAR_SEARCH_ENDPOINT = '/api/spoonacular-search';
const SPOONACULAR_DETAILS_ENDPOINT = '/api/spoonacular-details';
const EDAMAM_SEARCH_ENDPOINT = '/api/edamam-search';
const MEALDB_BASE = 'https://www.themealdb.com/api/json/v1/1';

// ==================== JAIN FOOD FILTER ====================
// Ingredients that are NOT allowed in Jain food
const JAIN_EXCLUDED_INGREDIENTS = [
  'onion', 'garlic', 'potato', 'potatoes', 'carrot', 'carrots',
  'beetroot', 'beet', 'radish', 'turnip', 'ginger', 'turmeric root',
  'sweet potato', 'yam', 'mushroom', 'mushrooms',
  'eggplant', 'brinjal', 'aubergine',
  // Non-veg items also excluded
  'chicken', 'meat', 'beef', 'pork', 'lamb', 'fish', 'shrimp',
  'prawn', 'egg', 'eggs', 'bacon', 'ham', 'turkey', 'duck',
  'crab', 'lobster', 'squid', 'octopus', 'anchovy', 'anchovies',
  'gelatin', 'lard', 'bone', 'stock'
];

// Non-veg ingredients for filtering
const NON_VEG_INGREDIENTS = [
  'chicken', 'meat', 'beef', 'pork', 'lamb', 'mutton', 'fish', 'shrimp',
  'prawn', 'egg', 'eggs', 'bacon', 'ham', 'turkey', 'duck', 'goat',
  'crab', 'lobster', 'squid', 'octopus', 'anchovy', 'anchovies',
  'gelatin', 'lard', 'bone', 'salmon', 'tuna', 'cod', 'sardine',
  'mackerel', 'clam', 'mussel', 'oyster', 'venison', 'quail',
  'sausage', 'pepperoni', 'salami', 'pancetta', 'chorizo'
];

// ==================== SMART SEARCH ALIASES ====================
// Maps Indian/regional food terms to broader search-friendly queries
const SEARCH_ALIASES = {
  'chaap': ['soya chaap', 'soy protein curry', 'soya tikka masala'],
  'soya chaap': ['soya chaap', 'soy protein curry', 'soya tikka masala'],
  'malai chaap': ['malai soya', 'creamy soy curry', 'malai tikka'],
  'afghani chaap': ['afghani soya', 'afghani tikka', 'cream soy kebab'],
  'chole': ['chickpea curry', 'chana masala'],
  'chole bhature': ['chickpea curry fried bread', 'chana bhatura'],
  'rajma': ['kidney bean curry', 'rajma masala'],
  'dal makhani': ['black lentil curry', 'dal makhani butter lentils'],
  'dal tadka': ['yellow lentil temper', 'toor dal tadka'],
  'aloo': ['potato curry indian', 'aloo sabzi'],
  'aloo gobi': ['potato cauliflower curry', 'aloo gobi masala'],
  'aloo paratha': ['potato stuffed flatbread', 'aloo paratha indian'],
  'paratha': ['indian stuffed flatbread', 'paratha layered bread'],
  'roti': ['indian flatbread', 'chapati wheat bread'],
  'naan': ['naan bread indian', 'garlic naan'],
  'dosa': ['south indian crepe', 'masala dosa'],
  'idli': ['steamed rice cake south indian', 'idli sambar'],
  'vada': ['lentil fritter south indian', 'medu vada'],
  'sambar': ['south indian lentil stew', 'sambar vegetables'],
  'rasam': ['south indian tomato soup', 'pepper rasam'],
  'upma': ['semolina breakfast indian', 'rava upma'],
  'poha': ['flattened rice indian breakfast', 'poha recipe'],
  'dhokla': ['steamed chickpea cake gujarati', 'khaman dhokla'],
  'khandvi': ['gram flour rolls gujarati', 'besan khandvi'],
  'undhiyu': ['mixed vegetable gujarati', 'undhiyu curry'],
  'pani puri': ['crispy hollow puri indian street food', 'golgappa'],
  'golgappa': ['pani puri indian street food', 'crispy puri tamarind'],
  'chaat': ['indian street food snack', 'aloo tikki chaat'],
  'bhel puri': ['puffed rice snack indian', 'bhel puri chaat'],
  'sev puri': ['crispy puri sev chaat', 'indian street snack'],
  'vada pav': ['potato fritter burger mumbai', 'batata vada pav'],
  'misal pav': ['sprouted bean curry maharashtrian', 'misal pav spicy'],
  'sabudana khichdi': ['tapioca pearl stir fry', 'sago khichdi fasting'],
  'thalipeeth': ['multigrain flatbread maharashtrian', 'thalipeeth bhajani'],
  'modak': ['sweet dumpling ganesh', 'steamed modak coconut'],
  'shrikhand': ['sweet yogurt dessert', 'saffron shrikhand'],
  'basundi': ['thickened sweet milk', 'basundi dessert'],
  'gulab jamun': ['deep fried milk balls syrup', 'gulab jamun dessert'],
  'rasgulla': ['spongy milk balls syrup bengali', 'rasgulla sweet'],
  'jalebi': ['crispy sweet pretzel indian', 'jalebi syrup'],
  'halwa': ['semolina pudding indian sweet', 'gajar halwa'],
  'kheer': ['rice pudding indian', 'kheer dessert milk'],
  'lassi': ['yogurt drink indian', 'mango lassi punjabi'],
  'kulfi': ['indian ice cream', 'malai kulfi frozen dessert'],
  'tandoori': ['tandoori chicken', 'clay oven indian'],
  'tikka': ['tikka masala', 'chicken tikka indian grilled'],
  'kebab': ['seekh kebab indian grilled', 'kebab minced meat'],
  'korma': ['korma curry mild cream', 'vegetable korma indian'],
  'vindaloo': ['vindaloo spicy curry', 'goan vindaloo'],
  'jalfrezi': ['stir fry curry peppers', 'chicken jalfrezi indian'],
  'bhindi': ['okra curry indian', 'bhindi masala'],
  'baingan': ['eggplant curry indian', 'baingan bharta'],
  'palak': ['spinach curry indian', 'palak paneer'],
  'saag': ['greens curry indian', 'sarson ka saag punjabi'],
  'kadhi': ['yogurt curry gram flour', 'punjabi kadhi pakora'],
  'pulao': ['rice pilaf indian spiced', 'vegetable pulao'],
  'khichdi': ['rice lentil one pot indian', 'moong dal khichdi'],
  'uttapam': ['thick pancake south indian', 'onion uttapam'],
  'appam': ['rice pancake kerala', 'appam stew'],
  'puttu': ['steamed rice cake kerala', 'puttu kadala'],
  'avial': ['mixed vegetable coconut kerala', 'avial curry'],
  'pongal': ['rice lentil south indian breakfast', 'ven pongal'],
  'pesarattu': ['green gram crepe andhra', 'pesarattu dosa'],
  'litti chokha': ['roasted wheat ball bihari', 'litti chokha sattu'],
  'thukpa': ['tibetan noodle soup', 'thukpa noodle broth'],
  'momos': ['steamed dumplings tibetan', 'chicken momos'],
  'kachori': ['deep fried pastry indian', 'pyaz kachori rajasthani'],
  'ghevar': ['disc shaped sweet rajasthani', 'ghevar dessert'],
  'dal baati': ['lentil baked wheat ball rajasthani', 'dal baati churma'],
  'thali': ['indian meal platter', 'gujarati thali'],
};

// Get alternative search terms for a query
function getAlternateQueries(query) {
  const lowerQuery = query.toLowerCase().trim();
  
  // Direct alias match
  if (SEARCH_ALIASES[lowerQuery]) {
    return SEARCH_ALIASES[lowerQuery];
  }
  
  // Partial match — check if any alias key is contained in the query or vice versa
  for (const [key, alternatives] of Object.entries(SEARCH_ALIASES)) {
    if (lowerQuery.includes(key) || key.includes(lowerQuery)) {
      return alternatives;
    }
  }
  
  return null;
}

// ==================== HTML ESCAPING ====================
// Recipe text reaches us from Spoonacular, Edamam, TheMealDB and the
// MyMemory translation service, and search terms come from the user. None of
// it is trustworthy, so every value interpolated into innerHTML goes through
// escapeHtml (safe for both text nodes and quoted attribute values).
function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Only allow http(s) and plain relative paths in src/href, so a hostile
// value cannot turn into javascript: or data: and execute.
function safeUrl(value, { allowRelative = true } = {}) {
  if (typeof value !== 'string') return '';
  const url = value.trim();
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  if (allowRelative && !/^[a-z][a-z0-9+.-]*:/i.test(url) && !url.startsWith('//')) return url;
  return '';
}

// Escaped, scheme-checked URL ready to drop into an attribute.
function attrUrl(value, options) {
  return escapeHtml(safeUrl(value, options));
}

// ==================== CACHE SYSTEM ====================
const searchCache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

function getCached(key) {
  const entry = searchCache.get(key);
  if (entry && Date.now() - entry.timestamp < CACHE_TTL) {
    return entry.data;
  }
  searchCache.delete(key);
  return null;
}

function setCache(key, data) {
  searchCache.set(key, { data, timestamp: Date.now() });
}

// ==================== BUILT-IN INDIAN RECIPES DATABASE ====================
// Covers niche Indian dishes that global APIs like Spoonacular/MealDB miss
const LOCAL_INDIAN_RECIPES = [
  {
    id: 'local_chaap_1',
    title: 'Malai Soya Chaap',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop',
    cuisine: 'Indian (North)',
    category: 'Starter / Street Food',
    ingredients: ['500g soya chaap sticks', '1 cup thick cream (malai)', '1/2 cup hung curd', '2 tbsp cashew paste', '1 tsp white pepper', '1 tsp cardamom powder', '2 tbsp butter', '1 tsp garam masala', 'Salt to taste', 'Chat masala for garnish'],
    instructions: ['Boil soya chaap in salted water for 10 minutes, drain and squeeze excess water.', 'Mix hung curd, cream, cashew paste, white pepper, cardamom, garam masala and salt into a smooth marinade.', 'Coat chaap sticks generously in the marinade. Refrigerate for 1-2 hours.', 'Heat butter in a pan or grill. Cook marinated chaap on medium heat, turning occasionally until golden and charred.', 'Garnish with chat masala, cream drizzle and fresh coriander. Serve hot with green chutney.'],
    dietType: 'vegetarian',
    readyInMinutes: 45,
    servings: 4,
    tags: ['chaap', 'soya chaap', 'malai chaap', 'north indian', 'starter', 'street food']
  },
  {
    id: 'local_chaap_2',
    title: 'Afghani Soya Chaap',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop',
    cuisine: 'Indian (North)',
    category: 'Starter',
    ingredients: ['500g soya chaap', '1 cup cream', '100g cream cheese or processed cheese', '1/4 cup oil', '1 tsp white pepper', '1 tbsp lemon juice', '1 tsp garlic paste', 'Dried herbs (oregano, mixed herbs)', 'Salt to taste'],
    instructions: ['Boil soya chaap until soft, drain and press out water.', 'Blend cream, cheese, garlic paste, white pepper, lemon juice and herbs into a smooth paste.', 'Marinate chaap for minimum 2 hours in refrigerator.', 'Grill on tawa/tandoor with oil, basting with remaining marinade until crispy and golden.', 'Serve hot with mint chutney and onion rings.'],
    dietType: 'vegetarian',
    readyInMinutes: 40,
    servings: 4,
    tags: ['chaap', 'afghani chaap', 'soya chaap', 'cream', 'grilled']
  },
  {
    id: 'local_chaap_3',
    title: 'Tandoori Soya Chaap',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',
    cuisine: 'Indian (Punjabi)',
    category: 'Starter',
    ingredients: ['500g soya chaap', '1 cup yogurt', '2 tbsp tandoori masala', '1 tbsp red chili powder', '1 tsp turmeric', '2 tbsp mustard oil', '1 tbsp ginger-garlic paste', '1 tbsp lemon juice', '1 tsp garam masala', 'Salt to taste'],
    instructions: ['Boil and drain soya chaap, let cool slightly.', 'Mix yogurt, tandoori masala, red chili, turmeric, mustard oil, ginger-garlic paste, lemon juice and salt.', 'Marinate chaap for 3-4 hours or overnight for best flavor.', 'Cook in tandoor, oven (220°C) or on a hot tawa, brushing with oil until charred and smoky.', 'Squeeze lemon, sprinkle chaat masala and serve with onion rings and green chutney.'],
    dietType: 'vegetarian',
    readyInMinutes: 50,
    servings: 4,
    tags: ['chaap', 'tandoori chaap', 'tandoori', 'punjabi', 'grilled']
  },
  {
    id: 'local_chaap_4',
    title: 'Achari Soya Chaap',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
    cuisine: 'Indian (North)',
    category: 'Main Course',
    ingredients: ['500g soya chaap', '1 cup yogurt', '2 tbsp pickle masala (achar masala)', '1 tsp fenugreek seeds', '1 tsp fennel seeds', '1 tsp mustard seeds', '1 tsp nigella seeds', '2 tbsp mustard oil', '1 tsp turmeric', 'Salt to taste'],
    instructions: ['Boil chaap until tender, drain.', 'Dry roast fenugreek, fennel, mustard and nigella seeds. Grind coarsely.', 'Mix yogurt, ground pickle spices, mustard oil, turmeric and salt.', 'Marinate chaap for 2 hours.', 'Cook on hot tawa or grill until golden. Serve with rumali roti.'],
    dietType: 'vegetarian',
    readyInMinutes: 45,
    servings: 4,
    tags: ['chaap', 'achari', 'pickle spice', 'soya chaap']
  },
  {
    id: 'local_momos_1',
    title: 'Veg Steamed Momos',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&h=300&fit=crop',
    cuisine: 'Indian (Tibetan)',
    category: 'Snack / Street Food',
    ingredients: ['2 cups all-purpose flour', '1 cup cabbage, finely chopped', '1/2 cup carrot, grated', '1/2 cup spring onion, chopped', '2 tbsp soy sauce', '1 tsp ginger, minced', '1 tsp garlic, minced', '1 tsp pepper', 'Salt to taste', 'Oil for kneading'],
    instructions: ['Knead flour with water and salt into smooth dough. Rest 30 minutes covered.', 'Sauté ginger-garlic, add cabbage, carrot, spring onion, soy sauce, pepper. Cook 3-4 mins. Let cool.', 'Roll dough into thin circles. Place filling in center, pleat and seal edges.', 'Steam in greased steamer for 12-15 minutes until translucent.', 'Serve hot with spicy red chili garlic chutney.'],
    dietType: 'vegetarian',
    readyInMinutes: 45,
    servings: 4,
    tags: ['momos', 'steamed', 'tibetan', 'dumplings', 'street food']
  },
  {
    id: 'local_momos_2',
    title: 'Chicken Momos with Chili Sauce',
    image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=400&h=300&fit=crop',
    cuisine: 'Indian (Tibetan)',
    category: 'Snack',
    ingredients: ['250g minced chicken', '2 cups maida (all-purpose flour)', '1/2 cup onion, finely chopped', '2 tbsp soy sauce', '1 tsp ginger-garlic paste', '1 tsp black pepper', '2 tbsp oil', 'Salt to taste', 'For chutney: 5 dry red chilies, 4 garlic cloves, 2 tomatoes, vinegar'],
    instructions: ['Mix chicken mince with onion, soy sauce, ginger-garlic, pepper, salt and oil.', 'Knead dough, rest 30 mins. Roll thin circles.', 'Fill with chicken mixture, fold into crescent or pleated shapes.', 'Steam 15-18 minutes until cooked through.', 'For chutney: blend roasted red chilies, garlic, tomatoes with vinegar and salt. Serve alongside.'],
    dietType: 'non-veg',
    readyInMinutes: 50,
    servings: 4,
    tags: ['momos', 'chicken momos', 'non-veg', 'tibetan', 'street food']
  },
  {
    id: 'local_chole_bhature',
    title: 'Chole Bhature',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&h=300&fit=crop',
    cuisine: 'Indian (Punjabi)',
    category: 'Main Course / Street Food',
    ingredients: ['2 cups kabuli chana (chickpeas), soaked overnight', '2 onions, finely chopped', '2 tomatoes, pureed', '2 tbsp chole masala', '1 tsp amchur (dry mango powder)', '2 tea bags (for dark color)', '2 cups maida for bhature', '1/2 cup yogurt', '1 tsp baking powder', 'Oil for frying'],
    instructions: ['Pressure cook soaked chickpeas with tea bags and salt for 5-6 whistles. Drain tea bags.', 'Sauté onions until golden. Add tomato puree, chole masala, amchur, chili powder. Cook until oil separates.', 'Add boiled chickpeas with some cooking liquid. Simmer 15-20 mins until gravy thickens.', 'For bhature: mix maida, yogurt, baking powder, salt, oil. Knead soft dough. Rest 2 hours.', 'Roll bhature into ovals. Deep fry in hot oil until puffed and golden. Serve with chole, onions and pickle.'],
    dietType: 'vegetarian',
    readyInMinutes: 60,
    servings: 4,
    tags: ['chole bhature', 'chole', 'bhature', 'punjabi', 'street food', 'chickpea']
  },
  {
    id: 'local_vada_pav',
    title: 'Mumbai Vada Pav',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880049?w=400&h=300&fit=crop',
    cuisine: 'Indian (Maharashtra)',
    category: 'Street Food',
    ingredients: ['4 boiled potatoes, mashed', '1 tsp mustard seeds', '8-10 curry leaves', '4 green chilies, chopped', '1 tsp turmeric', '1 cup besan (gram flour)', 'Pinch of baking soda', 'Pav buns', 'Dry garlic chutney powder', 'Green chutney'],
    instructions: ['Heat oil, add mustard seeds, curry leaves, green chilies and turmeric. Add mashed potatoes, salt. Mix well. Form round balls (vadas).', 'Make batter: mix besan, turmeric, baking soda, salt and water to thick coating consistency.', 'Dip potato vadas in batter. Deep fry until golden and crispy.', 'Slit pav buns, spread dry garlic chutney on one side and green chutney on other.', 'Place hot vada inside pav. Press gently and serve with fried green chili.'],
    dietType: 'vegetarian',
    readyInMinutes: 35,
    servings: 4,
    tags: ['vada pav', 'mumbai', 'maharashtrian', 'street food', 'potato']
  },
  {
    id: 'local_pani_puri',
    title: 'Pani Puri (Golgappa)',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
    cuisine: 'Indian (Street Food)',
    category: 'Street Food / Snack',
    ingredients: ['Ready-made puris (or make with sooji+maida)', 'For filling: boiled chickpeas, boiled potatoes, sprouted moong', 'For meetha pani: tamarind, jaggery, roasted cumin, black salt', 'For teekha pani: mint, coriander, green chili, cumin, black salt, chaat masala', 'Boondi (optional)'],
    instructions: ['For teekha pani: blend mint, coriander, green chilies, cumin powder, black salt, chaat masala with cold water. Strain.', 'For meetha pani: soak tamarind in warm water, strain. Add jaggery, roasted cumin, black salt.', 'Prepare filling by mixing mashed boiled potatoes, chickpeas, and moong sprouts with chaat masala.', 'Make a hole on top of each puri. Fill with potato-chickpea mixture and boondi.', 'Dip filled puri in teekha or meetha pani and eat in one bite!'],
    dietType: 'jain',
    readyInMinutes: 30,
    servings: 6,
    tags: ['pani puri', 'golgappa', 'puchka', 'street food', 'chaat']
  },
  {
    id: 'local_aloo_tikki',
    title: 'Aloo Tikki Chaat',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880049?w=400&h=300&fit=crop',
    cuisine: 'Indian (North)',
    category: 'Street Food / Chaat',
    ingredients: ['4 boiled potatoes, mashed', '2 tbsp cornflour', '1 tsp chaat masala', '1 tsp cumin powder', 'Tamarind chutney', 'Green chutney', 'Whisked yogurt', 'Sev (thin crispy noodles)', 'Pomegranate seeds', 'Fresh coriander'],
    instructions: ['Mix mashed potatoes with cornflour, chaat masala, cumin, salt. Shape into flat round tikkis.', 'Shallow fry tikkis in oil until golden and crispy on both sides.', 'Place tikkis on a plate. Top with whisked sweetened yogurt.', 'Drizzle tamarind chutney and green chutney generously.', 'Garnish with sev, pomegranate seeds, coriander and extra chaat masala. Serve immediately.'],
    dietType: 'vegetarian',
    readyInMinutes: 30,
    servings: 4,
    tags: ['aloo tikki', 'chaat', 'street food', 'potato', 'snack']
  },
  {
    id: 'local_dosa',
    title: 'Masala Dosa',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop',
    cuisine: 'Indian (South)',
    category: 'Breakfast / Main Course',
    ingredients: ['2 cups rice', '1/2 cup urad dal', '1/4 tsp fenugreek seeds', 'For filling: 4 potatoes boiled, 1 onion, mustard seeds, curry leaves, turmeric, green chilies', 'Oil for cooking', 'Salt to taste'],
    instructions: ['Soak rice and urad dal separately for 6 hours. Grind together into smooth batter. Ferment overnight.', 'For potato masala: temper mustard seeds, curry leaves, green chilies in oil. Add onions, turmeric, and mashed potatoes. Mix well.', 'Heat a flat tawa. Pour a ladleful of batter, spread in circular motion to make a thin crepe.', 'Drizzle oil around edges. Cook until crispy and golden on the bottom.', 'Place potato masala filling in center, fold dosa. Serve with coconut chutney and sambar.'],
    dietType: 'vegetarian',
    readyInMinutes: 40,
    servings: 4,
    tags: ['dosa', 'masala dosa', 'south indian', 'breakfast', 'crepe']
  },
  {
    id: 'local_idli',
    title: 'Idli with Sambar & Chutney',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop',
    cuisine: 'Indian (South)',
    category: 'Breakfast',
    ingredients: ['2 cups idli rice', '1 cup urad dal', '1/4 tsp fenugreek seeds', 'Salt to taste', 'For sambar: toor dal, tamarind, sambar powder, vegetables (drumstick, carrot, onion)', 'For chutney: fresh coconut, green chilies, ginger'],
    instructions: ['Soak rice and dal separately for 6 hours. Grind to smooth batter. Add salt and ferment 8-10 hours.', 'Grease idli moulds. Pour batter and steam for 10-12 minutes.', 'For sambar: cook toor dal. Prepare tamarind extract. Cook vegetables, add dal, tamarind, sambar powder. Temper with mustard, curry leaves.', 'For coconut chutney: blend coconut, green chilies, ginger with water. Temper with mustard seeds and urad dal.', 'Serve soft idlis hot with sambar and coconut chutney.'],
    dietType: 'vegetarian',
    readyInMinutes: 35,
    servings: 4,
    tags: ['idli', 'sambar', 'south indian', 'breakfast', 'steamed']
  },
  {
    id: 'local_kachori',
    title: 'Rajasthani Pyaz Kachori',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
    cuisine: 'Indian (Rajasthani)',
    category: 'Snack / Street Food',
    ingredients: ['2 cups maida', '1/4 cup ghee (for dough)', '3 large onions, finely chopped', '2 tsp coriander powder', '1 tsp fennel seeds', '1 tsp red chili powder', '1/2 tsp amchur', 'Oil for deep frying', 'Salt to taste'],
    instructions: ['Make dough with maida, ghee, salt and water. Rest 30 minutes.', 'For filling: sauté onions until golden. Add all spices and cook until dry and fragrant.', 'Divide dough into balls. Flatten, stuff with onion filling, seal and flatten gently.', 'Deep fry on medium-low heat until golden and crispy (slow frying is key).', 'Serve hot with tamarind chutney and green chutney.'],
    dietType: 'vegetarian',
    readyInMinutes: 50,
    servings: 6,
    tags: ['kachori', 'pyaz kachori', 'rajasthani', 'snack', 'deep fried']
  },
  {
    id: 'local_dhokla',
    title: 'Khaman Dhokla',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop',
    cuisine: 'Indian (Gujarati)',
    category: 'Snack / Breakfast',
    ingredients: ['2 cups besan (gram flour)', '1/2 cup yogurt', '1 tsp turmeric', '1 tbsp sugar', '1 tsp eno fruit salt', 'For tempering: mustard seeds, curry leaves, green chilies, sugar, lemon juice', 'Fresh coriander and grated coconut for garnish'],
    instructions: ['Mix besan, yogurt, turmeric, sugar, salt with water to a smooth batter. Let rest 15 minutes.', 'Just before steaming, add eno fruit salt and gently mix. Batter will become frothy.', 'Pour into greased thali/plate. Steam for 15-18 minutes until toothpick comes clean.', 'For tempering: heat oil, add mustard seeds, curry leaves, green chilies, sugar and water. Pour over dhokla.', 'Let dhokla absorb tempering for 10 minutes. Cut into pieces, garnish with coriander and coconut.'],
    dietType: 'jain',
    readyInMinutes: 35,
    servings: 6,
    tags: ['dhokla', 'khaman', 'gujarati', 'steamed', 'snack', 'jain']
  },
  {
    id: 'local_poha',
    title: 'Kanda Poha (Flattened Rice)',
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&h=300&fit=crop',
    cuisine: 'Indian (Maharashtra)',
    category: 'Breakfast',
    ingredients: ['2 cups thin poha (flattened rice)', '1 large onion, chopped', '1 tsp mustard seeds', '8-10 curry leaves', '2 green chilies, slit', '1/4 cup peanuts', '1/2 tsp turmeric', '1 tbsp lemon juice', '2 tbsp oil', 'Fresh coriander, sev for garnish'],
    instructions: ['Rinse poha in water, drain immediately. Add salt and turmeric, mix gently. Set aside.', 'Heat oil, add mustard seeds, curry leaves, green chilies and peanuts. Fry until peanuts are golden.', 'Add chopped onions, sauté until translucent (2-3 mins).', 'Add soaked poha, sugar, and lemon juice. Mix gently on low heat for 2-3 minutes.', 'Serve hot garnished with fresh coriander, sev and a squeeze of lemon.'],
    dietType: 'vegetarian',
    readyInMinutes: 15,
    servings: 3,
    tags: ['poha', 'kanda poha', 'maharashtrian', 'breakfast', 'flattened rice']
  },
  {
    id: 'local_upma',
    title: 'Rava Upma',
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&h=300&fit=crop',
    cuisine: 'Indian (South)',
    category: 'Breakfast',
    ingredients: ['1 cup rava (semolina)', '1 onion chopped', '1 tsp mustard seeds', '1 tsp urad dal', '1 tsp chana dal', '10 curry leaves', '2 green chilies', '2 cups water', '2 tbsp ghee', 'Cashews, salt, lemon juice'],
    instructions: ['Dry roast rava until light golden and fragrant. Set aside.', 'Heat ghee, add mustard seeds, urad dal, chana dal, cashews, curry leaves and green chilies.', 'Add onion, sauté until soft. Pour in 2 cups water with salt, bring to boil.', 'Slowly add roasted rava while stirring continuously to avoid lumps.', 'Cover and cook on low 2-3 minutes. Fluff with fork, add lemon juice and serve hot.'],
    dietType: 'vegetarian',
    readyInMinutes: 20,
    servings: 3,
    tags: ['upma', 'rava upma', 'south indian', 'breakfast', 'semolina']
  },
  {
    id: 'local_misal_pav',
    title: 'Misal Pav (Maharashtrian Spicy Sprouts)',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880049?w=400&h=300&fit=crop',
    cuisine: 'Indian (Maharashtra)',
    category: 'Main Course / Street Food',
    ingredients: ['2 cups sprouted moth beans', '2 onions chopped', '2 tomatoes pureed', '2 tbsp misal masala or goda masala', '1 tbsp red chili powder', 'Farsan (crispy mix)', 'Pav buns', 'Lemon wedges', 'Fresh coriander'],
    instructions: ['Pressure cook sprouted moth beans with salt and turmeric for 3 whistles.', 'For usal: sauté onions, add tomato puree, misal masala, chili powder. Cook until oil separates.', 'Add cooked sprouts with liquid. Simmer to make a spicy thin gravy (rassa).', 'Serve in a bowl: sprouts topped with rassa, farsan, chopped onion, coriander and lemon.', 'Serve with buttered pav on the side.'],
    dietType: 'vegetarian',
    readyInMinutes: 40,
    servings: 4,
    tags: ['misal pav', 'misal', 'maharashtrian', 'sprouts', 'street food', 'spicy']
  },
  {
    id: 'local_bhel_puri',
    title: 'Bhel Puri',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
    cuisine: 'Indian (Mumbai)',
    category: 'Chaat / Street Food',
    ingredients: ['3 cups puffed rice (murmura)', '1/2 cup sev (thin crispy noodles)', '1 onion finely chopped', '1 tomato finely chopped', '1 boiled potato diced', 'Tamarind chutney', 'Green chutney', '1 tsp chaat masala', 'Fresh coriander', 'Raw mango (optional)'],
    instructions: ['In a large bowl, add puffed rice, sev, chopped onion, tomato and potato.', 'Add tamarind chutney and green chutney to taste.', 'Sprinkle chaat masala, salt and mix everything together quickly.', 'Garnish with fresh coriander, extra sev and raw mango if available.', 'Serve immediately before it gets soggy — that is the key to perfect bhel!'],
    dietType: 'vegetarian',
    readyInMinutes: 10,
    servings: 4,
    tags: ['bhel puri', 'bhel', 'chaat', 'mumbai', 'street food', 'snack']
  },
  {
    id: 'local_sabudana_khichdi',
    title: 'Sabudana Khichdi (Fasting Recipe)',
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&h=300&fit=crop',
    cuisine: 'Indian (Maharashtra)',
    category: 'Breakfast / Fasting',
    ingredients: ['1 cup sabudana (tapioca pearls), soaked 4-5 hours', '1/2 cup roasted peanuts, coarsely crushed', '2 medium potatoes, cubed small', '2 green chilies, chopped', '1 tsp cumin seeds', '8-10 curry leaves', 'Juice of 1 lemon', '2 tbsp ghee', 'Sugar, salt (sendha namak for fasting)'],
    instructions: ['Soak sabudana in just enough water for 4-5 hours until soft and separate. Drain completely.', 'Heat ghee, add cumin seeds, curry leaves and green chilies.', 'Add potato cubes, cook until golden and soft (8-10 mins).', 'Add soaked sabudana and crushed peanuts. Mix gently. Cook on medium heat 5-7 minutes.', 'Add lemon juice, sugar and rock salt. Mix and serve hot. Garnish with coriander.'],
    dietType: 'jain',
    readyInMinutes: 25,
    servings: 3,
    tags: ['sabudana khichdi', 'sabudana', 'fasting', 'vrat', 'navratri', 'jain', 'maharashtrian']
  },
  {
    id: 'local_jalebi',
    title: 'Crispy Jalebi',
    image: 'https://images.unsplash.com/photo-1666190060063-3ff0751e1502?w=400&h=300&fit=crop',
    cuisine: 'Indian (North)',
    category: 'Dessert / Sweet',
    ingredients: ['1 cup maida', '2 tbsp besan', '1/4 tsp turmeric (for color)', '1 cup warm water', '1/2 tsp instant yeast or 1 tbsp yogurt', 'For syrup: 1.5 cups sugar, 1 cup water, saffron, cardamom, rose water', 'Oil/ghee for frying'],
    instructions: ['Mix maida, besan, turmeric with warm water to smooth batter. Add yeast/yogurt. Ferment 8-12 hours.', 'Make sugar syrup: boil sugar + water to one-string consistency. Add saffron, cardamom, rose water. Keep warm.', 'Pour fermented batter into a squeeze bottle or piping bag.', 'Heat oil/ghee. Squeeze batter in spiral/pretzel shapes into hot oil. Fry until golden and crispy.', 'Immediately dip hot jalebis in warm sugar syrup for 30 seconds. Remove and serve warm.'],
    dietType: 'vegetarian',
    readyInMinutes: 30,
    servings: 6,
    tags: ['jalebi', 'sweet', 'dessert', 'north indian', 'crispy', 'festival']
  },
  {
    id: 'local_gulab_jamun',
    title: 'Gulab Jamun',
    image: 'https://images.unsplash.com/photo-1666190060063-3ff0751e1502?w=400&h=300&fit=crop',
    cuisine: 'Indian',
    category: 'Dessert',
    ingredients: ['1 cup khoya/mawa (crumbled)', '1/4 cup maida', '1/4 cup milk powder', 'Pinch of baking soda', '2 tbsp milk (to bind)', 'For syrup: 2 cups sugar, 2 cups water, 4-5 cardamom, saffron strands, rose water', 'Ghee for frying'],
    instructions: ['Make syrup: dissolve sugar in water, add cardamom, boil until slightly sticky. Add saffron and rose water.', 'Mix khoya, maida, milk powder, baking soda. Knead gently with milk into smooth dough (do not over-knead).', 'Make small smooth balls without any cracks.', 'Deep fry on very low heat, turning gently until deep brown on all sides (8-10 mins).', 'Soak hot jamuns in warm syrup for minimum 2 hours. Serve warm or at room temperature.'],
    dietType: 'vegetarian',
    readyInMinutes: 45,
    servings: 8,
    tags: ['gulab jamun', 'sweet', 'dessert', 'festival', 'diwali', 'indian sweet']
  },
  {
    id: 'local_lassi',
    title: 'Punjabi Mango Lassi',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&h=300&fit=crop',
    cuisine: 'Indian (Punjabi)',
    category: 'Beverage',
    ingredients: ['1 cup thick yogurt', '1 cup mango pulp (fresh or canned)', '3-4 tbsp sugar or to taste', '1/2 cup chilled milk', '1/4 tsp cardamom powder', 'Ice cubes', 'Saffron strands and pistachios for garnish'],
    instructions: ['Blend yogurt, mango pulp, sugar, milk and cardamom until smooth and frothy.', 'Add ice cubes and blend again briefly.', 'Pour into tall glasses.', 'Garnish with saffron strands, crushed pistachios and a drizzle of cream.', 'Serve chilled immediately.'],
    dietType: 'vegetarian',
    readyInMinutes: 5,
    servings: 2,
    tags: ['lassi', 'mango lassi', 'punjabi', 'beverage', 'drink', 'summer']
  },
  {
    id: 'local_kulfi',
    title: 'Malai Kulfi',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&h=300&fit=crop',
    cuisine: 'Indian',
    category: 'Dessert / Frozen',
    ingredients: ['1 litre full fat milk', '1/2 cup sugar', '1/4 cup khoya', '2 tbsp cornflour dissolved in milk', '1/4 tsp cardamom powder', 'Pinch of saffron', 'Chopped pistachios and almonds', 'Kulfi moulds or small cups'],
    instructions: ['Boil milk on medium heat, stirring frequently. Reduce to half (about 30 minutes).', 'Add sugar, khoya, and dissolved cornflour. Cook 5 more minutes stirring continuously.', 'Remove from heat. Add cardamom, saffron and most of the nuts. Cool to room temperature.', 'Pour into kulfi moulds or small cups. Insert sticks if available.', 'Freeze for 6-8 hours or overnight. Unmould by running warm water on outside. Garnish with nuts.'],
    dietType: 'vegetarian',
    readyInMinutes: 45,
    servings: 6,
    tags: ['kulfi', 'malai kulfi', 'ice cream', 'frozen', 'dessert', 'indian']
  },
  {
    id: 'local_dal_makhani',
    title: 'Dal Makhani',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
    cuisine: 'Indian (Punjabi)',
    category: 'Main Course',
    ingredients: ['1 cup whole black urad dal, soaked overnight', '1/4 cup rajma (kidney beans), soaked', '2 onions, finely chopped', '3 tomatoes, pureed', '3 tbsp butter', '1/2 cup cream', '1 tbsp ginger-garlic paste', '1 tsp red chili powder', '1 tsp garam masala', 'Kasuri methi'],
    instructions: ['Pressure cook urad dal and rajma with salt for 20-25 minutes until very soft.', 'Heat butter, sauté onions until golden. Add ginger-garlic, cook 2 minutes.', 'Add tomato puree, chili powder, salt. Cook until oil separates.', 'Add cooked dal, mix well. Simmer on lowest heat for 1-2 hours (the secret to authentic flavor).', 'Finish with cream, butter, garam masala and crushed kasuri methi. Serve with naan or rice.'],
    dietType: 'vegetarian',
    readyInMinutes: 90,
    servings: 4,
    tags: ['dal makhani', 'dal', 'black lentil', 'punjabi', 'creamy', 'butter']
  }
];

// ==================== UNIFIED LOCAL SEARCH POOL ====================
// This will be populated at init time with LOCAL_INDIAN_RECIPES + converted featured recipes
let ALL_LOCAL_RECIPES = [...LOCAL_INDIAN_RECIPES];

// Convert a featured recipe to the local recipe format so it's searchable
function convertFeaturedToLocal(fr) {
  const title = fr.titles?.en || fr.title || '';
  const allIngLower = (fr.ingredients || []).join(' ').toLowerCase();
  const hasNonVeg = NON_VEG_INGREDIENTS.some(nv => allIngLower.includes(nv));
  const isJain = !hasNonVeg && !JAIN_EXCLUDED_INGREDIENTS.some(e => allIngLower.includes(e));
  const dietType = hasNonVeg ? 'non-veg' : isJain ? 'jain' : 'vegetarian';

  return {
    id: `featured_${fr.id}`,
    title,
    image: fr.image,
    cuisine: fr.cuisine || 'International',
    category: fr.category || '',
    ingredients: fr.ingredients || [],
    instructions: fr.instructions || [],
    dietType,
    readyInMinutes: fr.readyInMinutes || null,
    servings: fr.servings || null,
    tags: [
      title.toLowerCase(),
      ...(fr.cuisine || '').toLowerCase().split(/[\s,/]+/),
      ...(fr.ingredients || []).map(i => i.toLowerCase()),
    ],
    _isFeatured: true, // badge flag
  };
}

// Search local recipes by matching query against title, tags, cuisine, ingredients
function searchLocalRecipes(query, diet = 'all') {
  if (!query) return [];
  const q = query.toLowerCase().trim();
  const qWords = q.split(/\s+/).filter(w => w.length > 1);
  
  let results = ALL_LOCAL_RECIPES.filter(r => {
    const searchableText = [
      r.title,
      ...(r.tags || []),
      r.cuisine,
      r.category,
      ...(r.ingredients || [])
    ].join(' ').toLowerCase();
    
    // Match if full query is substring OR every word in query appears somewhere
    return searchableText.includes(q) || qWords.every(word => searchableText.includes(word));
  });
  
  // Apply diet filter
  if (diet === 'vegetarian') {
    results = results.filter(r => r.dietType !== 'non-veg');
  } else if (diet === 'vegan') {
    results = results.filter(r => r.dietType === 'vegan');
  } else if (diet === 'jain') {
    results = results.filter(r => r.dietType === 'jain');
  } else if (diet === 'non-veg') {
    results = results.filter(r => r.dietType === 'non-veg');
  }
  
  // Normalize to common format
  return results.map(r => ({
    ...r,
    source: r._isFeatured ? 'featured' : 'local',
    vegetarian: r.dietType !== 'non-veg',
    vegan: r.dietType === 'vegan',
  }));
}

// ==================== FEATURED RECIPES (hardcoded) ====================
const featured = [
  {
    id: "r1",
    image: "r1.webp",
    titles: { en: "Masala Chicken Curry", hi: "मसाला चिकन करी", ta: "மசாலா சிக்கன் करी", te: "మసాలా చికెన్ కర్రీ", kn: "ಮಸಾಲೆ ಚಿಕನ್ ಕರ್ರಿ", mr: "मसाला चिकन करी", bn: "মসাला চিকেন কারী" },
    summary: { en: "A rich, spiced chicken curry with layered flavors and aromatic masalas.", hi: "मसालेदार और सुगंधित चिकन करी।", ta: "சுவைமிகு மசாலா சிக்கன் கிரீ.", te: "సువాసన గల మసాలా చికెన్ కర్రీ.", kn: "ಸುಗ್ಗಿ ಮಸಾಲೆ ಚಿಕನ್ ಕರಿ.", mr: "सुगंधी मसाल्यांची चिकन करी.", bn: "মশলাদার সুগন্ধি চিকেন কারি।" },
    cuisine: "Indian",
    ingredients: [
      "1 kg chicken (cut)",
      "3 onions, finely sliced",
      "2 tomatoes, pureed",
      "2 tbsp ginger-garlic paste",
      "2 tsp red chili powder",
      "1 tsp turmeric",
      "2 tsp garam masala",
      "Salt to taste",
      "Coriander leaves"
    ],
    instructions: [
      "Heat oil; fry onions until golden-brown. Remove half for garnish.",
      "Add ginger-garlic paste and sauté 2 mins.",
      "Add tomato puree and cook until oil separates.",
      "Add spices (chili, turmeric), then add chicken; cook till browned.",
      "Add water, simmer 25–30 mins until chicken is tender.",
      "Adjust salt, sprinkle garam masala and coriander. Serve hot."
    ]
  },
  {
    id: "r2",
    image: "r2.webp",
    titles: { en: "Paneer Butter Masala", hi: "पनीर बटर मसाला", ta: "பனீர்பட்டர் மசாலா", te: "Paneer Butter Masala", kn: "Paneer Butter Masala", mr: "पनीर बटर मसाला", bn: "পনির বাটার মাসালা" },
    summary: { en: "Creamy tomato gravy with soft paneer cubes — comfort classic.", hi: "क्रीमी टमाटर ग्रेवी में नरम पनीर।", ta: "க்ரீமி தக்காளி சாஸ் மற்றும் மெல்லிய பனீர்.", te: "క్రీమి టమాటో గ్రేవీతో నెమలి పన్నీర్.", kn: "ಕ್ರೀಮಿ ಟೊಮೆಟೊ ಗ್ರೇವಿ ಮತ್ತು ಪನೀರ್.", mr: "क्रीमी टोमॅटो ग्रेवी व नरम पनीर.", bn: "ক্রিমি টমেটো গ্রেভি ও পনির।" },
    cuisine: "Indian (North)",
    ingredients: [
      "250g paneer, cubes",
      "3 tbsp butter",
      "2 onions, chopped",
      "3 tomatoes, pureed",
      "1/2 cup cream",
      "1 tsp garam masala",
      "Kasuri methi, salt"
    ],
    instructions: [
      "Sauté onions in butter till translucent.",
      "Add tomato puree and cook; add spices.",
      "Gently add paneer cubes and simmer 5–7 mins.",
      "Stir in cream, kasuri methi; garnish and serve."
    ]
  },
  {
    id: "r3",
    image: "r3.webp",
    titles: { en: "Classic Italian Pasta Carbonara", hi: "पास्ता कार्बोनारा", ta: "பாஸ்தா கார்பனாரா", te: "పాస్తా కార్బోనారా", kn: "ಪಾಸ್ತಾ ಕಾರ್ಬೊನಾರಾ", mr: "पास्ता कार्बोनारा", bn: "পাস্তা কার্বোনারা" },
    summary: { en: "Creamy egg-cheese sauce with pancetta (or bacon) & black pepper.", hi: "क्रीमी अंडे-चीज़ सॉस के साथ।", ta: "க்ரீமி முட்டை-சீஸ் சாஸ்.", te: "క్రీమి ఎగ్-చీజ్ సాస్.", kn: "ಕ್ರೀಮ್ಟೆ ಎಗ್-ಚೀಸ್ ಸಾಸ್.", mr: "क्रीमी अंडी-चीज सॉस.", bn: "ক্রিমি এগ-চিজ সস।" },
    cuisine: "Continental",
    ingredients: [
      "250g spaghetti",
      "100g pancetta or bacon",
      "2 large eggs + 1 yolk",
      "1/2 cup grated Parmesan",
      "Freshly ground black pepper",
      "Salt"
    ],
    instructions: [
      "Cook spaghetti until al dente; reserve pasta water.",
      "Fry pancetta until crisp. Mix eggs, yolk and cheese in bowl.",
      "Toss hot pasta with pancetta off heat, add egg-cheese mix quickly using pasta water to create glossy sauce.",
      "Season with black pepper and serve immediately."
    ]
  },
  {
    id: "r4",
    image: "r4.webp",
    titles: { en: "Hyderabadi Biryani", hi: "हैदराबादी बिरयानी", ta: "ஹைதராபாதி பிரியாணி", te: "హైదరాబాది బిర్యానీ", kn: "ಹೈದರಾಬಾದ್ ಬಿರಿಯಾನಿ", mr: "हैदराबादी बिर्याणी", bn: "হায়দ্রাবাদি বিরিয়ানি" },
    summary: { en: "Aromatic layered rice & marinated meat with saffron notes.", hi: "खुशबूदार परतदार बिरयानी।", ta: "அரங்காரமான கலவை அரிசி.", te: "సువాసన గల బిర్యానీ.", kn: "ಮುವ್ವೆ ಸುವಾಸನೆ ಬಿರಿಯಾನಿ.", mr: "सुगंधी स्तरित बिर्याणी.", bn: "সুগন্ধি স্তরযুক্ত বিরিয়ানি।" },
    cuisine: "Indian (Hyderabadi)",
    ingredients: [
      "Basmati rice 500g",
      "Chicken 1 kg (marinated)",
      "Yogurt, fried onions, mint, coriander",
      "Saffron soaked in milk",
      "Biryani masala"
    ],
    instructions: [
      "Parboil rice with whole spices.",
      "Layer marinated chicken and rice, garnish with fried onions and saffron milk.",
      "Dum cook on low heat 25–30 mins until aromatic.",
      "Serve with raita and salad."
    ]
  },
  {
    id: "r5",
    image: "r5.webp",
    titles: { en: "Korean Bibimbap", hi: "कोरियन बिबिंबाप", ta: "கொரியன் பிடிம்பாப்", te: "కొరియన్ బిబింబాప్", kn: "ಕೊರಿಯನ್ ಬಿಬಿಂಬಾಪ್", mr: "कोरियन बिबिंबाप", bn: "কোরিয়ান বিবিমবাপ" },
    summary: { en: "Mixed rice bowl with seasoned veggies, egg and gochujang.", hi: "मिश्रित चावल कटोरा।", ta: "இடைநிலையர் சாதம்.", te: "మిక్స్ రైస్ బౌల్.", kn: "ಮಿಶ್ರಿತ ಅನ್ನ ಬೌಲ್.", mr: "मिश्रित भात डिश.", bn: "মিশ্রিত ভাত পাত্র।" },
    cuisine: "Asian",
    ingredients: [
      "Cooked rice",
      "Assorted veggies: spinach, carrots, bean sprouts",
      "Gochujang (chili paste)",
      "Fried egg",
      "Soy sauce, sesame oil"
    ],
    instructions: [
      "Sauté each vegetable separately with mild seasoning.",
      "Assemble warm rice in a bowl; arrange veggies, place egg on top.",
      "Add gochujang, sesame oil; mix well before eating."
    ]
  },
  {
    id: "r6",
    image: "r6.webp",
    titles: { en: "Sushi — Salmon Maki", hi: "सुषि सलमन माकी", ta: "சுஷி சால்மன் மாகி", te: "సుషి సాల్మన్ మాకి", kn: "ಸುಶಿ ಸ್ಯಾಲ್ಮನ್ ಮಾಕಿ", mr: "सुशी सॅल्मन माकी", bn: "সুশি স্যালমন মাকি" },
    summary: { en: "Classic salmon maki rolls with seasoned sushi rice & nori.", hi: "क्लासिक सलमन रोल्स।", ta: "சாமன் மாக்கி ரோல்ஸ்.", te: "సాల్మన్ మాకి రోల్స్.", kn: "ಸಾಮನ್ ರೋಲ್ಸ್.", mr: "सॅल्मन रोल्स.", bn: "স্যালমন রোলস।" },
    cuisine: "Continental / Asian",
    ingredients: [
      "Sushi rice",
      "Nori sheets",
      "Fresh salmon slices",
      "Rice vinegar, sugar, salt",
      "Soy sauce, wasabi"
    ],
    instructions: [
      "Prepare sushi rice with vinegar seasoning.",
      "Place nori on bamboo mat, spread rice thinly, add salmon and roll tightly.",
      "Slice into pieces; serve with soy and wasabi."
    ]
  },
  {
    id: "r7",
    image: "r7.webp",
    titles: { en: "Methi Thepla (Gujarati)", hi: "मेथी थेपला", ta: "மெத்தி தேப்பிளா", te: "మెథి తీంపలు", kn: "ಮೆಥಿ ತೇಪ್ಲಾ", mr: "मेथी थेपला", bn: "মেথি থেপলা" },
    summary: { en: "Spiced fenugreek flatbreads — travel friendly and flavorful.", hi: "मसालेदार मेथी फ्लैटब्रेड।", ta: "मसாலான மெத்து ரொட்டி.", te: "रुचికरమైన మెంతి రొట్టె.", kn: "ಚಟ್ಕಿನ ಮೆಂತಿ ರೊಟ್ಟಿ.", mr: "मसालेदार मेथी पराठा.", bn: "গন্ধিত মেথি রুটি।" },
    cuisine: "Indian (Gujarati)",
    ingredients: [
      "Whole wheat flour 2 cups",
      "Fresh methi leaves 1 cup finely chopped",
      "Turmeric, red chili, carom seeds, salt",
      "Yogurt or oil to knead"
    ],
    instructions: [
      "Mix flour, methi, spices and knead into soft dough.",
      "Roll into thin rotis and pan cook with ghee/oil until golden.",
      "Serve with pickles or yogurt."
    ]
  },
  {
    id: "r8",
    image: "r8.webp",
    titles: { en: "Pav Bhaji", hi: "पाव भाजी", ta: "பாவ் பாஜி", te: "పావ్ భాజీ", kn: "ಪಾವ್ ಭಾಜಿ", mr: "पाव भाजी", bn: "পাভ ভাজি" },
    summary: { en: "Mumbai's streetfood — spiced mixed vegetable mash with buttery pav.", hi: "मशहूर मंबई स्ट्रीट फूड।", ta: "மும்பை ஸ்ட்ரீட உணவு.", te: "ముంబై స్ట్రీట్ ఫుడ్.", kn: "ಮುಂಬೈ స్ట్రీట్ ఫుడ್.", mr: "मुंबई स्ट्रीट फूड.", bn: "মুম্বাই স্ট্রিট ফুড।" },
    cuisine: "Indian (Streetfood)",
    ingredients: [
      "Mixed vegetables (potato, peas, cauliflower)",
      "Pav bhaji masala",
      "Butter, onions, tomatoes, lemon"
    ],
    instructions: [
      "Boil vegetables and mash coarsely.",
      "Prepare tadka: sauté onions, tomatoes, add bhaji masala and vegetables; simmer.",
      "Serve with buttered pav and chopped onions."
    ]
  },
  {
    id: "r9",
    image: "r9.webp",
    titles: { en: "Rogan Josh", hi: "रोगन जोश", ta: "ரோகம் ஜோஷ்", te: "రోగన్ జోష్", kn: "ರೋಗನ್ ಜೋಶ್", mr: "रोगन जोश", bn: "রোগান জশ" },
    summary: { en: "Kashmiri lamb curry with rich spice and yogurt base.", hi: "कश्मीरी लाख करी।", ta: "காஷ்மிரி மட்டன் ரசம்.", te: "కాష్మీర్ మటన్ కర్రీ.", kn: "ಕಾಶ್ಮೀರ್ ಮೆಟನ್ ಕರಿ.", mr: "काश्मीरी मटण करी.", bn: "কাশ্মিরি মাটন কারি।" },
    cuisine: "Indian (Kashmiri)",
    ingredients: [
      "Lamb pieces 1 kg",
      "Yogurt, Kashmiri red chili, fennel powder",
      "Ginger-garlic, ghee"
    ],
    instructions: [
      "Marinate lamb in yogurt and spices.",
      "Slow cook in ghee with aromatic spices until tender.",
      "Finish with saffron and serve with steamed rice."
    ]
  },
  {
    id: "r10",
    image: "r10.webp",
    titles: { en: "Shakshuka", hi: "शक्शुका", ta: "ஷாக்ஷூகா", te: "శక్సూకా", kn: "ಶಾಕ್ಷುಕಾ", mr: "शक्शुका", bn: "শাকশুকা" },
    summary: { en: "Poached eggs in a spiced tomato-pepper stew — Mediterranean favorite.", hi: "टमाटर और मिर्च का सॉस में अंडे।", ta: "தக்காளி மிலகாய் சோஸில் முட்டை.", te: "తమోటా మిరప కూరలో ఉడుక్కొన్న గుడ్లు.", kn: "ಟೊಮೇಟೊ ಮಿಲಗಾ ಶೋಸ್‌ನಲ್ಲಿ ಮೊಟ್ಟೆಗಳು.", mr: "टमाटर मिरची स्ट्यूमध्ये अंडी.", bn: "টমেটো-মরিচ স্ট্যুতে ডিম।" },
    cuisine: "Mediterranean",
    ingredients: [
      "Tomatoes, bell peppers, onions",
      "Spices: cumin, paprika",
      "Eggs, parsley, olive oil"
    ],
    instructions: [
      "Sauté peppers and onions; add tomatoes and spices and simmer.",
      "Crack eggs into the stew; cover and cook until eggs set.",
      "Garnish with parsley and serve with crusty bread."
    ]
  },
  {
    id: "r11",
    image: "r11.webp",
    titles: { en: "Miso Soup with Tofu", hi: "मिसो सूप विथ टोफू", ta: "மிசோ சூப்", te: "మిసో సూప్", kn: "ಮಿಸೋ ಸೂಪ್", mr: "मिसो सूप", bn: "মিসো সূপ" },
    summary: { en: "Comforting Japanese broth with tofu, seaweed & scallions.", hi: "जापानी ब्रॉथ टोफू के साथ।", ta: "ஜாபனீஸ் ஸ்டாக்.", te: "జపనీస్ సూప్.", kn: "ಜಪಾನೀಸ್ ಸೂಪ್.", mr: "जपानी सूप.", bn: "জাপানিজ সূপ।" },
    cuisine: "Asian",
    ingredients: [
      "Dashi or vegetable stock",
      "Miso paste",
      "Tofu cubes, wakame seaweed, spring onions"
    ],
    instructions: [
      "Heat stock; dissolve miso paste in a little stock and return to pot.",
      "Add tofu and wakame; warm gently without boiling.",
      "Serve garnished with scallions."
    ]
  },
  {
    id: "r12",
    image: "r12.webp",
    titles: { en: "Chocolate Lava Cake", hi: "चॉकलेट लावा केक", ta: "சாக்லேட் லாவா கேக்", te: "చాకొలెట్ లావా கேக்", kn: "ಚಾಕೊಲೇಟ್ ಲಾವಾ ಕೇಕ್", mr: "चॉकलेट लावा केक", bn: "চকলেট লাভা কেক" },
    summary: { en: "Molten center chocolate cake — indulgent dessert for all cuisines.", hi: "गलन केंद्र चॉकलेट केक।", ta: "மினிதிரு மைய சாக்லேட கேக்.", te: "ద్రవ కేంద్ర చాక్లెట్ కేక్.", kn: "ಮುಖ್ಯ ದ್ರವ ಚಾಕಲೆಟ್ ಕೇಕ್.", mr: "मोल्टन केंद्र चॉकलेट केक.", bn: "গলো কেন্দ্রীয় চকলেট কেক।" },
    cuisine: "Dessert",
    ingredients: [
      "Dark chocolate 150g",
      "Butter 100g",
      "Sugar 100g",
      "Eggs 3",
      "Flour 50g"
    ],
    instructions: [
      "Melt chocolate and butter together.",
      "Whisk eggs and sugar until pale; fold in chocolate and flour.",
      "Pour into ramekins and bake 10–12 mins at high heat until edges set and center soft."
    ]
  }
];

/* ========== UI translations for static labels ========== */
const uiText = {
  en: {
    featured: "Featured recipes",
    searchResults: "Search results",
    heroTitle: "Discover recipes from across India & the world",
    heroSub: "Search by dish name or ingredient. Explore curated featured recipes below — click Read more to see ingredients & step-by-step instructions.",
    readMore: "Read more",
    readLess: "Read less",
    viewFull: "View full recipe",
    tryThese: "Try these:",
    heroEyebrow: "World Cuisine Explorer",
    quickTipsTitle: "Quick tips",
    quickTips1: "Try ingredient search: chicken, potato, paneer",
    quickTips2: "Featured recipes include continental and regional Indian dishes",
    quickTips3: "Click on a recipe card to view full details"
  },
  hi: {
    featured: "विशेष व्यंजन",
    searchResults: "खोज परिणाम",
    heroTitle: "भारत और दुनिया भर से व्यंजन खोजें",
    heroSub: "डिश नाम या सामग्री से खोजें। नीचे दिए गए व्यंजनों को एक्सप्लोर करें — सामग्री और विधि के लिए 'Read more' पर क्लिक करें।",
    readMore: "और पढ़ें",
    readLess: "कम पढ़ें",
    viewFull: "पूरा नुस्खा देखें",
    tryThese: "इन्हें आज़माएं:",
    heroEyebrow: "\u0935\u093f\u0936\u094d\u0935 \u0935\u094d\u092f\u0902\u091c\u0928 \u0916\u094b\u091c\u0915\u0930\u094d\u0924\u093e",
    quickTipsTitle: "त्वरित सुझाव",
    quickTips1: "सामग्री खोजें: chicken, potato, paneer (चिकन, आलू, पनीर)",
    quickTips2: "विशेष व्यंजनों में महाद्वीपीय और क्षेत्रीय भारतीय व्यंजन शामिल हैं",
    quickTips3: "पूरा विवरण देखने के लिए किसी भी व्यंजन कार्ड पर क्लिक करें"
  },
  ta: { featured: "முகம்", searchResults: "தேடல் முடிவுகள்", heroTitle: "உலகம் முழுவதும் சமையல் கண்டுபிடிக்கவும்", heroSub: "வகை பெயர் அல்லது பொருள் மூலம் தேடவும்.", readMore: "மேலும் படிக்க", readLess: "குறைந்த படி", viewFull: "முழு சமையல் காண்க", tryThese: "இவற்றை முயற்சிக்கவும்:", quickTipsTitle: "விரைவு குறிப்புகள்", quickTips1: "தேடல்: chicken, potato, paneer", quickTips2: "உள்நாட்டு மற்றும் உலகளாவிய உணவுகள் உள்ளன", quickTips3: "மேலும் தகவலுக்கு கார்டில் கிளிக் செய்யவும்" },
  te: { featured: "ఫీచర్ రెసిపీలు", searchResults: "శోధన ఫలితాలు", heroTitle: "భారతదేశం మరియు ప్రపంచం నుంచి వంటకాలు కనుగొనండి", heroSub: "వంటకం పేరు లేదా పదార్థం ద్వారా శోధించండి.", readMore: "మరింత చదవండి", readLess: "తక్కువ", viewFull: "పూర్తి రెసిపీ చూడండి", tryThese: "ఇవి ప్రయత్నించండి:", quickTipsTitle: "చిట్కాలు", quickTips1: "శోధన: chicken, potato, paneer", quickTips2: "స్థానిక మరియు అంతర్జాతీయ వంటకాలు ఉన్నాయి", quickTips3: "వివరాల కోసం కార్డ్ క్లిక్ చేయండి" },
  kn: { featured: "ವೈಶಿಷ್ಟ್ಯಗೊಳಿಸಿದ ವಾಟಿಕೆ", searchResults: "ಶೋಧನೆ ಫಲಿತಾಂಶಗಳು", heroTitle: "ಭಾರತ ಮತ್ತು ಜಾಗತಿಕ ರುಚಿಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ", heroSub: "ವಿಧಾನದ ಹೆಸರು ಅಥವಾ ಪದಾರ್ಥದಿಂದ ಹುಡುಕಿ.", readMore: "ಮುಂದೆ ಓದು", readLess: "ಕಮ್ಮಿ ಓದು", viewFull: "ಪೂರ್ಣ ಪಾಕವಿಧಾನ ನೋಡಿ", tryThese: "ಇವುಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ:", quickTipsTitle: "ತ್ವರಿತ ಸಲಹೆಗಳು", quickTips1: "ಹುಡುಕಿ: chicken, potato, paneer", quickTips2: "ಪ್ರಾದೇಶಿಕ ಮತ್ತು ವಿದೇಶಿ ತಿನಿಸುಗಳು ಲಭ್ಯವಿದೆ", quickTips3: "ಸಂಪೂರ್ಣ ಮಾಹಿತಿಗಾಗಿ ಕಾರ್ಡ್ ಕ್ಲಿಕ್ ಮಾಡಿ" },
  mr: { featured: "विशेष पाक", searchResults: "शोध परिणाम", heroTitle: "भारत व जगभरातील पाककृती शोधा", heroSub: "डिश नाव किंवा घटकांनी शोधा.", readMore: "अधिक वाचा", readLess: "कमी वाचा", viewFull: "पूर्ण पाककृती पहा", tryThese: "हे करून पहा:", quickTipsTitle: "त्वरित टिप्स", quickTips1: "शोधून पहा: chicken, potato, paneer", quickTips2: "विशेष पाककृतींमध्ये भारतीय व जागतिक पदार्थ आहेत", quickTips3: "अधिक माहितीसाठी कार्डवर क्लिक करा" },
  bn: { featured: "বৈশিষ্ট্যপ্রাপ্ত রেসিপি", searchResults: "সার্চ ফলাফল", heroTitle: "ভারত ও বিশ্বজুড়ে রেসিপি খুঁজুন", heroSub: "ডিশ নাম বা উপাদান দিয়ে খুঁজুন.", readMore: "আরও পড়ুন", readLess: "কম পড়ুন", viewFull: "সম্পূর্ণ রেসিপি দেখুন", tryThese: "এগুলো চেষ্টা করুন:", quickTipsTitle: "চটজলদি টিপস", quickTips1: "খুঁজুন: chicken, potato, paneer", quickTips2: "আঞ্চলিক ও আন্তর্জাতিক উভয় রেসিপি রয়েছে", quickTips3: "বিস্তারিত দেখতে কার্ডে ক্লিক করুন" }
};

// Dynamic assignments for eyebrow translations using unicode escape characters to avoid UTF-8 API issues
uiText.ta.heroEyebrow = "\u0b89\u0bb2\u0b95 \u0b89\u0ba3\u0bb5\u0bc1 \u0b86\u0baf\u0bcd\u0bb5\u0bbe\u0bb3\u0bb0\u0bcd";
uiText.te.heroEyebrow = "\u0c2a\u0c4d\u0c30\u0c2a\u0c02\u0c1a \u0c35\u0c02\u0c1f\u0c15\u0c3e\u0c32 \u0c05\u0c28\u0c4d\u0c35\u0c47\u0c37\u0c15\u0c41\u0c21\u0c41";
uiText.kn.heroEyebrow = "\u0cb5\u0cbf\u0cb6\u0ccd\u0cb5 \u0c85\u0ca1\u0cc1\u0c97\u0cc6 \u0cb8\u0c82\u0cb6\u0ccb\u0ca7\u0c95";
uiText.mr.heroEyebrow = "\u091c\u093e\u0917\u0924\u093f\u0915 \u092a\u093e\u0915\u0915\u0943\u0924\u0940 \u0936\u094b\u0927\u0915";
uiText.bn.heroEyebrow = "\u09ac\u09bf\u09b6\u09cd\u09ac \u09b0\u09a8\u09cd\u09a7\u09a8\u09b6\u09c8\u09b2\u09c0 \u0985\u09a8\u09c1\u09b8\u09a8\u09cd\u09a7\u09be\u09a8\u0995\u09be\u09b0\u09c0";

/* ========== DOM REFERENCES ========== */
const featuredGrid = document.getElementById("featuredGrid");
const langSelect = document.getElementById("langSelect");
const uiHeroTitle = document.getElementById("uiHeroTitle");
const uiHeroSub = document.getElementById("uiHeroSub");
const featuredTitle = document.getElementById("featuredTitle");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultsSection = document.getElementById("resultsSection");
const resultsGrid = document.getElementById("resultsGrid");
const resultsCount = document.getElementById("resultsCount");
const paginationControls = document.getElementById("paginationControls");
const prevPageBtn = document.getElementById("prevPage");
const nextPageBtn = document.getElementById("nextPage");
const pageInfo = document.getElementById("pageInfo");

/* ========== STATE ========== */
let currentLang = "en";
let lastSearchResults = null;
let currentDiet = "all";
let currentPage = 1;
let totalResults = 0;
const RESULTS_PER_PAGE = 10; // Matches Spoonacular free tier limit per call
let currentSearchQuery = "";
let currentCuisineFilter = "";

// Load More / Infinite scroll state
let allLoadedResults = []; // Accumulates results across "load more" clicks
let isLoadingMore = false;

// Autocomplete state
const autocompleteDropdown = document.getElementById('autocompleteDropdown');
const loadMoreContainer = document.getElementById('loadMoreContainer');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const loadedCountEl = document.getElementById('loadedCount');
const totalCountEl = document.getElementById('totalCount');
const loadMoreBarFill = document.getElementById('loadMoreBarFill');
let debounceTimer = null;
let autocompleteActiveIndex = -1;

/* ========== FREE TRANSLATION API ========== */
async function translateText(text, targetLang) {
  if (!text || !targetLang || targetLang === "en") return text;
  try {
    const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetLang}`);
    const data = await res.json();
    if (data && data.responseData && data.responseData.translatedText) {
      return data.responseData.translatedText;
    }
  } catch (err) {
    console.error("Translation API error:", err);
  }
  return text;
}

/* ========== SPOONACULAR API FUNCTIONS ========== */

// Search recipes using Spoonacular complexSearch
async function searchSpoonacular(query, options = {}) {
  const {
    cuisine = '',
    diet = '',
    offset = 0,
    number = RESULTS_PER_PAGE,
    type = '',
    excludeIngredients = ''
  } = options;

  const cacheKey = `spoon_${query}_${cuisine}_${diet}_${offset}_${number}_${excludeIngredients}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const params = new URLSearchParams({
    query: query || '',
    number: number.toString(),
    offset: offset.toString(),
    addRecipeInformation: 'true',
    fillIngredients: 'true',
    addRecipeInstructions: 'true',
  });

  if (cuisine) params.set('cuisine', cuisine);
  if (diet && diet !== 'non-veg' && diet !== 'jain') params.set('diet', diet);
  if (type) params.set('type', type);
  if (excludeIngredients) params.set('excludeIngredients', excludeIngredients);

  try {
    const response = await fetch(`${SPOONACULAR_SEARCH_ENDPOINT}?${params.toString()}`);
    
    // The proxy reports an exhausted upstream quota (or our own rate limit)
    // as 429; 402 is kept for safety. Either way we fall back to TheMealDB.
    if (response.status === 402 || response.status === 429) {
      console.warn('Spoonacular quota/rate limit reached, falling back to TheMealDB');
      return null; // Signal fallback
    }
    
    if (!response.ok) {
      console.error('Spoonacular API error:', response.status);
      return null;
    }
    
    const data = await response.json();
    setCache(cacheKey, data);
    return data;
  } catch (err) {
    console.error('Spoonacular fetch error:', err);
    return null;
  }
}

// Get full recipe details from Spoonacular
async function getSpoonacularRecipeDetails(id) {
  const cacheKey = `spoon_detail_${id}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    const res = await fetch(`${SPOONACULAR_DETAILS_ENDPOINT}?id=${encodeURIComponent(id)}`);
    if (!res.ok) return null;
    const data = await res.json();
    setCache(cacheKey, data);
    return data;
  } catch (err) {
    console.error('Detail fetch error:', err);
    return null;
  }
}

// ==================== EDAMAM API ====================


// Search Edamam Recipe API v2
async function searchEdamam(query, options = {}) {
  const { diet = '', cuisine = '', from = 0 } = options;
  
  if (!query && !cuisine) return null;
  
  const cacheKey = `edamam_${query}_${cuisine}_${diet}_${from}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    // Diet/cuisine are mapped to Edamam's own vocabulary server-side.
    const params = new URLSearchParams({
      q: query || '',
      from: String(from),
    });
    if (diet) params.set('diet', diet);
    if (cuisine) params.set('cuisine', cuisine);

    const response = await fetch(`${EDAMAM_SEARCH_ENDPOINT}?${params.toString()}`);
    
    if (!response.ok) {
      console.warn('Edamam API error:', response.status);
      return null;
    }
    
    const data = await response.json();
    setCache(cacheKey, data);
    return data;
  } catch (err) {
    console.error('Edamam fetch error:', err);
    return null;
  }
}

// Normalize Edamam recipe to common format
function normalizeEdamam(hit) {
  const r = hit.recipe || hit;
  
  const ingredients = (r.ingredientLines || []).map(line => line.trim());
  
  // Edamam doesn't provide step-by-step instructions (only ingredient lists)
  // We link to the source for full instructions
  const instructions = r.url 
    ? [`Full cooking instructions available at the original source.`]
    : ['Instructions not available.'];

  // Determine diet type from Edamam health labels
  const healthLabels = (r.healthLabels || []).map(l => l.toLowerCase());
  const dietLabels = (r.dietLabels || []).map(l => l.toLowerCase());
  let dietType = 'non-veg'; // default
  
  if (healthLabels.includes('vegan')) dietType = 'vegan';
  else if (healthLabels.includes('vegetarian')) {
    // Check Jain compatibility
    const allIngs = ingredients.join(' ').toLowerCase();
    const isJain = !JAIN_EXCLUDED_INGREDIENTS.some(excl => allIngs.includes(excl));
    dietType = isJain ? 'jain' : 'vegetarian';
  } else {
    // Check ingredients for non-veg
    dietType = getDietTypeFromIngredients(ingredients);
  }

  // Extract a unique ID from the Edamam URI
  const uriParts = (r.uri || '').split('#recipe_');
  const edamamId = uriParts.length > 1 ? uriParts[1] : Math.random().toString(36).slice(2);

  return {
    id: `edamam_${edamamId}`,
    title: r.label || 'Unknown Recipe',
    image: r.image || r.images?.REGULAR?.url || '',
    cuisine: (r.cuisineType || []).map(c => c.charAt(0).toUpperCase() + c.slice(1)).join(', ') || 'International',
    category: (r.dishType || []).join(', ') || (r.mealType || []).join(', ') || '',
    ingredients,
    instructions,
    dietType,
    source: 'edamam',
    sourceUrl: r.url || '',
    sourceName: r.source || '',
    readyInMinutes: r.totalTime > 0 ? Math.round(r.totalTime) : null,
    servings: r.yield ? Math.round(r.yield) : null,
    vegetarian: dietType !== 'non-veg',
    vegan: dietType === 'vegan',
    calories: r.calories ? Math.round(r.calories / (r.yield || 1)) : null,
    tags: [
      ...(r.cuisineType || []),
      ...(r.dishType || []),
      ...(r.mealType || []),
      ...(r.dietLabels || []),
    ]
  };
}

// Search TheMealDB (fallback)
async function searchMealDB(query) {
  const cacheKey = `mealdb_${query}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    const byName = await fetch(`${MEALDB_BASE}/search.php?s=${encodeURIComponent(query)}`).then(r => r.json());
    if (byName.meals) {
      setCache(cacheKey, byName.meals);
      return byName.meals;
    }
    
    const byIng = await fetch(`${MEALDB_BASE}/filter.php?i=${encodeURIComponent(query)}`).then(r => r.json());
    if (byIng.meals) {
      const mealsFull = await Promise.all(byIng.meals.slice(0, 24).map(async m => {
        const full = await fetch(`${MEALDB_BASE}/lookup.php?i=${m.idMeal}`).then(r => r.json());
        return full.meals ? full.meals[0] : m;
      }));
      setCache(cacheKey, mealsFull);
      return mealsFull;
    }
  } catch (err) {
    console.error('MealDB error:', err);
  }
  return null;
}

/* ========== NORMALIZE RECIPE DATA ========== */

// Normalize Spoonacular recipe to common format
function normalizeSpoonacular(recipe) {
  const ingredients = (recipe.extendedIngredients || []).map(ing => 
    `${ing.amount || ''} ${ing.unit || ''} ${ing.name || ing.original || ''}`.trim()
  );
  
  let instructions = [];
  if (recipe.analyzedInstructions && recipe.analyzedInstructions.length > 0) {
    instructions = recipe.analyzedInstructions[0].steps.map(s => s.step);
  } else if (recipe.instructions) {
    instructions = recipe.instructions.replace(/<[^>]*>/g, '').split(/\.\s+/).filter(Boolean);
  }
  
  // Determine diet type from recipe data
  const dietType = getDietType(recipe, ingredients);
  
  return {
    id: recipe.id,
    title: recipe.title,
    image: recipe.image,
    cuisine: (recipe.cuisines && recipe.cuisines.length > 0) ? recipe.cuisines.join(', ') : 'International',
    category: recipe.dishTypes ? recipe.dishTypes[0] : '',
    ingredients,
    instructions,
    dietType,
    source: 'spoonacular',
    sourceUrl: recipe.sourceUrl,
    readyInMinutes: recipe.readyInMinutes,
    servings: recipe.servings,
    vegetarian: recipe.vegetarian,
    vegan: recipe.vegan,
    glutenFree: recipe.glutenFree,
    dairyFree: recipe.dairyFree,
    tags: recipe.dishTypes || []
  };
}

// Normalize MealDB recipe to common format
function normalizeMealDB(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const qty = meal[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push(`${qty ? qty.trim() : ""} ${ing.trim()}`.trim());
  }
  
  const instructions = meal.strInstructions 
    ? meal.strInstructions.split('\n').filter(Boolean) 
    : [];
  
  const dietType = getDietTypeFromIngredients(ingredients);
  
  return {
    id: `mealdb_${meal.idMeal}`,
    title: meal.strMeal,
    image: meal.strMealThumb,
    cuisine: meal.strArea || 'International',
    category: meal.strCategory || '',
    ingredients,
    instructions,
    dietType,
    source: 'mealdb',
    sourceUrl: meal.strSource,
    tags: meal.strTags ? meal.strTags.split(',') : []
  };
}

/* ========== DIET TYPE DETECTION ========== */

function getDietType(recipe, ingredients) {
  // If Spoonacular provides diet info, use it
  if (recipe.vegan) return 'vegan';
  if (recipe.vegetarian) {
    // Check if it's Jain-compatible (no onion, garlic, root vegs)
    const isJain = !ingredients.some(ing => 
      JAIN_EXCLUDED_INGREDIENTS.some(excl => ing.toLowerCase().includes(excl))
    );
    return isJain ? 'jain' : 'vegetarian';
  }
  
  // Check ingredients for non-veg
  const hasNonVeg = ingredients.some(ing => 
    NON_VEG_INGREDIENTS.some(nv => ing.toLowerCase().includes(nv))
  );
  
  return hasNonVeg ? 'non-veg' : 'vegetarian';
}

function getDietTypeFromIngredients(ingredients) {
  const allIngs = ingredients.join(' ').toLowerCase();
  
  const hasNonVeg = NON_VEG_INGREDIENTS.some(nv => allIngs.includes(nv));
  if (hasNonVeg) return 'non-veg';
  
  const hasJainExcluded = JAIN_EXCLUDED_INGREDIENTS.some(excl => allIngs.includes(excl));
  if (!hasJainExcluded) return 'jain';
  
  return 'vegetarian';
}

function isJainCompatible(ingredients) {
  const allIngs = ingredients.join(' ').toLowerCase();
  return !JAIN_EXCLUDED_INGREDIENTS.some(excl => allIngs.includes(excl));
}

/* ========== DIET BADGE HTML ========== */
function getDietBadgeHTML(dietType) {
  const badges = {
    'vegetarian': '<span class="diet-badge veg">🥬 Veg</span>',
    'vegan': '<span class="diet-badge vegan">🌱 Vegan</span>',
    'jain': '<span class="diet-badge jain">🕉️ Jain</span>',
    'non-veg': '<span class="diet-badge non-veg">🍗 Non-Veg</span>',
  };
  return badges[dietType] || '';
}

/* ========== SHIMMER SKELETON ========== */
function showShimmers(container, count = 6) {
  container.innerHTML = Array(count).fill(0).map(() => `
    <div class="shimmer-card">
      <div class="shimmer-elem w-full h-44 rounded-2xl"></div>
      <div class="shimmer-elem w-2/3 h-5 mt-3 rounded"></div>
      <div class="shimmer-elem w-full h-4 mt-2 rounded"></div>
      <div class="shimmer-elem w-1/2 h-4 mt-2 rounded"></div>
      <div class="flex justify-between items-center mt-auto">
        <div class="shimmer-elem w-20 h-4 rounded"></div>
        <div class="shimmer-elem w-24 h-8 rounded-full"></div>
      </div>
    </div>
  `).join("");
}

/* ========== MAIN SEARCH FUNCTION ========== */
async function performSearch(query, options = {}) {
  const {
    cuisine = currentCuisineFilter,
    diet = currentDiet,
    page = 1,
    append = false, // If true, append results (Load More mode)
  } = options;

  currentPage = page;
  currentSearchQuery = query;
  currentCuisineFilter = cuisine;

  // On fresh search (not "load more"), reset accumulated results
  if (!append) {
    allLoadedResults = [];
  }

  // Show results section
  resultsSection.classList.remove("hidden");
  
  // Show shimmers only on fresh search, not on load-more
  if (!append) {
    showShimmers(resultsGrid);
  }
  paginationControls.classList.add("hidden");
  loadMoreContainer.classList.add("hidden");

  // Build Spoonacular diet options
  const baseDietOpts = {};
  if (diet === 'vegetarian') {
    baseDietOpts.diet = 'vegetarian';
  } else if (diet === 'vegan') {
    baseDietOpts.diet = 'vegan';
  } else if (diet === 'jain') {
    baseDietOpts.diet = 'vegetarian';
    baseDietOpts.excludeIngredients = 'onion,garlic,potato,mushroom,eggplant,beetroot,carrot,radish,turnip,ginger';
  } else if (diet === 'non-veg') {
    if (!query) query = 'chicken,mutton,fish,egg';
  } else if (diet === 'gluten-free') {
    baseDietOpts.diet = 'gluten free';
  }

  const offset = (page - 1) * RESULTS_PER_PAGE * 2; // *2 because we fire 2 parallel calls

  // ===== PARALLEL SEARCH: fire all layers simultaneously =====
  // Layer 1: Local/Featured recipes (instant, sync)
  const localResults = (query && page === 1) ? searchLocalRecipes(query, diet) : [];

  // Layer 2: Two parallel Spoonacular calls (offset 0 & 10) for 20 results
  const spoonPromise1 = searchSpoonacular(query, {
    ...baseDietOpts, cuisine, offset, number: RESULTS_PER_PAGE
  });
  const spoonPromise2 = searchSpoonacular(query, {
    ...baseDietOpts, cuisine, offset: offset + RESULTS_PER_PAGE, number: RESULTS_PER_PAGE
  });

  // Layer 3: Edamam API (2.6M+ recipes from global food blogs)
  const edamamPromise = searchEdamam(query, { diet, cuisine });

  // Layer 4: MealDB (runs in parallel, used to supplement)
  const mealDBPromise = query ? searchMealDB(query) : Promise.resolve(null);

  // Wait for ALL API calls simultaneously — 4 layers at once
  const [spoonResult1, spoonResult2, edamamResult, mealDBResult] = await Promise.allSettled([
    spoonPromise1, spoonPromise2, edamamPromise, mealDBPromise
  ]);

  // ===== Collect Spoonacular results =====
  let spoonResults = [];
  let spoonTotal = 0;
  const s1 = spoonResult1.status === 'fulfilled' ? spoonResult1.value : null;
  const s2 = spoonResult2.status === 'fulfilled' ? spoonResult2.value : null;

  if (s1 && s1.results && s1.results.length > 0) {
    spoonResults.push(...s1.results.map(r => normalizeSpoonacular(r)));
    spoonTotal = s1.totalResults || 0;
  }
  if (s2 && s2.results && s2.results.length > 0) {
    spoonResults.push(...s2.results.map(r => normalizeSpoonacular(r)));
    if (!spoonTotal) spoonTotal = s2.totalResults || 0;
  }

  // Client-side filtering for non-veg
  if (diet === 'non-veg') {
    spoonResults = spoonResults.filter(r => r.dietType === 'non-veg');
  }

  // ===== Collect Edamam results =====
  let edamamResults = [];
  let edamamTotal = 0;
  const edamamRaw = edamamResult.status === 'fulfilled' ? edamamResult.value : null;
  if (edamamRaw && edamamRaw.hits && edamamRaw.hits.length > 0) {
    edamamResults = edamamRaw.hits.map(hit => normalizeEdamam(hit));
    edamamTotal = edamamRaw.count || edamamResults.length;
    // Apply diet filters client-side for jain/non-veg
    if (diet === 'jain') edamamResults = edamamResults.filter(r => isJainCompatible(r.ingredients));
    else if (diet === 'non-veg') edamamResults = edamamResults.filter(r => r.dietType === 'non-veg');
  }

  // ===== Collect MealDB results =====
  let mealResults = [];
  const mealDBRaw = mealDBResult.status === 'fulfilled' ? mealDBResult.value : null;
  if (mealDBRaw && mealDBRaw.length > 0) {
    mealResults = mealDBRaw.map(m => normalizeMealDB(m));
    // Apply diet filter to MealDB
    if (diet === 'vegetarian') mealResults = mealResults.filter(r => r.dietType !== 'non-veg');
    else if (diet === 'vegan') mealResults = mealResults.filter(r => r.dietType === 'vegan');
    else if (diet === 'jain') mealResults = mealResults.filter(r => isJainCompatible(r.ingredients));
    else if (diet === 'non-veg') mealResults = mealResults.filter(r => r.dietType === 'non-veg');
  }

  // ===== Merge all 4 layers (dedup across sources) =====
  // Priority: Local/Featured → Spoonacular → Edamam → MealDB
  let apiMerged = dedupeAndMerge(spoonResults, edamamResults);  // Spoon + Edamam
  apiMerged = dedupeAndMerge(apiMerged, mealResults);           // + MealDB
  let merged = page === 1 ? dedupeAndMerge(localResults, apiMerged) : apiMerged;

  // If we have results from any source, show them
  if (merged.length > 0) {
    const bestTotal = Math.max(spoonTotal, edamamTotal, merged.length);
    totalResults = bestTotal + (page === 1 ? localResults.length : 0);
    allLoadedResults = append ? [...allLoadedResults, ...merged] : merged;
    lastSearchResults = allLoadedResults;
    renderSearchCards(allLoadedResults);
    updateLoadMore(allLoadedResults.length, totalResults);
    updateResultsCount(totalResults, query || cuisine);
    return;
  }

  // ===== SMART RETRY: Try alternate/alias search terms =====
  if (query) {
    const alternates = getAlternateQueries(query);
    if (alternates) {
      // Fire all alternate queries in parallel
      const altPromises = alternates.map(alt =>
        searchSpoonacular(alt, { ...baseDietOpts, cuisine, offset: 0, number: RESULTS_PER_PAGE })
      );
      const altResults = await Promise.allSettled(altPromises);
      
      let altMerged = [];
      let altTotal = 0;
      for (const ar of altResults) {
        if (ar.status === 'fulfilled' && ar.value && ar.value.results && ar.value.results.length > 0) {
          let norm = ar.value.results.map(r => normalizeSpoonacular(r));
          if (diet === 'non-veg') norm = norm.filter(r => r.dietType === 'non-veg');
          altMerged.push(...norm);
          altTotal = Math.max(altTotal, ar.value.totalResults || 0);
        }
      }
      
      if (altMerged.length > 0) {
        // Dedupe across alternates by recipe ID
        const seenIds = new Set();
        altMerged = altMerged.filter(r => {
          if (seenIds.has(r.id)) return false;
          seenIds.add(r.id);
          return true;
        });
        
        totalResults = altTotal || altMerged.length;
        allLoadedResults = append ? [...allLoadedResults, ...altMerged] : altMerged;
        lastSearchResults = allLoadedResults;
        renderSearchCards(allLoadedResults);
        updateLoadMore(allLoadedResults.length, totalResults);
        updateResultsCount(totalResults, query);
        return;
      }
    }

    // ===== RETRY 2: Try without cuisine filter (broader search) =====
    if (cuisine) {
      const broaderData = await searchSpoonacular(query, { ...baseDietOpts, cuisine: '', offset: 0, number: RESULTS_PER_PAGE });
      if (broaderData && broaderData.results && broaderData.results.length > 0) {
        let normalizedResults = broaderData.results.map(r => normalizeSpoonacular(r));
        if (diet === 'non-veg') normalizedResults = normalizedResults.filter(r => r.dietType === 'non-veg');
        
        totalResults = broaderData.totalResults || normalizedResults.length;
        allLoadedResults = append ? [...allLoadedResults, ...normalizedResults] : normalizedResults;
        lastSearchResults = allLoadedResults;
        renderSearchCards(allLoadedResults);
        updateLoadMore(allLoadedResults.length, totalResults);
        updateResultsCount(totalResults, query);
        return;
      }
    }
  }

  // No results — show helpful empty state with suggestions
  lastSearchResults = null;
  const suggestions = getAlternateQueries(query);
  // Suggestions derive from the user's search term, so they are escaped and
  // wired up with a listener instead of an inline onclick (which would let a
  // quote in the term break out into script).
  const suggestionHTML = suggestions 
    ? `<p class="empty-state-sub" style="margin-top:0.5rem;">💡 Try: ${suggestions.map(s => `<button class="hero-chip" style="margin:2px;" data-suggest="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join(' ')}</p>`
    : '';
  resultsGrid.innerHTML = `
    <div class="col-span-full empty-state">
      <div class="empty-state-icon">🍳</div>
      <h4 class="empty-state-title">No recipes found for "${escapeHtml(query)}"</h4>
      <p class="empty-state-sub">Try different keywords or a broader search like "paneer tikka", "biryani", "dal", or "chicken curry"</p>
      ${suggestionHTML}
    </div>
  `;
  resultsGrid.querySelectorAll('[data-suggest]').forEach(btn => {
    btn.addEventListener('click', () => {
      searchInput.value = btn.dataset.suggest;
      searchBtn.click();
    });
  });
  paginationControls.classList.add("hidden");
  resultsCount.textContent = '';
}

/* ========== RENDER SEARCH RESULT CARDS ========== */
/* ========== DEDUPE & MERGE RESULTS ========== */
// Places local/featured recipes first, removes API results only if
// they have genuinely duplicate titles (>60% word overlap), not just
// because they share a common ingredient word like "paneer".
function dedupeAndMerge(localResults, apiResults) {
  if (localResults.length === 0) return apiResults;
  if (apiResults.length === 0) return localResults;
  
  const localTitles = localResults.map(r => r.title.toLowerCase().trim());
  
  function titleSimilarity(a, b) {
    const wa = a.split(/\s+/).filter(w => w.length > 2);
    const wb = b.split(/\s+/).filter(w => w.length > 2);
    if (wa.length === 0 || wb.length === 0) return 0;
    const overlap = wa.filter(w => wb.includes(w)).length;
    return overlap / Math.max(wa.length, wb.length);
  }
  
  // Only exclude API results with >60% word overlap with a local title
  const filteredApi = apiResults.filter(apiRecipe => {
    const apiTitle = apiRecipe.title.toLowerCase().trim();
    return !localTitles.some(lt => titleSimilarity(lt, apiTitle) > 0.6);
  });
  
  return [...localResults, ...filteredApi];
}

function renderSearchCards(recipes) {
  resultsGrid.innerHTML = "";
  
  if (recipes.length === 0) {
    resultsGrid.innerHTML = `
      <div class="col-span-full empty-state">
        <div class="empty-state-icon">🥗</div>
        <h4 class="empty-state-title">No matching recipes</h4>
        <p class="empty-state-sub">Try changing the diet filter or search for different ingredients</p>
      </div>
    `;
    return;
  }

  recipes.forEach(recipe => {
    const card = document.createElement("article");
    card.className = "card-blob p-5 flex flex-col justify-between animate-fadeInUp";
    
    const sourceBadge = recipe.source === 'featured' 
      ? '<span class="absolute bottom-3 left-3 text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 border border-amber-200 shadow-sm">⭐ Featured</span>' 
      : recipe.source === 'local'
      ? '<span class="absolute bottom-3 left-3 text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 shadow-sm">🇮🇳 Curated</span>'
      : '';

    card.innerHTML = `
      <div>
        <div class="overflow-hidden rounded-2xl mb-4 shadow-sm relative group">
          <img src="${attrUrl(recipe.image) || 'https://via.placeholder.com/400x240?text=Recipe'}" 
               alt="${escapeHtml(recipe.title)}" 
               class="feature-img mb-0 transition-transform duration-700 ease-out group-hover:scale-105"
               onerror="this.onerror=null;this.src='https://via.placeholder.com/400x240?text=Image+Coming+Soon'" />
          <span class="absolute top-3 right-3 cuisine-tag text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">${escapeHtml(recipe.cuisine)}</span>
          <div class="absolute top-3 left-3">${getDietBadgeHTML(recipe.dietType)}</div>
          ${sourceBadge}
        </div>
        <h4 class="text-[17px] font-serif font-bold text-[#2D1A12] mb-1.5 leading-snug">${escapeHtml(recipe.title)}</h4>
        <p class="text-xs text-[#7E6C62] leading-relaxed mb-4">${escapeHtml(recipe.category || recipe.cuisine)}</p>
      </div>
      
      <div>
        <div class="flex items-center justify-between pt-1">
          ${recipe.readyInMinutes ? `<span class="text-[10px] text-[#B26A4A] font-bold tracking-widest uppercase">⏱ ${escapeHtml(recipe.readyInMinutes)} min</span>` : '<span></span>'}
          <button class="open-btn btn-luxe btn-luxe-primary">Open Recipe</button>
        </div>
      </div>
    `;

    resultsGrid.appendChild(card);

    // Wire up modal open
    const openBtn = card.querySelector(".open-btn");
    openBtn.addEventListener("click", () => openRecipeModal({
      title: recipe.title,
      image: recipe.image,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions,
      targetLang: currentLang,
      readyInMinutes: recipe.readyInMinutes,
      servings: recipe.servings,
      dietType: recipe.dietType,
      cuisine: recipe.cuisine,
      sourceUrl: recipe.sourceUrl
    }));
  });
}

/* ========== LOAD MORE SYSTEM ========== */
function updateLoadMore(loadedCount, total) {
  // Hide if: no results, or we already loaded everything, or total fits in what we have
  if (total <= 0 || loadedCount >= total) {
    loadMoreContainer.classList.add('hidden');
    return;
  }
  
  loadMoreContainer.classList.remove('hidden');
  loadedCountEl.textContent = loadedCount;
  totalCountEl.textContent = total.toLocaleString();
  
  const percent = Math.min((loadedCount / total) * 100, 100);
  loadMoreBarFill.style.width = `${percent}%`;
  
  // Update button text based on remaining
  const remaining = total - loadedCount;
  const nextBatch = Math.min(remaining, RESULTS_PER_PAGE);
  loadMoreBtn.textContent = `🔄 Load ${nextBatch} More Recipes`;
  loadMoreBtn.disabled = false;
  loadMoreBtn.classList.remove('loading');
}

function updateResultsCount(count, query) {
  if (count > 0) {
    resultsCount.textContent = `${count.toLocaleString()} recipes found${query ? ` for "${query}"` : ''}`;
  } else {
    resultsCount.textContent = '';
  }
}

// Load More button handler
loadMoreBtn.addEventListener('click', async () => {
  if (isLoadingMore) return;
  isLoadingMore = true;
  loadMoreBtn.classList.add('loading');
  
  const nextPage = currentPage + 1;
  
  await performSearch(currentSearchQuery, {
    page: nextPage,
    cuisine: currentCuisineFilter,
    diet: currentDiet,
    append: true, // This triggers append mode
  });
  
  isLoadingMore = false;
  
  // Scroll to where new results start
  const cards = resultsGrid.querySelectorAll('.card-blob');
  if (cards.length > 0) {
    const firstNewCard = cards[cards.length - RESULTS_PER_PAGE];
    if (firstNewCard) {
      firstNewCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
});

// Keep old pagination for compatibility (hidden)
prevPageBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    performSearch(currentSearchQuery, {
      page: currentPage - 1,
      cuisine: currentCuisineFilter,
      diet: currentDiet
    });
  }
});

nextPageBtn.addEventListener("click", () => {
  const totalPages = Math.ceil(totalResults / RESULTS_PER_PAGE);
  if (currentPage < totalPages) {
    performSearch(currentSearchQuery, {
      page: currentPage + 1,
      cuisine: currentCuisineFilter,
      diet: currentDiet
    });
  }
});

/* ========== AUTOCOMPLETE / LIVE SEARCH ========== */

// Comprehensive trending / popular search terms
const TRENDING_SEARCHES = [
  { term: 'Paneer Butter Masala', emoji: '🧈', category: 'Indian' },
  { term: 'Chicken Biryani', emoji: '🍗', category: 'Indian' },
  { term: 'Soya Chaap', emoji: '🥬', category: 'Street Food' },
  { term: 'Butter Chicken', emoji: '🍗', category: 'Indian' },
  { term: 'Pasta Carbonara', emoji: '🍝', category: 'Italian' },
  { term: 'Momos', emoji: '🥟', category: 'Street Food' },
  { term: 'Chole Bhature', emoji: '🍛', category: 'Punjabi' },
  { term: 'Masala Dosa', emoji: '🥞', category: 'South Indian' },
  { term: 'Pad Thai', emoji: '🍜', category: 'Thai' },
  { term: 'Sushi', emoji: '🍣', category: 'Japanese' },
  { term: 'Dal Makhani', emoji: '🫘', category: 'Punjabi' },
  { term: 'Vada Pav', emoji: '🍔', category: 'Mumbai' },
  { term: 'Palak Paneer', emoji: '🥬', category: 'Indian' },
  { term: 'Tacos', emoji: '🌮', category: 'Mexican' },
  { term: 'Pizza Margherita', emoji: '🍕', category: 'Italian' },
  { term: 'Gulab Jamun', emoji: '🍩', category: 'Dessert' },
  { term: 'Ramen', emoji: '🍜', category: 'Japanese' },
  { term: 'Pani Puri', emoji: '💧', category: 'Street Food' },
  { term: 'Idli Sambar', emoji: '🍚', category: 'South Indian' },
  { term: 'Tandoori Chicken', emoji: '🔥', category: 'Indian' },
  { term: 'Fried Rice', emoji: '🍚', category: 'Chinese' },
  { term: 'Naan', emoji: '🫓', category: 'Indian' },
  { term: 'Fish Curry', emoji: '🐟', category: 'Indian' },
  { term: 'Aloo Gobi', emoji: '🥔', category: 'Indian' },
  { term: 'Lassi', emoji: '🥛', category: 'Beverage' },
  { term: 'Jalebi', emoji: '🧁', category: 'Sweet' },
  { term: 'Samosa', emoji: '🥟', category: 'Snack' },
  { term: 'Kheer', emoji: '🍮', category: 'Dessert' },
  { term: 'Rajma Chawal', emoji: '🫘', category: 'Indian' },
  { term: 'Spring Rolls', emoji: '🥢', category: 'Chinese' },
];

function showAutocomplete(query) {
  if (!query || query.length < 2) {
    hideAutocomplete();
    return;
  }
  
  const q = query.toLowerCase().trim();
  let suggestions = [];
  
  // 1. Match from local recipes
  const localMatches = LOCAL_INDIAN_RECIPES
    .filter(r => r.title.toLowerCase().includes(q) || r.tags.some(t => t.includes(q)))
    .slice(0, 4)
    .map(r => ({
      title: r.title,
      subtitle: r.cuisine,
      emoji: r.dietType === 'non-veg' ? '🍗' : '🥬',
      type: 'recipe'
    }));
  
  // 2. Match from trending searches
  const trendingMatches = TRENDING_SEARCHES
    .filter(t => t.term.toLowerCase().includes(q) && !localMatches.some(l => l.title.toLowerCase() === t.term.toLowerCase()))
    .slice(0, 4)
    .map(t => ({
      title: t.term,
      subtitle: t.category,
      emoji: t.emoji,
      type: 'trending'
    }));
  
  // 3. Match from search aliases
  const aliasMatches = Object.entries(SEARCH_ALIASES)
    .filter(([key]) => key.includes(q))
    .slice(0, 3)
    .map(([key, alts]) => ({
      title: key.charAt(0).toUpperCase() + key.slice(1),
      subtitle: `Also try: ${alts[0]}`,
      emoji: '🔍',
      type: 'alias'
    }));
  
  suggestions = [...localMatches, ...trendingMatches, ...aliasMatches];
  
  // If very few results, add generic suggestions
  if (suggestions.length < 3) {
    const genericSuggestions = [
      { title: `${query} recipes`, subtitle: 'Search all recipes', emoji: '🔍', type: 'search' },
      { title: `${query} indian style`, subtitle: 'Indian variant', emoji: '🇮🇳', type: 'search' },
    ];
    suggestions.push(...genericSuggestions);
  }
  
  // Deduplicate by title
  const seen = new Set();
  suggestions = suggestions.filter(s => {
    const key = s.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  
  if (suggestions.length === 0) {
    hideAutocomplete();
    return;
  }
  
  autocompleteActiveIndex = -1;
  
  // Build dropdown HTML
  let html = '';
  
  const recipes = suggestions.filter(s => s.type === 'recipe');
  const trending = suggestions.filter(s => s.type === 'trending');
  const others = suggestions.filter(s => s.type !== 'recipe' && s.type !== 'trending');
  
  if (recipes.length > 0) {
    html += '<div class="ac-section-label">From Our Collection</div>';
    recipes.forEach((s, i) => {
      html += buildAutocompleteItem(s, i);
    });
  }
  
  if (trending.length > 0) {
    html += '<div class="ac-section-label">Popular Searches</div>';
    trending.forEach((s, i) => {
      html += buildAutocompleteItem(s, recipes.length + i);
    });
  }
  
  if (others.length > 0) {
    html += '<div class="ac-section-label">Suggestions</div>';
    others.forEach((s, i) => {
      html += buildAutocompleteItem(s, recipes.length + trending.length + i);
    });
  }
  
  autocompleteDropdown.innerHTML = html;
  autocompleteDropdown.classList.remove('hidden');
  
  // Wire up click handlers
  autocompleteDropdown.querySelectorAll('.autocomplete-item').forEach(item => {
    item.addEventListener('click', () => {
      const term = item.dataset.term;
      searchInput.value = term;
      hideAutocomplete();
      currentCuisineFilter = '';
      document.querySelectorAll('.cuisine-chip').forEach(c => c.classList.remove('active-chip'));
      performSearch(term, { page: 1, diet: currentDiet });
    });
  });
}

function buildAutocompleteItem(suggestion, index) {
  return `
    <div class="autocomplete-item" data-index="${index}" data-term="${escapeHtml(suggestion.title)}">
      <div class="ac-icon-emoji">${escapeHtml(suggestion.emoji)}</div>
      <div class="ac-text">
        <div class="ac-title">${escapeHtml(suggestion.title)}</div>
        <div class="ac-subtitle">${escapeHtml(suggestion.subtitle)}</div>
      </div>
      <span class="ac-badge">${suggestion.type === 'recipe' ? '📖 Recipe' : suggestion.type === 'trending' ? '🔥 Trending' : '🔎 Search'}</span>
    </div>
  `;
}

function hideAutocomplete() {
  autocompleteDropdown.classList.add('hidden');
  autocompleteDropdown.innerHTML = '';
  autocompleteActiveIndex = -1;
}

// Debounced live search as user types
searchInput.addEventListener('input', (e) => {
  const q = e.target.value.trim();
  
  clearTimeout(debounceTimer);
  
  if (q.length < 2) {
    hideAutocomplete();
    return;
  }
  
  // Show autocomplete suggestions immediately
  showAutocomplete(q);
  
  // Debounced actual search (fires after 800ms of no typing)
  debounceTimer = setTimeout(() => {
    if (q.length >= 3) {
      currentCuisineFilter = '';
      document.querySelectorAll('.cuisine-chip').forEach(c => c.classList.remove('active-chip'));
      performSearch(q, { page: 1, diet: currentDiet });
      hideAutocomplete();
    }
  }, 800);
});

// Keyboard navigation for autocomplete
searchInput.addEventListener('keydown', (e) => {
  const items = autocompleteDropdown.querySelectorAll('.autocomplete-item');
  
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    autocompleteActiveIndex = Math.min(autocompleteActiveIndex + 1, items.length - 1);
    items.forEach((item, i) => item.classList.toggle('active', i === autocompleteActiveIndex));
    if (items[autocompleteActiveIndex]) {
      searchInput.value = items[autocompleteActiveIndex].dataset.term;
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    autocompleteActiveIndex = Math.max(autocompleteActiveIndex - 1, 0);
    items.forEach((item, i) => item.classList.toggle('active', i === autocompleteActiveIndex));
    if (items[autocompleteActiveIndex]) {
      searchInput.value = items[autocompleteActiveIndex].dataset.term;
    }
  } else if (e.key === 'Enter') {
    e.preventDefault();
    hideAutocomplete();
    clearTimeout(debounceTimer);
    const q = searchInput.value.trim();
    if (!q) return;
    currentCuisineFilter = '';
    document.querySelectorAll('.cuisine-chip').forEach(c => c.classList.remove('active-chip'));
    performSearch(q, { page: 1, diet: currentDiet });
  } else if (e.key === 'Escape') {
    hideAutocomplete();
  }
});

// Hide autocomplete when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-search-wrap')) {
    hideAutocomplete();
  }
});

// Show trending when input is focused and empty
searchInput.addEventListener('focus', () => {
  const q = searchInput.value.trim();
  if (q.length >= 2) {
    showAutocomplete(q);
  } else if (q.length === 0) {
    // Show trending searches
    autocompleteActiveIndex = -1;
    let html = '<div class="ac-section-label">🔥 Trending Searches</div>';
    TRENDING_SEARCHES.slice(0, 8).forEach((t, i) => {
      html += `
        <div class="autocomplete-item" data-index="${i}" data-term="${escapeHtml(t.term)}">
          <div class="ac-icon-emoji">${escapeHtml(t.emoji)}</div>
          <div class="ac-text">
            <div class="ac-title">${escapeHtml(t.term)}</div>
            <div class="ac-subtitle">${escapeHtml(t.category)}</div>
          </div>
          <span class="ac-badge">🔥 Trending</span>
        </div>
      `;
    });
    autocompleteDropdown.innerHTML = html;
    autocompleteDropdown.classList.remove('hidden');
    
    autocompleteDropdown.querySelectorAll('.autocomplete-item').forEach(item => {
      item.addEventListener('click', () => {
        searchInput.value = item.dataset.term;
        hideAutocomplete();
        currentCuisineFilter = '';
        document.querySelectorAll('.cuisine-chip').forEach(c => c.classList.remove('active-chip'));
        performSearch(item.dataset.term, { page: 1, diet: currentDiet });
      });
    });
  }
});

/* ========== DIET FILTER PILLS ========== */
document.querySelectorAll('.diet-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    // Update active state
    document.querySelectorAll('.diet-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    
    currentDiet = pill.dataset.diet;
    
    // Re-run search with new diet filter
    if (currentSearchQuery || currentCuisineFilter) {
      performSearch(currentSearchQuery, {
        cuisine: currentCuisineFilter,
        diet: currentDiet,
        page: 1
      });
    }
  });
});

/* ========== CUISINE CHIPS ========== */
document.querySelectorAll('.cuisine-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    // Update active state
    document.querySelectorAll('.cuisine-chip').forEach(c => c.classList.remove('active-chip'));
    chip.classList.add('active-chip');
    
    const cuisine = chip.dataset.cuisine;
    const chipDiet = chip.dataset.diet;
    
    // If chip has a diet override, set it
    if (chipDiet) {
      currentDiet = chipDiet;
      document.querySelectorAll('.diet-pill').forEach(p => p.classList.remove('active'));
      const matchingPill = document.querySelector(`.diet-pill[data-diet="${chipDiet}"]`);
      if (matchingPill) matchingPill.classList.add('active');
    }
    
    // Update search input to show what's being browsed
    searchInput.value = '';
    currentCuisineFilter = cuisine;
    currentSearchQuery = '';
    
    performSearch('', {
      cuisine,
      diet: currentDiet,
      page: 1
    });
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ========== SEARCH BUTTON ========== */
searchBtn.addEventListener("click", () => {
  const q = searchInput.value.trim();
  if (!q) return;
  
  hideAutocomplete();
  clearTimeout(debounceTimer);
  
  // Clear cuisine filter when manually searching
  currentCuisineFilter = '';
  document.querySelectorAll('.cuisine-chip').forEach(c => c.classList.remove('active-chip'));
  
  performSearch(q, { page: 1, diet: currentDiet });
});

/* ========== RECIPE MODAL ========== */
const recipeModal = document.getElementById("recipeModal");
const modalContent = document.getElementById("modalContent");
document.getElementById("closeModal").addEventListener("click", () => recipeModal.classList.add("hidden"));
document.querySelector('[data-close="true"]').addEventListener("click", () => recipeModal.classList.add("hidden"));

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !recipeModal.classList.contains('hidden')) {
    recipeModal.classList.add('hidden');
  }
});

async function openRecipeModal({ title, image, ingredients, instructions, targetLang, readyInMinutes, servings, dietType, cuisine, sourceUrl }) {
  // Show the modal with loading spinner
  recipeModal.classList.remove("hidden");
  modalContent.innerHTML = `
    <div class="flex flex-col items-center justify-center py-16 gap-4 text-center">
      <div class="w-12 h-12 rounded-full border-4 border-[#EBDCD0] border-t-[#B26A4A] animate-spin"></div>
      <div>
        <p class="text-sm font-semibold text-[#2D1A12]">Loading Recipe Details...</p>
        <p class="text-xs text-[#7E6C62] mt-1">Preparing your recipe</p>
      </div>
    </div>
  `;

  let displayTitle = title;
  let displayIngredients = ingredients;
  let displayInstructions = instructions;

  // Translate if needed
  if (targetLang && targetLang !== "en") {
    try {
      const [translatedTitle, translatedIngs, translatedInsts] = await Promise.all([
        translateText(title, targetLang),
        Promise.all(ingredients.map(ing => translateText(ing, targetLang))),
        Promise.all(instructions.map(inst => translateText(inst, targetLang)))
      ]);
      displayTitle = translatedTitle;
      displayIngredients = translatedIngs;
      displayInstructions = translatedInsts;
    } catch (e) {
      console.error("Modal translation failed:", e);
    }
  }

  // Meta info chips
  const metaChips = [];
  if (readyInMinutes) metaChips.push(`<span class="skill-pill">⏱ ${escapeHtml(readyInMinutes)} min</span>`);
  if (servings) metaChips.push(`<span class="skill-pill">🍽️ ${escapeHtml(servings)} servings</span>`);
  if (cuisine) metaChips.push(`<span class="skill-pill">🌍 ${escapeHtml(cuisine)}</span>`);
  if (dietType) metaChips.push(getDietBadgeHTML(dietType));

  modalContent.innerHTML = `
    <div class="flex flex-col md:flex-row gap-8 md:gap-12 animate-fadeInUp">
      <!-- Left side: Image and details -->
      <div class="flex-1">
        ${safeUrl(image) ? `
          <div class="overflow-hidden rounded-2xl shadow-md mb-6 relative group">
            <img src="${attrUrl(image)}" alt="${escapeHtml(displayTitle)}" class="w-full h-80 object-cover transform duration-700 group-hover:scale-103" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>
          </div>
        ` : ''}
        
        <h2 class="text-3xl font-serif font-bold text-[#2D1A12] leading-tight mb-3 tracking-tight">${escapeHtml(displayTitle)}</h2>
        
        ${metaChips.length > 0 ? `<div class="flex flex-wrap gap-2 mb-5">${metaChips.join('')}</div>` : ''}
        
        <h4 class="text-xs font-bold tracking-widest text-[#B26A4A] uppercase mb-4 border-b border-[#EBDCD0] pb-2">Ingredients Checklist</h4>
        <ul class="space-y-3 mb-6">
          ${displayIngredients.map((it, idx) => `
            <li class="flex items-start gap-3 cursor-pointer select-none group" onclick="const chk = this.querySelector('input'); chk.checked = !chk.checked; chk.dispatchEvent(new Event('change'));">
              <input type="checkbox" id="ing-${idx}" class="mt-1 accent-[#B26A4A] w-4 h-4 rounded border-gray-300 text-[#B26A4A] focus:ring-[#B26A4A]" onclick="event.stopPropagation();" onchange="this.nextElementSibling.classList.toggle('line-through', this.checked); this.nextElementSibling.classList.toggle('text-[#7E6C62]/50', this.checked);"/>
              <span class="text-sm text-[#3D2C24] transition-all duration-200">${escapeHtml(it)}</span>
            </li>
          `).join("")}
        </ul>
      </div>
      
      <!-- Right side: Timeline Instructions -->
      <div class="flex-1 md:border-l md:border-[#EBDCD0] md:pl-10">
        <h4 class="text-xs font-bold tracking-widest text-[#B26A4A] uppercase mb-6 border-b border-[#EBDCD0] pb-2">Method / Timeline</h4>
        <div class="relative border-l border-dashed border-[#EBDCD0]/60 pl-6 ml-3 space-y-8">
          ${displayInstructions.length ? displayInstructions.map((s, idx) => `
            <div class="relative">
              <span class="absolute -left-10 top-0.5 w-7 h-7 rounded-full bg-[#F4EAE1] text-[#B26A4A] font-bold text-[10px] flex items-center justify-center border border-[#EBDCD0] shadow-sm">
                ${String(idx + 1).padStart(2, '0')}
              </span>
              <p class="text-sm text-[#3D2C24] leading-relaxed pt-0.5">${escapeHtml(s.trim())}</p>
            </div>
          `).join("") : `
            <p class="text-sm text-[#7E6C62] italic">Preparation details not available.</p>
          `}
        </div>
        
        ${safeUrl(sourceUrl, { allowRelative: false }) ? `
          <div class="mt-8 pt-4 border-t border-[#EBDCD0]/60">
            <a href="${attrUrl(sourceUrl, { allowRelative: false })}" target="_blank" rel="noopener noreferrer" 
               class="text-xs text-[#B26A4A] font-semibold hover:underline">
              🔗 View original recipe source →
            </a>
          </div>
        ` : ''}
      </div>
    </div>
    
    <div class="mt-8 flex justify-end gap-3 border-t border-[#EBDCD0]/60 pt-6">
      <button id="closeModalBtn" class="btn-luxe btn-luxe-primary">Done</button>
    </div>
  `;
  document.getElementById("closeModalBtn").addEventListener("click", () => recipeModal.classList.add("hidden"));
}

/* ========== RENDER FEATURED GRID ========== */
function renderFeatured(language = "en") {
  featuredGrid.innerHTML = "";

  // Show shimmer skeletons while translating
  if (language !== "en") {
    featuredGrid.innerHTML = featured.map(() => `
      <div class="shimmer-card">
        <div class="shimmer-elem w-full h-44 rounded-2xl"></div>
        <div class="shimmer-elem w-2/3 h-5 mt-3 rounded"></div>
        <div class="shimmer-elem w-full h-4 mt-2 rounded"></div>
        <div class="shimmer-elem w-1/2 h-4 mt-2 rounded"></div>
        <div class="shimmer-elem w-24 h-8 rounded-full mt-auto"></div>
      </div>
    `).join("");
  }

  // Translate all cards in parallel, then render
  Promise.all(featured.map(async (r) => {
    let ingredients = r.ingredients;
    let instructions = r.instructions;

    if (language !== "en") {
      [ingredients, instructions] = await Promise.all([
        Promise.all(r.ingredients.map(i => translateText(i, language))),
        Promise.all(r.instructions.map(s => translateText(s, language)))
      ]);
    }

    return { r, ingredients, instructions };
  })).then((cards) => {
    featuredGrid.innerHTML = "";
    cards.forEach(({ r, ingredients, instructions }) => {
      const card = document.createElement("article");
      card.className = "card-blob p-5 flex flex-col justify-between";

      card.innerHTML = `
        <div>
          <div class="overflow-hidden rounded-2xl mb-4 shadow-sm relative group">
            <img src="${attrUrl(r.image)}" alt="${escapeHtml(r.titles[language] || r.titles.en)}" class="feature-img mb-0" onerror="this.onerror=null;this.style.filter='grayscale(30%)';this.src='https://via.placeholder.com/400x240?text=Image+Coming+Soon'"/>
            <span class="absolute top-3 right-3 cuisine-tag text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">${escapeHtml(r.cuisine)}</span>
          </div>
          <h4 class="text-[17px] font-serif font-bold text-[#2D1A12] mb-1.5 leading-snug">${escapeHtml(r.titles[language] || r.titles.en)}</h4>
          <p class="text-xs text-[#7E6C62] leading-relaxed mb-4 line-clamp-2 h-9 overflow-hidden">${escapeHtml(r.summary[language] || r.summary.en)}</p>
        </div>
        
        <div>
          <div class="flex items-center justify-end pt-1">
            <button class="read-btn btn-luxe btn-luxe-secondary w-full">${escapeHtml(uiText[language].readMore)}</button>
          </div>
          <div class="card-details text-xs">
            <hr class="my-4 border-[#EBDCD0]/60"/>
            <h5 class="font-bold font-serif text-[#2D1A12] mb-2.5 text-xs uppercase tracking-wider">Ingredients</h5>
            <ul class="ingredient-list space-y-1.5 pl-1 mb-4 text-[#7E6C62] text-[11px] leading-relaxed">
              ${ingredients.map(i => `<li class="flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-[#B26A4A] shrink-0"></span><span>${escapeHtml(i)}</span></li>`).join("")}
            </ul>
            <h5 class="font-bold font-serif text-[#2D1A12] mb-2.5 text-xs uppercase tracking-wider">Method</h5>
            <ol class="step-list list-decimal ml-4 pl-1 text-[#7E6C62] text-[11px] leading-relaxed space-y-2">
              ${instructions.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
            </ol>
          </div>
        </div>
      `;

      featuredGrid.appendChild(card);

      // wire up read more toggle for this card
      const readBtn = card.querySelector(".read-btn");
      const details = card.querySelector(".card-details");
      readBtn.addEventListener("click", () => {
        const open = details.classList.toggle("open");
        readBtn.textContent = open ? (uiText[language].readLess || "Read less") : (uiText[language].readMore || "Read more");
        if (open) card.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  });
}

/* ========== LANGUAGE SWITCH ========== */
langSelect.addEventListener("change", (e) => {
  currentLang = e.target.value;
  updateUILanguage(currentLang);
  renderFeatured(currentLang);
  if (lastSearchResults) {
    renderSearchCards(lastSearchResults);
  }
});

/* ========== UI LANGUAGE UPDATER ========== */
function updateUILanguage(language) {
  document.documentElement.lang = language;

  const elements = {
    resultsTitle: uiText[language].searchResults || uiText.en.searchResults,
    featuredTitle: uiText[language].featured || uiText.en.featured,
    uiHeroTitle: uiText[language].heroTitle || uiText.en.heroTitle,
    uiHeroSub: uiText[language].heroSub || uiText.en.heroSub,
    uiTryThese: uiText[language].tryThese || uiText.en.tryThese,
    uiHeroEyebrow: uiText[language].heroEyebrow || uiText.en.heroEyebrow,
    uiQuickTipsTitle: uiText[language].quickTipsTitle || uiText.en.quickTipsTitle,
    uiQuickTipsItem1: uiText[language].quickTips1 || uiText.en.quickTips1,
    uiQuickTipsItem2: uiText[language].quickTips2 || uiText.en.quickTips2,
    uiQuickTipsItem3: uiText[language].quickTips3 || uiText.en.quickTips3,
  };

  for (const [id, val] of Object.entries(elements)) {
    const el = document.getElementById(id);
    if (el) {
      if (id === "uiQuickTipsItem1") {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    }
  }

  const searchInputEl = document.getElementById("searchInput");
  if (searchInputEl) {
    searchInputEl.placeholder = language === "en" ? "Search recipes by name or ingredient..." :
      language === "hi" ? "डिश नाम या सामग्री से व्यंजन खोजें..." :
      language === "ta" ? "வகை பெயர் அல்லது பொருள் மூலம் சமையல் தேடவும்..." : "Search recipes...";
  }

  const searchBtnEl = document.getElementById("searchBtn");
  if (searchBtnEl) {
    searchBtnEl.textContent = language === "en" ? "Search" :
      language === "hi" ? "खोजें" :
      language === "ta" ? "தேடு" : "Search";
  }

  // Guarded translations for elements that may or may not exist in the DOM
  const modalTitle = document.getElementById("modalTitle");
  if (modalTitle) {
    modalTitle.textContent = language === "en" ? "Recipe Details" :
      language === "hi" ? "पाक विधि विवरण" :
      language === "ta" ? "சமையல் விவரங்கள்" : "Recipe Details";
  }

  const closeModal = document.getElementById("closeModal");
  if (closeModal) {
    closeModal.textContent = language === "en" ? "Close" :
      language === "hi" ? "बंद करें" :
      language === "ta" ? "மூடு" : "Close";
  }

  const modalCloseHint = document.getElementById("modalCloseHint");
  if (modalCloseHint) {
    modalCloseHint.textContent = language === "en" ? "(or press Esc)" :
      language === "hi" ? "(या Esc दबाएँ)" :
      language === "ta" ? "(அல்லது Esc அழுத்தவும்)" : "(or press Esc)";
  }

  const noResultsText = document.getElementById("noResultsText");
  if (noResultsText) {
    noResultsText.textContent = language === "en" ? "No results found. Try other keywords (e.g., \"chicken\", \"paneer\", \"pasta\")." :
      language === "hi" ? "कोई परिणाम नहीं मिला। अन्य कीवर्ड आज़माएँ (जैसे, \"चिकन\", \"पनीर\", \"पास्ता\")." :
      language === "ta" ? "எந்தவொரு முடிவும் கிடைக்கவில்லை. பிற முக்கிய வார்த்தைகளை முயற்சிக்கவும் (எ.கா., \"சிக்கன்\", \"பனீர்\", \"பாஸ்தா\")." : "No results found.";
  }

  const searchingText = document.getElementById("searchingText");
  if (searchingText) {
    searchingText.textContent = language === "en" ? "Searching for" :
      language === "hi" ? "के लिए खोज रहे हैं" :
      language === "ta" ? "தேடுகிறது" : "Searching for";
  }

  const errorText = document.getElementById("errorText");
  if (errorText) {
    errorText.textContent = language === "en" ? "An error occurred searching. Check console." :
      language === "hi" ? "खोज में त्रुटि हुई। कंसोल जांचें।" :
      language === "ta" ? "தேடலில் ஒரு பிழை ஏற்பட்டது. கன்சோலை சரிபார்க்கவும்." : "An error occurred searching.";
  }
}

/* ========== MERGE FEATURED INTO SEARCHABLE POOL ========== */
// Convert all featured recipes to local format so they appear in search results
// This runs once at init time.
(function mergeFeaturedIntoLocalPool() {
  if (typeof featured !== 'undefined' && Array.isArray(featured)) {
    const converted = featured.map(fr => convertFeaturedToLocal(fr));
    ALL_LOCAL_RECIPES = [...LOCAL_INDIAN_RECIPES, ...converted];
    console.log(`[Recipixx] Search pool: ${ALL_LOCAL_RECIPES.length} local + featured recipes indexed`);
  }
})();

/* ========== INITIAL RENDER ========== */
renderFeatured(currentLang);
updateUILanguage(currentLang);
searchInput.value = "";
