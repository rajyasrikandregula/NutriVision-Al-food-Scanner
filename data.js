/**
 * NutriVision Initial Data & Helper Configurations
 */

// Default User Nutrition Goals
export const DEFAULT_GOALS = {
  calorieTarget: 2000,
  proteinTarget: 150, // grams
  carbsTarget: 225,   // grams
  fatTarget: 65,      // grams
  fiberTarget: 30,    // grams
  waterTarget: 2500,  // ml
  primaryGoal: 'muscle_gain', // 'weight_loss', 'muscle_gain', 'maintenance', 'keto', 'low_carb'
  apiKey: ''
};

// Preset Demo Meals for Instant AI Scanning
export const PRESET_MEALS = [
  {
    id: 'preset-1',
    mealName: 'Poached Egg & Avocado Sourdough Toast',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&auto=format&fit=crop&q=80',
    totalCalories: 374,
    macros: { protein: 16, carbs: 28, fats: 22, fiber: 7 },
    confidence: 96,
    healthRating: 'A',
    healthScore: 92,
    summary: 'A nutrient-dense breakfast combining monounsaturated healthy fats, slow-digesting sourdough carbohydrates, and high-biological-value egg protein.',
    items: [
      { name: 'Artisanal Sourdough Toast', portion: '1 slice (50g)', calories: 130, macros: { protein: 5, carbs: 26, fats: 1, fiber: 2 } },
      { name: 'Fresh Hass Avocado Mash', portion: '1/2 medium (75g)', calories: 120, macros: { protein: 1.5, carbs: 6, fats: 11, fiber: 5 } },
      { name: 'Organic Poached Egg', portion: '1 large egg (50g)', calories: 74, macros: { protein: 6.3, carbs: 0.4, fats: 5, fiber: 0 } },
      { name: 'Cherry Tomatoes & Chia Seeds', portion: '1/4 cup + 1 tsp', calories: 50, macros: { protein: 3.2, carbs: 3.6, fats: 5, fiber: 1 } }
    ],
    insights: [
      'High in heart-healthy monounsaturated fats from avocado, supporting cardiovascular wellness.',
      'Sourdough fiber combined with egg protein provides high satiety, stabilizing blood glucose.',
      'Add baby spinach or microgreens to increase folate, iron, and vitamin K intake.'
    ]
  },
  {
    id: 'preset-2',
    mealName: 'Grilled Salmon & Tri-Color Quinoa Bowl',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&auto=format&fit=crop&q=80',
    totalCalories: 548,
    macros: { protein: 38, carbs: 45, fats: 24, fiber: 8 },
    confidence: 98,
    healthRating: 'A+',
    healthScore: 97,
    summary: 'An outstanding superfood power bowl delivering clean lean protein, complete amino acid grains, and potent Omega-3 fatty acids.',
    items: [
      { name: 'Grilled Wild Salmon Fillet', portion: '120g cooked', calories: 240, macros: { protein: 26, carbs: 0, fats: 14, fiber: 0 } },
      { name: 'Steamed Tri-Color Quinoa', portion: '1 cup cooked (185g)', calories: 222, macros: { protein: 8, carbs: 39, fats: 4, fiber: 5 } },
      { name: 'Sautéed Broccoli & Carrots', portion: '1 cup mixed (120g)', calories: 45, macros: { protein: 2.5, carbs: 6, fats: 0.5, fiber: 3 } },
      { name: 'Extra Virgin Olive Oil Drizzle', portion: '1 tsp (5ml)', calories: 41, macros: { protein: 1.5, carbs: 0, fats: 5.5, fiber: 0 } }
    ],
    insights: [
      'Rich in EPA & DHA Omega-3s, vital for brain health and reducing inflammatory markers.',
      'Quinoa provides all 9 essential amino acids alongside vital dietary fiber.',
      'Healthy fats ensure optimal absorption of fat-soluble vitamins (A, C, K) in the steamed veggies.'
    ]
  },
  {
    id: 'preset-3',
    mealName: 'High-Protein Oat & Berry Pancake Stack',
    imageUrl: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&auto=format&fit=crop&q=80',
    totalCalories: 432,
    macros: { protein: 29, carbs: 58, fats: 9, fiber: 6 },
    confidence: 94,
    healthRating: 'B',
    healthScore: 84,
    summary: 'A satisfying post-workout stack loaded with slow-release oat carbohydrates, whey protein isolate, and antioxidant berries.',
    items: [
      { name: 'Oat & Whey Protein Pancakes', portion: '3 medium stack', calories: 280, macros: { protein: 22, carbs: 38, fats: 5, fiber: 4 } },
      { name: 'Fresh Blueberry & Raspberry Mix', portion: '1/2 cup (75g)', calories: 42, macros: { protein: 0.8, carbs: 10, fats: 0.2, fiber: 2 } },
      { name: 'Non-fat Greek Yogurt Dollop', portion: '3 tbsp (45g)', calories: 30, macros: { protein: 5.2, carbs: 1.8, fats: 0, fiber: 0 } },
      { name: 'Pure Grade-A Maple Syrup', portion: '1 tbsp (15ml)', calories: 80, macros: { protein: 1, carbs: 8.2, fats: 3.8, fiber: 0 } }
    ],
    insights: [
      'Whey and Greek yogurt provide rapid amino acid delivery to initiate muscle recovery.',
      'Wild berries contain dense polyphenols that combat exercise-induced oxidative stress.',
      'Swap half the maple syrup with cinnamon or low-sugar berry puree to trim simple sugars.'
    ]
  },
  {
    id: 'preset-4',
    mealName: 'Mediterranean Veggie & Chickpea Buddha Bowl',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop&q=80',
    totalCalories: 388,
    macros: { protein: 13, carbs: 48, fats: 16, fiber: 11 },
    confidence: 95,
    healthRating: 'A',
    healthScore: 91,
    summary: 'A fiber-rich plant bowl providing gut-supportive prebiotics, refreshing electrolyte-dense greens, and Mediterranean fats.',
    items: [
      { name: 'Seasoned Garbanzo Chickpeas', portion: '1/2 cup (100g)', calories: 140, macros: { protein: 6, carbs: 22, fats: 2, fiber: 6 } },
      { name: 'Greek Feta Cheese Crumbles', portion: '1 oz (28g)', calories: 75, macros: { protein: 4, carbs: 1, fats: 6, fiber: 0 } },
      { name: 'Kalamata Olives & Cucumber', portion: '6 olives + 1/2 cup', calories: 85, macros: { protein: 1, carbs: 5, fats: 7, fiber: 2 } },
      { name: 'Zesty Olive Oil Dressing', portion: '1 tbsp (15ml)', calories: 88, macros: { protein: 2, carbs: 20, fats: 1, fiber: 3 } }
    ],
    insights: [
      'Chickpeas deliver prebiotic resistant starches that feed beneficial gut microbiome flora.',
      'High in potassium and minerals from crisp cucumbers and fresh garden greens.',
      'To double protein density, add grilled tofu, chickpea falafel, or hemp seeds.'
    ]
  },
  {
    id: 'preset-5',
    mealName: 'Tandoori Paneer Tikka & Mint Chutney',
    imageUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&auto=format&fit=crop&q=80',
    totalCalories: 410,
    macros: { protein: 26, carbs: 18, fats: 24, fiber: 5 },
    confidence: 97,
    healthRating: 'A',
    healthScore: 93,
    summary: 'A high-protein, low-glycemic North Indian delicacy packed with cottage cheese protein, digestive herbs, and antioxidant spices.',
    items: [
      { name: 'Clay-Oven Roasted Cottage Cheese', portion: '6 large cubes (150g)', calories: 280, macros: { protein: 21, carbs: 4, fats: 20, fiber: 0 } },
      { name: 'Grilled Bell Peppers & Red Onion', portion: '1 cup (100g)', calories: 45, macros: { protein: 1.5, carbs: 9, fats: 0.5, fiber: 3 } },
      { name: 'Fresh Mint Coriander Chutney', portion: '2 tbsp (30ml)', calories: 35, macros: { protein: 1, carbs: 3, fats: 2, fiber: 2 } },
      { name: 'Lemon Juice & Chaat Spice Sprinkle', portion: '1 tbsp', calories: 10, macros: { protein: 0.2, carbs: 2, fats: 0, fiber: 0 } }
    ],
    insights: [
      'Excellent vegetarian source of slow-digesting casein protein supporting muscle preservation.',
      'Mint and turmeric in the marinade aid enzyme secretion and reduce post-meal bloating.',
      'Pair with 1 whole wheat roti or brown rice to turn this into a balanced complete meal.'
    ]
  },
  {
    id: 'preset-6',
    mealName: 'Herb Grilled Chicken, Sweet Potato & Asparagus',
    imageUrl: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&auto=format&fit=crop&q=80',
    totalCalories: 485,
    macros: { protein: 44, carbs: 42, fats: 11, fiber: 7 },
    confidence: 99,
    healthRating: 'A+',
    healthScore: 98,
    summary: 'The gold standard fitness bodybuilding meal delivering ultra-clean protein, low-GI complex carbs, and key micronutrients.',
    items: [
      { name: 'Herb-Marinated Chicken Breast', portion: '150g cooked', calories: 245, macros: { protein: 38, carbs: 0, fats: 5, fiber: 0 } },
      { name: 'Roasted Sweet Potato Wedges', portion: '1 medium (150g)', calories: 150, macros: { protein: 2.5, carbs: 34, fats: 0.5, fiber: 4 } },
      { name: 'Tender Grilled Asparagus Spears', portion: '6 spears (100g)', calories: 30, macros: { protein: 2.8, carbs: 4, fats: 0.3, fiber: 3 } },
      { name: 'Cold-Pressed Olive Oil Brush', portion: '1.5 tsp (7ml)', calories: 60, macros: { protein: 0.7, carbs: 4, fats: 5.2, fiber: 0 } }
    ],
    insights: [
      'High protein ratio (44g) maximizes muscle protein synthesis (MPS) post-training.',
      'Sweet potatoes supply beta-carotene (vitamin A) and steady glycogen replenishment.',
      'Asparagus acts as a natural prebiotic diuretic, supporting kidney function and digestion.'
    ]
  },
  {
    id: 'preset-7',
    mealName: 'Fresh Japanese Salmon Sushi & Edamame Bento',
    imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&auto=format&fit=crop&q=80',
    totalCalories: 520,
    macros: { protein: 32, carbs: 64, fats: 14, fiber: 6 },
    confidence: 96,
    healthRating: 'A',
    healthScore: 94,
    summary: 'A balanced Japanese bento box featuring omega-3 rich salmon sashimi rolls, steamed sea-salt edamame, and pickled ginger.',
    items: [
      { name: 'Atlantic Salmon & Avocado Roll', portion: '6 pieces', calories: 310, macros: { protein: 18, carbs: 42, fats: 9, fiber: 3 } },
      { name: 'Steamed Edamame in Pods', portion: '1/2 cup (80g)', calories: 120, macros: { protein: 11, carbs: 9, fats: 4.5, fiber: 4 } },
      { name: 'Cucumber & Yellowfin Tuna Roll', portion: '4 pieces', calories: 70, macros: { protein: 3, carbs: 12, fats: 0.5, fiber: 0 } },
      { name: 'Pickled Pink Ginger & Wasabi', portion: '2 tbsp', calories: 20, macros: { protein: 0, carbs: 4, fats: 0, fiber: 0 } }
    ],
    insights: [
      'Edamame provides complete plant-based soy protein and essential minerals.',
      'Raw salmon delivers natural astaxanthin antioxidants and essential fatty acids.',
      'Choose low-sodium soy sauce to manage daily sodium intake effectively.'
    ]
  },
  {
    id: 'preset-8',
    mealName: 'Acai & Pink Dragonfruit Antioxidant Super Bowl',
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&auto=format&fit=crop&q=80',
    totalCalories: 360,
    macros: { protein: 11, carbs: 54, fats: 12, fiber: 9 },
    confidence: 95,
    healthRating: 'A',
    healthScore: 90,
    summary: 'A refreshing superfood smoothie bowl loaded with anti-aging polyphenols, healthy chia fats, and natural tropical fruits.',
    items: [
      { name: 'Organic Acai & Pitaya Puree Base', portion: '1.5 cups (200g)', calories: 170, macros: { protein: 3, carbs: 32, fats: 4, fiber: 5 } },
      { name: 'Sliced Fresh Strawberries & Kiwi', portion: '1/2 cup (75g)', calories: 45, macros: { protein: 0.8, carbs: 10, fats: 0.3, fiber: 2 } },
      { name: 'Toasted Coconut Flakes & Almonds', portion: '2 tbsp (15g)', calories: 95, macros: { protein: 2.2, carbs: 4, fats: 7.5, fiber: 1.5 } },
      { name: 'Organic Black Chia & Hemp Seeds', portion: '1 tbsp (10g)', calories: 50, macros: { protein: 5, carbs: 8, fats: 0.2, fiber: 0.5 } }
    ],
    insights: [
      'Packed with anthocyanins and vitamin C to protect cells against oxidative damage.',
      'Chia & hemp seeds provide plant-based ALA Omega-3s and high dietary fiber.',
      'Keep toppings unsweetened to prevent excessive simple fruit sugar spikes.'
    ]
  },
  {
    id: 'preset-9',
    mealName: 'Wood-Fired Margherita Neapolitan Artisan Pizza',
    imageUrl: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800&auto=format&fit=crop&q=80',
    totalCalories: 620,
    macros: { protein: 24, carbs: 72, fats: 26, fiber: 4 },
    confidence: 93,
    healthRating: 'B',
    healthScore: 78,
    summary: 'Traditional Italian artisan pizza featuring long-fermented sourdough crust, San Marzano tomato sauce, and fresh mozzarella.',
    items: [
      { name: 'Slow-Fermented Sourdough Crust', portion: '2 large slices (160g)', calories: 360, macros: { protein: 10, carbs: 64, fats: 4, fiber: 3 } },
      { name: 'San Marzano Crushed Tomato Sauce', portion: '1/3 cup (80g)', calories: 35, macros: { protein: 1.5, carbs: 6, fats: 0.5, fiber: 1 } },
      { name: 'Fresh Mozzarella Di Bufala', portion: '60g', calories: 175, macros: { protein: 12, carbs: 1, fats: 14, fiber: 0 } },
      { name: 'Fresh Basil & Extra Virgin Olive Oil', portion: '1 tbsp', calories: 50, macros: { protein: 0.5, carbs: 1, fats: 7.5, fiber: 0 } }
    ],
    insights: [
      'Sourdough fermentation lowers glycemic index compared to commercial processed pizza crusts.',
      'Lycopene in cooked San Marzano tomatoes exhibits potent antioxidant properties.',
      'Pair with a side arugula salad to boost fiber and balance carb absorption.'
    ]
  },
  {
    id: 'preset-10',
    mealName: 'Keto Grass-Fed Cheeseburger & Zucchini Fries',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80',
    totalCalories: 590,
    macros: { protein: 42, carbs: 12, fats: 42, fiber: 4 },
    confidence: 94,
    healthRating: 'B',
    healthScore: 76,
    summary: 'A low-carb ketogenic meal featuring 100% grass-fed smashed beef patty, aged cheddar, and baked crisp zucchini fries.',
    items: [
      { name: '100% Grass-Fed Beef Burger Patty', portion: '170g patty', calories: 370, macros: { protein: 34, carbs: 0, fats: 26, fiber: 0 } },
      { name: 'Aged Sharp Cheddar Cheese Slice', portion: '1 slice (28g)', calories: 115, macros: { protein: 7, carbs: 0.4, fats: 9.5, fiber: 0 } },
      { name: 'Crispy Romaine Lettuce Wrap Bun', portion: '2 large leaves', calories: 15, macros: { protein: 0.8, carbs: 2, fats: 0.2, fiber: 1 } },
      { name: 'Baked Parmesan Zucchini Fries', portion: '1 cup (120g)', calories: 90, macros: { protein: 0.2, carbs: 9.6, fats: 6.3, fiber: 3 } }
    ],
    insights: [
      'Zero refined grain flour makes this suitable for strict Keto and Low-Carb diets.',
      'Grass-fed beef contains higher CLA (conjugated linoleic acid) and Omega-3 ratios.',
      'Enjoy in moderation due to higher saturated fat content.'
    ]
  }
];

