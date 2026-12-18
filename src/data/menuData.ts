export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description?: string;
  tags?: string[];
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle?: string;
  items: MenuItem[];
}

export interface HotelInfo {
  name: string;
  tagline: string;
  currencyNote: string;
  allergyNote: string;
  wifiName: string;
  openingHours: string;
  email: string;
  phones: string[];
  socials: {
    label: string;
    value: string;
  }[];
}

export const hotelInfo: HotelInfo = {
  name: 'Baroc Hotel',
  tagline: 'Dining & Lounge Menu · Welkite',
  currencyNote: 'All prices in Ethiopian Birr (ETB)',
  allergyNote: 'Please inform your server of any allergies or dietary requests.',
  wifiName: 'Baroc Hotel Guest Wi-Fi (Ask reception for password)',
  openingHours: 'Daily · 6:30 AM – 11:00 PM',
  email: 'barochotelw@gmail.com',
  phones: ['0914383809', '0917383835', '0917478389', '0939494999'],
  socials: [
    { label: 'Google', value: 'Baroc Hotel' },
    { label: 'TikTok', value: '@BarocHoteltiktok' },
    { label: 'Facebook', value: 'Barochotelwelkite' },
  ],
};

export const menuData: MenuCategory[] = [
  {
    id: 'breakfast',
    title: 'Breakfast & Classics',
    items: [
      {
        id: 'scramble-egg',
        name: 'Scramble Egg',
        price: '400',
        description: 'Egg, salt, oil, onion, pepper',
      },
      {
        id: 'egg-with-meat',
        name: 'Egg With Meat',
        price: '700',
        description: 'Egg, meat, oil, onion, garlic, green pepper, local butter',
      },
      {
        id: 'fetira-with-honey',
        name: 'Fetira With Honey',
        price: '300',
        description: 'Flour, salt, sugar, honey',
        tags: ['Vegetarian'],
      },
      {
        id: 'fetira-with-honey-egg',
        name: 'Fetira With Honey + Egg',
        price: '500',
        description: 'Flour, salt, sugar, honey, egg',
      },
      {
        id: 'speacial-fetira',
        name: 'Speacial Fetira',
        price: '700',
        description: 'Flour, salt, sugar, honey, eggs, onion, green pepper, tomato, meat',
        tags: ['House Special'],
      },
      {
        id: 'chechebsa-with-honey',
        name: 'Chechebsa With Honey',
        price: '300',
        description: 'Flour or teff, salt, local butter, berbere, honey',
        tags: ['Vegetarian', 'Spicy'],
      },
      {
        id: 'chechebsa-with-butter',
        name: 'Chechebsa With Butter',
        price: '400',
        description: 'Flour or teff, salt, local butter, berbere (no honey)',
        tags: ['Vegetarian', 'Spicy'],
      },
      {
        id: 'speacial-chechebsa',
        name: 'Speacial Chechebsa',
        price: '600',
        description: 'Flour or teff, local butter, berbere, salt, egg, yogurt',
        tags: ['House Special', 'Spicy'],
      },
      {
        id: 'normal-omlet',
        name: 'Normal Omlet',
        price: '300',
        description: 'Egg, oil, salt, white pepper, bread',
      },
      {
        id: 'speacial-omlet',
        name: 'Speacial Omlet',
        price: '500',
        description: 'Egg, oil, onion, salt, white pepper, green pepper, minced meat, korerima powder',
        tags: ['House Special'],
      },
      {
        id: 'cheese-omlet',
        name: 'Cheese Omlet',
        price: '500',
        description: 'Egg, oil, salt, white pepper, cheese, bread',
        tags: ['Vegetarian'],
      },
      {
        id: 'tibs-firfir',
        name: 'Tibs Firfir',
        price: '600',
        description: 'Beef, oil, garlic, onion, salt, local spices, local butter',
        tags: ['Spicy'],
      },
      {
        id: 'special-tibs-firfir',
        name: 'Special Tibs Firfir',
        price: '800',
        description: 'Berbere, onion, local cheese, kitfo, egg, injera, local butter, garlic, salt',
        tags: ['House Special', 'Spicy'],
      },
      {
        id: 'pancake',
        name: 'Pancake',
        price: '300',
        description: 'Flour, egg, milk, sugar, vanilla',
        tags: ['Vegetarian'],
      },
      {
        id: 'dulet',
        name: 'Dulet',
        price: '600',
        description: 'Beef meat, tripe, butter, salt',
      },
      {
        id: 'firfir-with-butter',
        name: 'Firfir With Butter',
        price: '400',
        description: 'Local butter, oil, injera, berbere, tomato, onion, white onion, salt',
        tags: ['Vegetarian', 'Spicy'],
      },
      {
        id: 'spaghetti-with-meat',
        name: 'Spaghetti With Meat',
        price: '700',
        description: 'Spaghetti, beef, red onion, garlic, tomato, tomato paste, oil, spiced butter, salt, black pepper',
      },
      {
        id: 'rice-with-meat',
        name: 'Rice With Meat',
        price: '700',
        description: 'Rice, beef, red onion, garlic, tomato, oil, spiced butter, salt, spices',
      },
    ],
  },
  {
    id: 'vegetables',
    title: 'Vegetables & Salads',
    items: [
      {
        id: 'special-salad',
        name: 'Special Salad',
        price: '450',
        description: 'Lettuce, tomato, onion, cucumber, avocado, boiled egg, tuna, olive oil, lemon juice, salt',
        tags: ['House Special'],
      },
      {
        id: 'tomato-salad',
        name: 'Tomato Salad',
        price: '300',
        description: 'Tomato, red onion, green chili, oil, lemon juice, salt',
        tags: ['Vegetarian'],
      },
      {
        id: 'tomato-slightly-cooked',
        name: 'Tomato Slightly Cooked',
        price: '300',
        description: 'Tomato, red onion, garlic, green chili, oil, salt',
        tags: ['Vegetarian'],
      },
      {
        id: 'rice-with-vegetable',
        name: 'Rice With Vegetable',
        price: '300',
        description: 'Rice, carrot, potato, green beans, cabbage, red onion, garlic, oil, salt',
        tags: ['Vegetarian'],
      },
      {
        id: 'rice-with-tomato-sauce-veg',
        name: 'Rice With Tomato Sauce',
        price: '300',
        description: 'Rice, tomato, red onion, garlic, tomato paste, oil, salt',
        tags: ['Vegetarian'],
      },
      {
        id: 'macaroni-with-vegetable',
        name: 'Macaroni With Vegetable',
        price: '300',
        description: 'Macaroni, carrot, potato, green beans, cabbage, red onion, garlic, oil, salt',
        tags: ['Vegetarian'],
      },
      {
        id: 'pasta-with-vegetable',
        name: 'Pasta With Vegetable',
        price: '300',
        description: 'Spaghetti, carrot, potato, cabbage, red onion, garlic, oil, salt',
        tags: ['Vegetarian'],
      },
      {
        id: 'tuna-salad',
        name: 'Tuna Salad',
        price: '500',
        description: 'Tuna, lettuce, tomato, red onion, green chili, oil, lemon juice, salt',
      },
      {
        id: 'spaghetti-with-tuna',
        name: 'Spaghetti With Tuna',
        price: '500',
        description: 'Spaghetti, tuna, tomato, red onion, garlic, tomato paste, oil, salt',
      },
      {
        id: 'rice-with-tuna',
        name: 'Rice With Tuna',
        price: '500',
        description: 'Rice, tuna, tomato, red onion, garlic, tomato paste, oil, salt',
      },
      {
        id: 'cooked-vegetable',
        name: 'Cooked Vegetable',
        price: '300',
        description: 'Potato, carrot, cabbage, green beans, red onion, garlic, turmeric, oil, salt',
        tags: ['Vegetarian'],
      },
      {
        id: 'habesha-gomen-tibs',
        name: 'Habesha Gomen Tibs',
        price: '400',
        description: 'Collard greens, red onion, garlic, green chili, oil, salt',
        tags: ['Vegetarian'],
      },
    ],
  },
  {
    id: 'burgers',
    title: 'Burgers',
    items: [
      {
        id: 'baroc-special-burger',
        name: 'Baroc Special Burger',
        price: '1000',
        description: 'Burger bun, beef patty, egg, cheese, lettuce, tomato, onion, mayonnaise, ketchup, mustard, oil, salt',
        tags: ['House Special'],
      },
      {
        id: 'cheese-burger',
        name: 'Cheese Burger',
        price: '1000',
        description: 'Burger bun, beef patty, cheese, lettuce, tomato, onion, mayonnaise, ketchup, oil, salt',
      },
      {
        id: 'beef-burger',
        name: 'Beef Burger',
        price: '700',
        description: 'Burger bun, beef patty, lettuce, tomato, onion, mayonnaise, ketchup, oil, salt',
      },
      {
        id: 'double-burger',
        name: 'Double Burger',
        price: '1200',
        description: 'Burger bun, double beef patty, cheese, lettuce, tomato, onion, mayonnaise, ketchup, oil, salt',
      },
    ],
  },
  {
    id: 'fish',
    title: 'Fish',
    items: [
      {
        id: 'fish-cutlet',
        name: 'Fish Cutlet',
        price: '800',
        description: 'Fish fillet, bread crumbs, egg, flour, onion, garlic, green chili, lemon, oil, salt, black pepper',
      },
      {
        id: 'fish-goulash',
        name: 'Fish Goulash',
        price: '800',
        description: 'Fish fillet, tomato, tomato paste, onion, garlic, green chili, oil, salt, spices',
        tags: ['Spicy'],
      },
      {
        id: 'fish-dulet',
        name: 'Fish Dulet',
        price: '600',
        description: 'Finely chopped fish, red onion, garlic, green chili, spiced butter, oil, berbere or mitmita, salt',
        tags: ['Spicy'],
      },
      {
        id: 'fish-tibs',
        name: 'Fish Tibs',
        price: '800',
        description: 'Fish cubes, onion, garlic, green chili, rosemary, spiced butter, oil, salt',
      },
      {
        id: 'fish-shekla',
        name: 'Fish Shekla',
        price: '1000',
        description: 'Fish fillet, onion, garlic, tomato, green chili, spiced butter, oil, berbere or spices, salt',
        tags: ['Spicy'],
      },
    ],
  },
  {
    id: 'juices',
    title: 'Fresh Juices',
    items: [
      {
        id: 'papaya-juice',
        name: 'Papaya Juice',
        price: '200',
        description: 'Fresh papaya, water, sugar or honey (optional), lime juice (optional)',
        tags: ['Vegetarian'],
      },
      {
        id: 'mango-juice',
        name: 'Mango Juice',
        price: '200',
        description: 'Fresh mango, water, sugar or honey (optional), lime juice (optional)',
        tags: ['Vegetarian'],
      },
      {
        id: 'avocado-juice',
        name: 'Avocado Juice',
        price: '200',
        description: 'Ripe avocado, milk or water, sugar or honey, lime juice',
        tags: ['Vegetarian'],
      },
      {
        id: 'mixed-juice',
        name: 'Mixed Juice',
        price: '200',
        description: 'Papaya, mango, avocado, water, sugar or honey, lime juice',
        tags: ['Vegetarian'],
      },
      {
        id: 'habab-juice',
        name: 'Habab Juice (Watermelon Juice)',
        price: '200',
        description: 'Fresh watermelon, water or ice (optional), sugar (optional), lime juice (optional)',
        tags: ['Vegetarian'],
      },
      {
        id: 'special-juice',
        name: 'Special Juice',
        price: '300',
        description: 'Layered fresh avocado, mango, papaya, watermelon, banana or strawberry (if available), milk, honey or sugar, lime juice',
        tags: ['House Special', 'Vegetarian'],
      },
    ],
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches & Sides',
    items: [
      {
        id: 'baroc-special-sandwich',
        name: 'BAROC SPECIAL SANDWICH',
        price: '400',
        description: 'Sandwich bread, meat or tuna, egg, cheese, lettuce, tomato, onion, mayonnaise, ketchup, oil, salt',
        tags: ['House Special'],
      },
      {
        id: 'egg-sandwich',
        name: 'Egg Sandwich',
        price: '350',
        description: 'Sandwich bread, egg, lettuce, tomato, onion, mayonnaise, oil, salt, black pepper',
        tags: ['Vegetarian'],
      },
      {
        id: 'vegetable-sandwich',
        name: 'Vegetable Sandwich',
        price: '250',
        description: 'Sandwich bread, lettuce, tomato, cucumber, onion, avocado, mayonnaise, oil, salt',
        tags: ['Vegetarian'],
      },
      {
        id: 'club-sandwich',
        name: 'Club Sandwich',
        price: '400',
        description: 'Sandwich bread, meat or chicken, egg, cheese, lettuce, tomato, onion, mayonnaise, oil, salt',
      },
      {
        id: 'chips',
        name: 'Chips',
        price: '200',
        description: 'Potatoes, cooking oil, salt',
        tags: ['Vegetarian'],
      },
    ],
  },
  {
    id: 'soups',
    title: 'Soups',
    items: [
      {
        id: 'vegetable-soup',
        name: 'Vegetable Soup',
        price: '100',
        description: 'Potato, carrot, cabbage, green beans, onion, garlic, oil, salt, spices',
        tags: ['Vegetarian'],
      },
      {
        id: 'meat-soup',
        name: 'Meat Soup',
        price: '200',
        description: 'Beef, potato, carrot, onion, garlic, oil, salt, spices',
      },
    ],
  },
  {
    id: 'pizza',
    title: 'Pizza',
    items: [
      {
        id: 'baroc-special-pizza-big',
        name: 'Baroc Special Pizza BIG SIZE',
        price: '1000',
        description: 'Pizza dough, tomato sauce, mozzarella cheese, beef, chicken or sausage, bell pepper, onion, olive, mushroom, egg, oil, salt, oregano',
        tags: ['House Special'],
      },
      {
        id: 'baroc-special-pizza-mini',
        name: 'Baroc Special Pizza MINI SIZE',
        price: '700',
        description: 'Pizza dough, tomato sauce, mozzarella cheese, beef or sausage, bell pepper, onion, olive, mushroom, oil, salt, oregano',
        tags: ['House Special'],
      },
      {
        id: 'vegetable-pizza',
        name: 'Vegetable Pizza',
        price: '400',
        description: 'Pizza dough, tomato sauce, mozzarella cheese, bell pepper, onion, tomato, mushroom, olive, corn, oil, salt, oregano',
        tags: ['Vegetarian'],
      },
      {
        id: 'tuna-pizza',
        name: 'Tuna Pizza',
        price: '800',
        description: 'Pizza dough, tomato sauce, mozzarella cheese, tuna, onion, bell pepper, olive, oil, salt, oregano',
      },
      {
        id: 'meat-pizza',
        name: 'Meat Pizza',
        price: '800',
        description: 'Pizza dough, tomato sauce, mozzarella cheese, spiced beef, onion, bell pepper, garlic, oil, salt, oregano',
      },
      {
        id: 'cheese-pizza',
        name: 'Cheese Pizza',
        price: '800',
        description: 'Pizza dough, tomato sauce, mozzarella cheese, cheddar or local cheese, oil, salt, oregano',
        tags: ['Vegetarian'],
      },
    ],
  },
  {
    id: 'baroc-special-foods',
    title: 'Baroc Special Foods',
    items: [
      {
        id: 'lamb-shekla-tibs',
        name: 'Lamb Shekla Tibs',
        price: '1000',
        description: 'Lamb meat, red onion, garlic, green chili, rosemary, spiced butter or oil, berbere or mitmita, salt',
        tags: ['Spicy'],
      },
      {
        id: 'shekla-tibs',
        name: 'Shekla Tibs',
        price: '800',
        description: 'Beef cubes, red onion, garlic, green chili, rosemary, spiced butter or oil, berbere or mitmita, salt',
        tags: ['Spicy'],
      },
      {
        id: 'lamb-tibs',
        name: 'Lamb Tibs',
        price: '800',
        description: 'Lamb cubes, red onion, garlic, green chili, rosemary, spiced butter or oil, salt',
      },
      {
        id: 'tegabino-with-butter',
        name: 'Tegabino With Butter',
        price: '300',
        description: 'Roasted chickpea flour (shiro), red onion, garlic, berbere, spiced butter, oil, salt, water',
        tags: ['Vegetarian', 'Spicy'],
      },
      {
        id: 'bozena-shiro',
        name: 'Bozena Shiro',
        price: '350',
        description: 'Chickpea flour (shiro), cubed beef, red onion, garlic, berbere, spiced butter, oil, salt, water',
        tags: ['Spicy'],
      },
      {
        id: 'shiro-with-butter',
        name: 'Shiro With Butter',
        price: '350',
        description: 'Chickpea flour (shiro), red onion, garlic, berbere, spiced butter, oil, salt, water',
        tags: ['Vegetarian', 'Spicy'],
      },
      {
        id: 'quanta-firfir',
        name: 'Quanta Firfir',
        price: '800',
        description: 'Dried spiced beef (quanta), injera, berbere, red onion, garlic, spiced butter, oil, salt',
        tags: ['Spicy'],
      },
      {
        id: 'special-quanta-firfir',
        name: 'Special Quanta Firfir',
        price: '1000',
        description: 'Dried spiced beef (quanta), fresh beef or egg, injera, berbere, red onion, garlic, spiced butter, ayib (local cheese), green chili, salt',
        tags: ['House Special', 'Spicy'],
      },
      {
        id: 'special-kitfo',
        name: 'Special Kitfo',
        price: '1500',
        description: 'Finely minced lean beef made by hand not machine, mitmita, spiced butter (kibe), ayib (local cheese), cooked collard greens (gomen), injera, kocho (optional)',
        tags: ['House Special', 'Spicy'],
      },
      {
        id: 'gomen-kitfo',
        name: 'Gomen Kitfo',
        price: '700',
        description: 'Finely chopped collard greens (gomen), minced beef, mitmita or berbere, red onion, garlic, spiced butter, oil, salt',
        tags: ['Spicy'],
      },
      {
        id: 'zimamujat',
        name: 'Zimamujat',
        price: '800',
        description: 'Spiced beef, injera or kocho, berbere or mitmita, red onion, garlic, green chili, spiced butter, oil, salt',
        tags: ['Spicy'],
      },
    ],
  },
  {
    id: 'fasting-dishes',
    title: 'Fasting Dishes',
    items: [
      {
        id: 'beyaynetu',
        name: 'Beyaynetu',
        price: '300',
        description: 'Injera, split pea stew (Kik Wot), red lentil stew (Misir Wot), mild stew/vegetables, collard greens (Gomen), cabbage with carrots & potatoes, fresh salad',
        tags: ['Vegetarian', 'Fasting'],
      },
      {
        id: 'tegabino',
        name: 'Tegabino',
        price: '350',
        description: 'Injera, spiced chickpea stew (Shiro Wot), red chili paste (Berbere), fasting oil/spiced oil, garlic, green chili, fresh salad',
        tags: ['Vegetarian', 'Fasting', 'Spicy'],
      },
      {
        id: 'fasting-buffet',
        name: 'Fasting Buffet',
        price: '400',
        description: 'Injera, assorted fasting stews (split pea, lentil, shiro), collard greens, cabbage mix, potato stew, pasta or rice, fresh salad, fasting firfir/rotating sides',
        tags: ['Vegetarian', 'Fasting'],
      },
      {
        id: 'shiro-feses',
        name: 'Shiro Feses',
        price: '300',
        description: 'Injera, light/thin chickpea stew (Shiro), onions, cooking oil, Ethiopian spices, green chili',
        tags: ['Vegetarian', 'Fasting'],
      },
      {
        id: 'suf-fitfit',
        name: 'Suf Fitfit',
        price: '300',
        description: 'Shredded injera, roasted sunflower seed emulsion/milk (Suf), onions, green chili, chili/spices, oil',
        tags: ['Vegetarian', 'Fasting'],
      },
      {
        id: 'spaghetti-with-tomato-sauce',
        name: 'Spaghetti with Tomato Sauce',
        price: '300',
        description: 'Spaghetti pasta, tomato sauce, onions, garlic, cooking oil, herbs/seasoning & salt',
        tags: ['Vegetarian', 'Fasting'],
      },
      {
        id: 'rice-with-tomato-sauce-fasting',
        name: 'Rice with Tomato Sauce',
        price: '300',
        description: 'Steamed rice, tomato sauce, onions, garlic, carrots/vegetables (as prepared), cooking oil',
        tags: ['Vegetarian', 'Fasting'],
      },
      {
        id: 'macaroni-with-tomato-sauce',
        name: 'Macaroni with Tomato Sauce',
        price: '300',
        description: 'Macaroni pasta, tomato sauce, onions, garlic, cooking oil, seasoning & salt',
        tags: ['Vegetarian', 'Fasting'],
      },
      {
        id: 'fasting-firfir',
        name: 'Fasting Firfir',
        price: '300',
        description: 'Shredded injera, spiced onion-berbere sauce (or savory stew base), fasting oil, green chili, spices',
        tags: ['Vegetarian', 'Fasting', 'Spicy'],
      },
      {
        id: 'fasting-gomen-kitfo',
        name: 'Fasting Gomen Kitfo',
        price: '500',
        description: 'Finely chopped collard greens (Gomen), fasting spiced oil/butter alternative, mitmita/spices, garlic, injera (or kocho if offered)',
        tags: ['Vegetarian', 'Fasting', 'Spicy'],
      },
    ],
  },
  {
    id: 'hot-beverages',
    title: 'Hot Beverages',
    items: [
      {
        id: 'tea',
        name: 'Tea',
        price: '30',
        description: 'Tea leaves, water, sugar (optional spices or lemon)',
      },
      {
        id: 'jebena-buna',
        name: 'Jebena Buna',
        price: '50',
        description: 'Freshly brewed coffee in a clay jebena, water, sugar (optional traditional herb/rue)',
      },
      {
        id: 'baroc-coffee',
        name: 'BAROC Coffee',
        price: '50',
        description: 'Roasted and ground coffee, water, sugar, prepared by machine (not jebena)',
      },
      {
        id: 'macchiato',
        name: 'Macchiato',
        price: '100',
        description: 'Espresso coffee, steamed/frothed milk, sugar',
      },
      {
        id: 'peanut-tea',
        name: 'Peanut Tea',
        price: '100',
        description: 'Ground peanuts/peanut paste, tea leaves or warm infusion base, water, sugar, optional spices',
      },
      {
        id: 'spris',
        name: 'Spris',
        price: '70',
        description: 'Strong coffee (espresso or brewed coffee), tea, sugar, water (served layered or blended)',
      },
      {
        id: 'milk',
        name: 'Milk',
        price: '90',
        description: 'Fresh milk (optional sugar or cinnamon/spice)',
      },
      {
        id: 'kishir',
        name: 'Kishir',
        price: '70',
        description: 'Ground coffee husk/cherry shells (Kishir), water, sugar, traditional spices (as prepared)',
      },
      {
        id: 'orange-tea',
        name: 'Orange Tea',
        price: '70',
        description: 'Tea leaves, fresh orange juice or zest/peel, water, sugar',
      },
      {
        id: 'pineapple-tea',
        name: 'Pineapple Tea',
        price: '70',
        description: 'Tea leaves, pineapple juice or pieces, water, sugar',
      },
      {
        id: 'mango-tea',
        name: 'Mango Tea',
        price: '70',
        description: 'Tea leaves, mango juice or pulp, water, sugar',
      },
      {
        id: 'special-tea',
        name: 'Special Tea',
        price: '100',
        description: 'Tea leaves, warming spices (such as cinnamon, cardamom, ginger), water, sugar (plus fruit infusion or house special blend as prepared)',
        tags: ['House Special'],
      },
    ],
  },
  {
    id: 'soft-drinks',
    title: 'Soft Drinks & Water',
    items: [
      { id: 'soft-drink', name: 'Soft Drink', price: '70' },
      { id: 'ambo-mineral-water', name: 'Ambo Mineral Water', price: '70' },
      { id: 'water-05l', name: '0.5 liter water', price: '40' },
      { id: 'water-1l', name: '1 Liter water', price: '50' },
    ],
  },
  {
    id: 'beer',
    title: 'Beer',
    items: [
      { id: 'norma-beers', name: 'Norma Beers', price: '100' },
      { id: 'bedele-spacial-big', name: 'Bedele SPACIAL big', price: '110' },
      { id: 'heineken', name: 'Heineken', price: '120' },
      { id: 'arada-beer', name: 'ARADA BEER', price: '130' },
      { id: 'feta-beer', name: 'Feta BEER', price: '70' },
    ],
  },
  {
    id: 'wine',
    title: 'Wine',
    items: [
      { id: 'kamila', name: 'Kamila', price: '1200' },
      { id: 'axumit-big', name: 'Axumit Big', price: '1200' },
      { id: 'gouder-big', name: 'Gouder Big', price: '800' },
      { id: 'awash-big', name: 'Awash Big', price: '800' },
    ],
  },
  {
    id: 'whisky',
    title: 'Whisky',
    items: [
      { id: 'blue-label', name: 'Blue Label', price: '96,000' },
      { id: 'gold-label', name: 'Gold Label', price: '23,000' },
      { id: 'double-black-1l', name: 'Double Black 1 Liter', price: '17,000' },
      { id: 'black-label-1l', name: 'Black Label 1 Liter', price: '12,800' },
      { id: 'black-label-05l', name: 'Black Label 0.5 Liter', price: '6,800' },
      { id: 'red-label-1l', name: 'Red Label 1 Liter', price: '9,000' },
      { id: 'red-label-05l', name: 'Red Label 0.5 Liter', price: '4,800' },
    ],
  },
  {
    id: 'vodka',
    title: 'Vodka',
    items: [
      { id: 'grey-goose', name: 'Grey Goose', price: '12,000' },
      { id: 'absolute-vodka', name: 'Absolute Vodka', price: '9,000' },
      { id: 'stolichnya-1l', name: 'Stolichnya 1 Liter', price: '9,000' },
      { id: 'stolichnya-075l', name: 'Stolichnya 0.75 Liter', price: '7,500' },
      { id: 'stolichnya-05l', name: 'Stolichnya 0.5 Liter', price: '4,000' },
      { id: 'winter-palace-1l', name: 'Winter Palace 1 Liter', price: '7,500' },
      { id: 'winter-palace-05l', name: 'Winter Palace 0.5 liter', price: '4,000' },
    ],
  },
  {
    id: 'other-spirits',
    title: 'Other Spirits',
    items: [
      { id: 'gordon-gin', name: 'Gordon Gin', price: '8,000' },
      { id: 'sambuka', name: 'Sambuka', price: '6,500' },
      { id: 'tekila', name: 'Tekila', price: '7,000' },
      { id: 'amarula', name: 'Amarula', price: '8,500' },
    ],
  },
  {
    id: 'per-glass',
    title: 'Drinks Per Glass',
    items: [
      { id: 'black-label-glass', name: 'Black Label', price: '400', description: 'Whisky per glass' },
      { id: 'red-label-glass', name: 'Red Label', price: '250', description: 'Whisky per glass' },
      { id: 'absolute-vodka-glass', name: 'Absolute Vodka', price: '250', description: 'Vodka per glass' },
      { id: 'gordon-gin-glass', name: 'Gordon Gin', price: '250', description: 'Per glass' },
      { id: 'amarula-glass', name: 'Amarula', price: '300', description: 'Per glass' },
    ],
  },
];