// Sample Database for Barcode Lookup & Manual Food Search
export const FOOD_DATABASE = [
  { barcode: '012345678901', name: 'Greek Yogurt 0% Fat', brand: 'Chobani', calories: 90, protein: 16, carbs: 6, fats: 0, fiber: 0, serving: '170g container' },
  { barcode: '085239000012', name: 'Almond Milk Unsweetened', brand: 'Silk', calories: 30, protein: 1, carbs: 1, fats: 2.5, fiber: 1, serving: '1 cup (240ml)' },
  { barcode: '041520000234', name: 'Organic Rolled Oats', brand: 'Bob\'s Red Mill', calories: 190, protein: 7, carbs: 32, fats: 3.5, fiber: 5, serving: '1/2 cup (48g)' },
  { barcode: '073287000111', name: 'Whey Isolate Protein Powder', brand: 'Optimum Nutrition', calories: 120, protein: 24, carbs: 3, fats: 1, fiber: 0, serving: '1 scoop (30g)' },
  { barcode: '021000012345', name: 'Peanut Butter Smooth', brand: 'Jif', calories: 190, protein: 7, carbs: 8, fats: 16, fiber: 2, serving: '2 tbsp (32g)' },
  { barcode: '038000123456', name: 'Whole Wheat Sandwich Bread', brand: 'Sara Lee', calories: 120, protein: 5, carbs: 22, fats: 1.5, fiber: 3, serving: '2 slices (56g)' },
  { barcode: '051000000012', name: 'Chicken Breast Boneless Skinless', brand: 'Perdue', calories: 165, protein: 31, carbs: 0, fats: 3.6, fiber: 0, serving: '100g cooked' },
  { barcode: '078000000099', name: 'Brown Rice Cooked', brand: 'Uncle Ben\'s', calories: 215, protein: 5, carbs: 45, fats: 1.8, fiber: 3.5, serving: '1 cup (195g)' },
  { barcode: '089010580023', name: 'Tandoori Paneer Cubes', brand: 'Amul', calories: 265, protein: 18, carbs: 4, fats: 20, fiber: 0, serving: '100g serving' },
  { barcode: '011110038841', name: 'Wild Atlantic Salmon Fillet', brand: 'Kirkland', calories: 206, protein: 22, carbs: 0, fats: 12, fiber: 0, serving: '112g raw' },
  { barcode: '070847892012', name: 'Organic Hass Avocado', brand: 'Calavo', calories: 160, protein: 2, carbs: 9, fats: 15, fiber: 7, serving: '1 medium (150g)' },
  { barcode: '030000061234', name: 'Organic Pasture Raised Eggs', brand: 'Vital Farms', calories: 70, protein: 6, carbs: 0, fats: 5, fiber: 0, serving: '1 large egg' },
  { barcode: '085000213001', name: 'Organic White Quinoa', brand: 'Ancient Harvest', calories: 222, protein: 8, carbs: 39, fats: 4, fiber: 5, serving: '1 cup cooked' },
  { barcode: '022300012390', name: 'Organic Black Chia Seeds', brand: 'Navitas Organics', calories: 138, protein: 4.7, carbs: 12, fats: 8.7, fiber: 9.8, serving: '2 tbsp (28g)' },
  { barcode: '048000001288', name: 'Steamed Sweet Potato', brand: 'Fresh Produce', calories: 115, protein: 2, carbs: 27, fats: 0.2, fiber: 3.8, serving: '1 medium (130g)' },
  { barcode: '013000002341', name: 'Fresh Organic Broccoli', brand: 'Dole', calories: 45, protein: 3.7, carbs: 8.9, fats: 0.5, fiber: 3.8, serving: '1 cup chopped' },
  { barcode: '072250037129', name: 'Wild Organic Blueberries', brand: 'Driscoll\'s', calories: 84, protein: 1.1, carbs: 21, fats: 0.5, fiber: 3.6, serving: '1 cup (148g)' },
  { barcode: '041570002311', name: 'Raw Whole Almonds', brand: 'Blue Diamond', calories: 164, protein: 6, carbs: 6, fats: 14, fiber: 3.5, serving: '28g (23 nuts)' },
  { barcode: '034000001239', name: '85% Cocoa Dark Chocolate', brand: 'Lindt Excellence', calories: 170, protein: 3, carbs: 8, fats: 15, fiber: 3, serving: '3 squares (30g)' },
  { barcode: '085521000201', name: 'Protein Bar Peanut Butter', brand: 'Quest Nutrition', calories: 200, protein: 20, carbs: 22, fats: 7, fiber: 12, serving: '1 bar (60g)' },
  { barcode: '081529000112', name: '100% Pure Coconut Water', brand: 'Vita Coco', calories: 45, protein: 0, carbs: 11, fats: 0, fiber: 0, serving: '1 container (330ml)' },
  { barcode: '012000003412', name: 'Fresh Honeycrisp Apple', brand: 'Stemilt', calories: 95, protein: 0.5, carbs: 25, fats: 0.3, fiber: 4.4, serving: '1 medium apple' },
  { barcode: '040110000123', name: 'Fresh Cavendish Banana', brand: 'Chiquita', calories: 105, protein: 1.3, carbs: 27, fats: 0.3, fiber: 3.1, serving: '1 medium banana' },
  { barcode: '071430000124', name: 'Organic Baby Spinach', brand: 'Earthbound Farm', calories: 20, protein: 2.5, carbs: 3.2, fats: 0.3, fiber: 2.1, serving: '2 cups (85g)' },
  { barcode: '085421000301', name: 'Classic Garlic Hummus', brand: 'Sabra', calories: 70, protein: 2, carbs: 4, fats: 5, fiber: 1, serving: '2 tbsp (28g)' },
  { barcode: '089010580099', name: 'Cooked Basmati Rice', brand: 'India Gate', calories: 205, protein: 4.3, carbs: 45, fats: 0.5, fiber: 1.2, serving: '1 cup (158g)' },
  { barcode: '089012340055', name: 'South Indian Masala Dosa', brand: 'MTR Ready', calories: 280, protein: 6.5, carbs: 48, fats: 7.2, fiber: 3.5, serving: '1 dosa (150g)' },
  { barcode: '071510001234', name: 'Steamed Shelled Edamame', brand: 'Seapoint Farms', calories: 100, protein: 9, carbs: 8, fats: 3.5, fiber: 4, serving: '1/2 cup (75g)' },
  { barcode: '085239001122', name: 'Matcha Green Tea Powder', brand: 'Ippodo Tea', calories: 10, protein: 1, carbs: 1, fats: 0, fiber: 1, serving: '1 tsp (2g)' },
  { barcode: '089010580120', name: 'Whole Wheat Chapati / Roti', brand: 'Aashirvaad', calories: 104, protein: 3.1, carbs: 18, fats: 2.2, fiber: 2.8, serving: '1 roti (40g)' },
  { barcode: '038000012389', name: 'Natural Peanut Butter Crunch', brand: 'Teddy', calories: 190, protein: 8, carbs: 7, fats: 16, fiber: 3, serving: '2 tbsp (32g)' }
];

// Health Grade Rating Helper
export function calculateHealthRating(calories, protein, fiber, fats) {
  let score = 70;
  if (protein >= 20) score += 12;
  else if (protein >= 10) score += 6;

  if (fiber >= 5) score += 10;
  else if (fiber >= 3) score += 5;

  if (fats <= 25 && fats >= 5) score += 8;

  if (calories > 800) score -= 10;
  else if (calories <= 600 && calories >= 250) score += 5;

  score = Math.min(100, Math.max(40, score));

  let rating = 'B';
  if (score >= 90) rating = 'A+';
  else if (score >= 80) rating = 'A';
  else if (score >= 65) rating = 'B';
  else if (score >= 50) rating = 'C';
  else rating = 'D';

  return { score, rating };
}

// AI Coach Advice Generator based on Daily Macros Logged
export function generateAICoachAdvice(totals, goals) {
  const calRemaining = goals.calorieTarget - totals.calories;
  const proteinRemaining = goals.proteinTarget - totals.protein;
  const carbsRemaining = goals.carbsTarget - totals.carbs;
  const fatRemaining = goals.fatTarget - totals.fat;
  const waterRemaining = goals.waterTarget - totals.water;

  const tips = [];
  const suggestions = [];

  if (calRemaining > 400 && proteinRemaining > 30) {
    tips.push(`You have **${calRemaining} kcal** and **${proteinRemaining}g of protein** left in your daily budget!`);
    suggestions.push({
      title: 'High-Protein Evening Snack',
      detail: 'Consider a 200g serving of non-fat Greek yogurt topped with chia seeds or a scoop of whey protein in almond milk.',
      target: '+25-30g Protein'
    });
  } else if (calRemaining < 0) {
    tips.push(`You have exceeded your target calorie goal by **${Math.abs(calRemaining)} kcal** today.`);
    suggestions.push({
      title: 'Hydration & Light Activity',
      detail: 'Focus on staying hydrated with water or herbal tea, and aim for a 20-minute light evening walk to assist digestion.',
      target: 'Digestive Recovery'
    });
  } else {
    tips.push(`Great job! You are within **${Math.abs(calRemaining)} kcal** of your target calorie burn.`);
  }

  if (proteinRemaining <= 0) {
    tips.push('🎉 **Protein Goal Achieved!** Muscle recovery and synthesis are well supported today.');
  }

  if (waterRemaining > 1000) {
    suggestions.push({
      title: 'Boost Water Intake',
      detail: `You still need **${waterRemaining} ml** of water to hit your hydration target. Grab a glass right now!`,
      target: `+${Math.round(waterRemaining / 250)} Glasses`
    });
  }

  if (totals.fiber < goals.fiberTarget / 2 && totals.calories > 500) {
    suggestions.push({
      title: 'Fiber Enrichment',
      detail: 'Your dietary fiber is currently low. Try adding steamed broccoli, raspberries, or chia seeds to your next meal.',
      target: '+5-10g Fiber'
    });
  }

  return { tips, suggestions };
}
