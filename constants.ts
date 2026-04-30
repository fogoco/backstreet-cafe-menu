
import { MenuItem, Category } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // BREAKFAST
  {
    id: 'b1',
    name: 'Eggs your way (gfo)',
    description: 'Toasted sourdough, two poached eggs, relish (home-made), baby spinach.',
    price: 14.9,
    category: Category.BREAKFAST,
    imageUrl: '/images/Breakfast/Eggs your way (gfo).jpg',
    tags: ['gfo'],
    ingredients: ['Sourdough bread', 'Poached eggs', 'Relish', 'Baby spinach'],
    extras: [
      { name: 'Extra egg', price: 3 },
      { name: 'Bacon', price: 6 },
      { name: 'Haloumi', price: 7 },
      { name: 'Hash brown', price: 6 }
    ]
  },
  {
    id: 'b2',
    name: 'Green Brekky Burrito',
    description: 'Scrambled eggs, crispy bacon, baby spinach & Mexican melted cheese, all wrapped in a spinach tortilla, with our house-made chipotle & romesco sauce.',
    price: 23.9,
    category: Category.BREAKFAST,
    imageUrl: '/images/Breakfast/Green Brekky Burrito.jpg',
    ingredients: ['Scrambled eggs', 'Bacon', 'Baby spinach', 'Mexican cheese blend', 'Spinach tortilla', 'Chipotle sauce', 'Romesco sauce'],
    extras: [
      { name: 'Smashed avo', price: 3 }
    ]
  },
  {
    id: 'b4',
    name: 'Brekky Burger',
    description: 'Scrambled eggs, crispy bacon, baby spinach & Mexican melted cheese blend, all wrapped in a spinach tortilla, with our house-made chipotle & romesco sauce.',
    price: 17.9,
    category: Category.BREAKFAST,
    imageUrl: '/images/Breakfast/Brekky Burger.jpg',
    ingredients: ['Scrambled eggs', 'Bacon', 'Baby spinach', 'Mexican cheese blend', 'Spinach tortilla', 'Chipotle sauce', 'Romesco sauce'],
    extras: [
      { name: 'Smashed avo', price: 3 },
      { name: 'Poached eggs', price: 3 }
    ]
  },
  {
    id: 'b6',
    name: 'Smashed Avo (gfo)(v)',
    description: 'Toasted sourdough,, all home-made radish, chilli, whipped feta, one poached egg, dukkah',
    price: 22.9,
    category: Category.BREAKFAST,
    imageUrl: '/images/Breakfast/Smashed-Avo.jpg',
    tags: ['gfo', 'v'],
    ingredients: ['Sourdough bread', 'Avocado', 'Radish', 'Chilli', 'Whipped feta', 'Poached egg', 'Dukkah'],
    extras: [
      { name: 'Extra egg', price: 3 },
      { name: 'Bacon', price: 6 },
      { name: 'Smoked salmon', price: 7 }
    ]
  },
  {
    id: 'b7',
    name: 'Eggs Benedict (gfo)',
    description: 'Smashed avocado, poached eggs, baby spinach, house hollandaise, english muffin',
    price: 24.9,
    category: Category.BREAKFAST,
    imageUrl: '/images/Breakfast/Eggs Benedict (gfo).jpg',
    tags: ['gfo'],
    ingredients: ['Smashed avocado', 'Poached eggs', 'Baby spinach', 'House hollandaise', 'English muffin'],
    extras: [
      { name: 'Choice of bacon  24.9', price: 0 },
      { name: 'Add smoked salmon +3', price: 0 }
    ]
  },
  {
    id: 'b8',
    name: 'Breadless Benedict (gf)',
    description: 'Corn fritters, smashed avocado, poached eggs, baby spinach, house hollandaise',
    price: 25.9,
    category: Category.BREAKFAST,
    imageUrl: '/images/Breakfast/Breadless Benedict (gf).jpg',
    tags: ['gf'],
    ingredients: ['Corn fritters', 'Smashed avocado', 'Poached eggs', 'Baby spinach', 'House hollandaise'],
    extras: [
      { name: 'Choice of bacon 25.9 or smoked salmon +3', price: 0 }
    ]
  },
  {
    id: 'b9',
    name: 'Corn Fritters (gf)(v)',
    description: 'Smashed avocado, whipped feta, one poached egg',
    price: 24.9,
    category: Category.BREAKFAST,
    imageUrl: '/images/Breakfast/Corn Fritters (gf)(v).jpg',
    tags: ['gf', 'v'],
    ingredients: ['Corn fritters', 'Smashed avocado', 'Whipped feta', 'Poached egg'],
    extras: [
      { name: 'Bacon', price: 6 },
      { name: 'One poached egg', price: 3 },
      { name: 'Extra smoked salmon', price: 7 }
    ]
  },
  {
    id: 'b10',
    name: 'Mushroom Bruschetta (gfo)',
    description: 'All home- made, Garlic and thyme mushrooms, one poached egg, baby spinach, whipped feta, basil pesto, dukkah, toasted sourdough',
    price: 23.9,
    category: Category.BREAKFAST,
    imageUrl: '/images/Breakfast/Mushroom Bruschetta (gfo).jpg',
    tags: ['gfo'],
    ingredients: ['Garlic mushrooms', 'Thyme', 'Poached egg', 'Baby spinach', 'Whipped feta', 'Basil pesto', 'Dukkah', 'Sourdough'],
    extras: [
      { name: 'Extra egg', price: 3 },
      { name: 'Bacon', price: 6 },
      { name: 'Smoked salmon', price: 7 },
      { name: 'Halloumi', price: 7 }
    ]
  },

  // BIG BREAKFAST
  {
    id: 'bb1',
    name: 'Big Breakfast (gfo)',
    description: 'Two Poached eggs, bacon, roasted tomato, cheese Kransky sausage, relish (home-made), house baked beans, mushrooms, hash browns, toasted sourdough.',
    price: 29.9,
    category: Category.BIG_BREAKFAST,
    imageUrl: '/images/Big Breakfast/Big Breakfast (gfo).jpg',
    tags: ['gfo'],
    ingredients: ['Poached eggs', 'Bacon', 'Roasted tomato', 'Cheese Kransky sausage', 'Relish', 'House baked beans', 'Mushrooms', 'Hash browns', 'Toasted sourdough'],
    extras: [
      { name: 'Haloumi', price: 7 },
      { name: 'Extra smoked salmon', price: 7 },
      { name: 'Extra bacon', price: 6 }
    ]
  },
  {
    id: 'bb2',
    name: 'Big Vege (gfo)(v)',
    description: 'Two Poached eggs, roasted tomato, relish (home-made), house baked beans, mushrooms, hash browns, smashed avocado, whipped feta, toasted sourdough.',
    price: 29.9,
    category: Category.BIG_BREAKFAST,
    imageUrl: '/images/Big Breakfast/Big Vege (gfo)(v).jpg',
    tags: ['gfo', 'v'],
    ingredients: ['Poached eggs', 'Roasted tomato', 'Relish', 'House baked beans', 'Mushrooms', 'Hash browns', 'Smashed avocado', 'Whipped feta', 'Toasted sourdough'],
    extras: [
      { name: 'Haloumi', price: 7 }
    ]
  },
  {
    id: 'bb3',
    name: 'House Made Baked Beans (gfo)',
    description: 'Two fried eggs, cheese Kransky sausage, toasted sourdough, spinach and relish.',
    price: 26.9,
    category: Category.BIG_BREAKFAST,
    imageUrl: '/images/Big Breakfast/House Made Baked Beans (gfo).jpg',
    tags: ['gfo'],
    ingredients: ['Fried eggs', 'Cheese Kransky sausage', 'Toasted sourdough', 'Spinach', 'Relish', 'House baked beans'],
    extras: [
      { name: 'Extra bacon', price: 6 },
      { name: 'Hashbrown', price: 6 },
      { name: 'Smash avo', price: 6 }
    ]
  },

  // SWEET BREAKFAST
  {
    id: 'sb1',
    name: 'Berry Pancake',
    description: 'Berry compote, maple syrup, ice cream',
    price: 22.9,
    category: Category.SWEET_BREAKFAST,
    imageUrl: '/images/Sweet Breakfast/Berry Pancake.jpg',
    tags: ['v'],
    ingredients: ['Pancakes', 'Berry compote', 'Maple syrup', 'Ice cream']
  },
  {
    id: 'sb2',
    name: 'Grilled banana (v) Pancake',
    description: 'Grilled banana, crispy bacon, maple syrup, ice cream',
    price: 23.9,
    category: Category.SWEET_BREAKFAST,
    imageUrl: '/images/Sweet Breakfast/Grilled banana (v) Pancake.jpg',
    tags: ['v'],
    ingredients: ['Pancakes', 'Grilled banana', 'Crispy bacon', 'Maple syrup', 'Ice cream']
  },
  {
    id: 'sb3',
    name: 'Sunshine fruit bowl (v)(gfo)',
    description: 'Seasonal fresh fruits, homemade granola, COYO coconut yoghurt, honey, pepitas & shredded coconut',
    price: 19.9,
    category: Category.SWEET_BREAKFAST,
    imageUrl: '/images/Sweet Breakfast/Sunshine Fruit bowl (v) (gfo).jpg',
    tags: ['v', 'gfo'],
    ingredients: ['Fresh fruits', 'Homemade granola', 'COYO coconut yoghurt', 'Honey', 'Pepitas', 'Shredded coconut'],
    extras: [
      { name: 'Add açaí scoop', price: 5 }
    ]
  },
  {
    id: 'sb4',
    name: 'Banana bread french toast',
    description: 'Cinnamon vanilla banana bread, topped with creamy ice-cream, maple syrup and a berry compote',
    price: 22.9,
    category: Category.SWEET_BREAKFAST,
    imageUrl: '/images/Sweet Breakfast/Banana Bread French Toast.jpg',
    ingredients: ['Cinnamon vanilla banana bread', 'Ice cream', 'Maple syrup', 'Berry compote']
  },
  {
    id: 'sb5',
    name: 'Banana Bread (v)(gfo)',
    description: 'Artisan banana bread by noosa gourmet, topped with creamy ice cream, maple syrup and berry compote.',
    price: 6.9,
    category: Category.SWEET_BREAKFAST,
    imageUrl: '/images/Sweet Breakfast/Banana Bread (v)(gfo).jpg',
    tags: ['v', 'gfo'],
    ingredients: ['Artisan banana bread', 'Ice cream', 'Maple syrup', 'Berry compote']
  },
  {
    id: 'sb6',
    name: 'Biscoff Pancake',
    description: 'Fluffy pancake topped with Biscoff crumble, rich Biscoff sauce, warm Biscoff drizzle and vanilla ice cream.',
    price: 24.9,
    category: Category.SWEET_BREAKFAST,
    imageUrl: '/images/Sweet Breakfast/Biscoff Pancake.jpg',
    tags: ['v'],
    ingredients: ['Pancake', 'Biscoff crumble', 'Biscoff sauce', 'Biscoff drizzle', 'Vanilla ice cream']
  },

  // KIDS STUFF
  {
    id: 'k1',
    name: 'Bacon + Egg',
    description: 'poached egg and bacon w/ toasted sourdough (gfo)',
    price: 12.0,
    category: Category.KIDS_STUFF,
    imageUrl: '/images/Kids Stuff/Bacon + Egg.jpg',
    tags: ['gfo'],
    ingredients: ['Bacon', 'Egg', 'Toasted sourdough']
  },
  {
    id: 'k2',
    name: 'Avocado toast',
    description: 'Toast with smashed avocado and cherry tomato (gfo)',
    price: 12.0,
    category: Category.KIDS_STUFF,
    imageUrl: '/images/Kids Stuff/Avocado toast.jpg',
    tags: ['gfo'],
    ingredients: ['Toast', 'Smashed avocado', 'Cherry tomato']
  },
  {
    id: 'k3',
    name: 'Pancakes (v)',
    description: 'w/ maple syrup + ice cream',
    price: 15.0,
    category: Category.KIDS_STUFF,
    imageUrl: '/images/Kids Stuff/Pancakes (v).jpg',
    tags: ['v'],
    ingredients: ['Pancakes', 'Maple syrup', 'Ice cream']
  },
  {
    id: 'k4',
    name: 'Kids fruit & Yoghurt Bowl',
    description: 'Coconut yoghurt with seasonal fruit, house granola & a drizzle of honey',
    price: 12.0,
    category: Category.KIDS_STUFF,
    imageUrl: '/images/Kids Stuff/Kids fruit & Yoghurt Bowl.jpg',
    ingredients: ['Coconut yoghurt', 'Seasonal fruit', 'House granola', 'Honey']
  },
  {
    id: 'k5',
    name: 'Toast',
    description: 'with jam, vegemite, or peanut butter (gfo)',
    price: 9.0,
    category: Category.KIDS_STUFF,
    imageUrl: '/images/Kids Stuff/Toast .jpg',
    tags: ['gfo'],
    ingredients: ['Toast', 'Choice of jam, vegemite, or peanut butter']
  },

  // BURGERS
  {
    id: 'bg1',
    name: 'Signature Smash',
    description: '140g smashed beef patty, fresh lettuce, ripe tomato, onion, pickles and our house-made secret sauce',
    price: 19.9,
    category: Category.BURGERS,
    imageUrl: '/images/BackStreet Burgers/Signature Smash.jpg',
    ingredients: ['140g smashed beef patty', 'Fresh lettuce', 'Ripe tomato', 'Onion', 'Pickles', 'House-made secret sauce'],
    extras: [
      { name: 'Add extra patty', price: 4 },
      { name: 'Extra cheese', price: 2 },
      { name: 'Add chips', price: 4 }
    ]
  },
  {
    id: 'bg2',
    name: 'Hot Chick',
    description: 'Crispy deep-fried chicken breast, chipotle house-made sauce, iceberg lettuce, pickles and melted cheese',
    price: 19.9,
    category: Category.BURGERS,
    imageUrl: '/images/BackStreet Burgers/Hot Chick.jpg',
    ingredients: ['Crispy fried chicken breast', 'Chipotle house-made sauce', 'Iceberg lettuce', 'Pickles', 'Melted cheese'],
    extras: [
      { name: 'Add chips', price: 4 },
      { name: 'Add bacon', price: 3 }
    ]
  },
  {
    id: 'bg3',
    name: 'Double Trouble',
    description: 'Double smashed beef patties, double cheese, crispy bacon and our signature house sauce',
    price: 21.9,
    category: Category.BURGERS,
    imageUrl: '/images/BackStreet Burgers/Double Trouble.jpg',
    ingredients: ['Double smashed beef patties', 'Double cheese', 'Crispy bacon', 'Signature house sauce'],
    extras: [
      { name: 'Add chips', price: 4 }
    ]
  },
  {
    id: 'bg4',
    name: 'The Challenging Burger',
    description: 'Stacked high with double smashed beef patties, double bacon, melted cheese, lettuce, tomato, onion and pickles, finished with our house sauce, crispy onion rings and a mozzarella stick',
    price: 27.9,
    category: Category.BURGERS,
    imageUrl: '/images/BackStreet Burgers/The Challenging Burger.jpg',
    ingredients: ['Double smashed beef patties', 'Double bacon', 'Melted cheese', 'Lettuce', 'Tomato', 'Onion', 'Pickles', 'House sauce', 'Crispy onion rings', 'Mozzarella stick']
  },

  // LUNCH
  {
    id: 'l1',
    name: 'Fish Taco',
    description: 'Crispy battered flathead, red cabbage slaw, house-made roasted garlic lemon aioli and Brazilian-style vinaigrette, served in a toasted flour tortilla. 1 for $7 or 3 for $19',
    price: 7.0,
    category: Category.LUNCH,
    imageUrl: '/images/Lunch Menu/Fish Taco.jpg',
    ingredients: ['Crispy battered flathead', 'Red cabbage slaw', 'Garlic lemon aioli', 'Brazilian vinaigrette', 'Flour tortilla']
  },
  {
    id: 'l2',
    name: 'Big Mac Taco',
    description: 'All the Big Mac vibes, seasoned ground beef, iceberg lettuce, mexican cheese blend, onion, pickles and our signature Big Mac-style sauce. 1 for $7 or 3 for $19',
    price: 7.0,
    category: Category.LUNCH,
    imageUrl: '/images/Lunch Menu/Big Mac Taco.jpg',
    ingredients: ['Seasoned ground beef', 'Iceberg lettuce', 'Mexican cheese blend', 'Onion', 'Pickles', 'Big Mac-style sauce', 'Flour tortilla']
  },
  {
    id: 'l3',
    name: 'Chicken Taco',
    description: 'Grilled chicken, iceberg lettuce, Mexican cheese blend, crispy bacon and house-made chipotle sauce, served in a toasted flour tortilla. 1 for $7 or 3 for $19',
    price: 7.0,
    category: Category.LUNCH,
    imageUrl: '/images/Lunch Menu/Chicken Taco.jpg',
    ingredients: ['Grilled chicken', 'Iceberg lettuce', 'Mexican cheese blend', 'Crispy bacon', 'Chipotle sauce', 'Flour tortilla']
  },
  {
    id: 'l4',
    name: 'Fish & Chips',
    description: 'Crispy battered flathead served with crunchy chips and house-made roasted garlic lemon aioli',
    price: 19.9,
    category: Category.LUNCH,
    imageUrl: '/images/Lunch Menu/Fish & Chips.jpg',
    ingredients: ['Crispy battered flathead', 'Chips', 'Garlic lemon aioli']
  },
  {
    id: 'l5',
    name: 'Toastie',
    description: 'Grilled chicken, house-made pesto, roasted capsicum and signature melted cheese',
    price: 20.0,
    category: Category.LUNCH,
    imageUrl: '/images/Lunch Menu/Toastie.jpg',
    ingredients: ['Grilled chicken', 'House-made pesto', 'Roasted capsicum', 'Melted cheese']
  },
  {
    id: 'l6',
    name: 'Cobb Salad',
    description: 'Red cabbage slaw, Brazilian-style vinaigrette salsa, boiled egg, Mexican cheese, corn, fresh avocado, cucumber and crispy bacon',
    price: 19.0,
    category: Category.LUNCH,
    imageUrl: '/images/Lunch Menu/Cobb Salad.jpg',
    ingredients: ['Red cabbage slaw', 'Brazilian vinaigrette', 'Boiled egg', 'Mexican cheese', 'Corn', 'Fresh avocado', 'Cucumber', 'Crispy bacon'],
    extras: [
      { name: 'Add grilled chicken', price: 7 }
    ]
  },

  // SIDES
  {
    id: 'sd1',
    name: 'Bowl of chips with aioli',
    description: 'Crispy chips served with aioli',
    price: 9.0,
    category: Category.SIDES,
    imageUrl: '/images/Sides/Bowl of chips with aioli.jpg',
    ingredients: ['Chips', 'Aioli']
  },
  {
    id: 'sd2',
    name: 'Sweet potato chips',
    description: 'Crispy sweet potato chips',
    price: 11.0,
    category: Category.SIDES,
    imageUrl: '/images/Sides/Sweet potato chips.jpg'
  },
  {
    id: 'sd3',
    name: 'Mozzarella sticks',
    description: 'Golden fried mozzarella sticks',
    price: 12.0,
    category: Category.SIDES,
    imageUrl: '/images/Sides/Mozzarella sticks.jpg'
  },
  {
    id: 'sd4',
    name: 'Onion rings',
    description: 'Crispy golden onion rings',
    price: 10.0,
    category: Category.SIDES,
    imageUrl: '/images/Sides/Onion rings.jpg'
  },

  // EXTRA BITS
  {
    id: 'e1',
    name: 'Halloumi',
    description: 'Premium grilled halloumi cheese',
    price: 7.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Halloumi.jpg'
  },
  {
    id: 'e2',
    name: 'Smoked Salmon',
    description: 'Premium smoked salmon',
    price: 7.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Smoked Salmon.jpg'
  },
  {
    id: 'e3',
    name: 'Cheese Kransky',
    description: 'Grilled cheese kransky sausage',
    price: 7.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Cheese Kransky.jpg'
  },
  {
    id: 'e4',
    name: 'Corn Fritter',
    description: 'House-made corn fritter',
    price: 7.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Corn Fritter.jpg'
  },
  {
    id: 'e5',
    name: 'Bacon',
    description: 'Crispy bacon strips',
    price: 6.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Bacon.jpg'
  },
  {
    id: 'e6',
    name: 'Hash Browns',
    description: 'Crispy golden hash browns',
    price: 6.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Hash Browns.jpg'
  },
  {
    id: 'e7',
    name: 'Mushrooms',
    description: 'Sautéed mushrooms',
    price: 6.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Mushrooms.jpg'
  },
  {
    id: 'e8',
    name: 'Smashed Avocado',
    description: 'Fresh smashed avocado',
    price: 6.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Avo.jpg'
  },
  {
    id: 'e9',
    name: 'House Beans',
    description: 'House-made baked beans',
    price: 6.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/House Beans.jpg'
  },
  {
    id: 'e10',
    name: 'Gluten Free Toast',
    description: 'Gluten free bread toasted',
    price: 2.0,
    category: Category.EXTRA_BITS,
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop',
    tags: ['gf']
  },
  {
    id: 'e11',
    name: 'Extra Poached Egg',
    description: 'Perfectly poached egg',
    price: 3.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Extra Poached Egg.jpg'
  },
  {
    id: 'e12',
    name: 'Scrambled Egg',
    description: 'Fluffy scrambled eggs',
    price: 1.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Scrambled.jpg'
  },
  {
    id: 'e13',
    name: 'Chips w/ aioli',
    description: 'Crispy chips served with aioli',
    price: 9.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Chips w: Aioli.jpg',
    ingredients: ['Chips', 'Aioli']
  },
  {
    id: 'e14',
    name: 'Sweet Potato Fries w/ aioli',
    description: 'Crispy sweet potato fries served with aioli',
    price: 11.0,
    category: Category.EXTRA_BITS,
    imageUrl: '/images/Extra Bits/Sweet Potatoes Fries w: Aioli.jpg',
    ingredients: ['Sweet potato fries', 'Aioli']
  },

  // HOT STUFF
  {
    id: 'h1',
    name: 'Espresso',
    description: 'GUN COTTON COFFEE - locally roasted',
    price: 4.5,
    category: Category.DRINKS_HOT,
    imageUrl: '/images/Drinks/Espresso.jpg'
  },
  {
    id: 'h2',
    name: 'Macchiato / Piccolo',
    description: 'GUN COTTON COFFEE - locally roasted',
    price: 4.8,
    category: Category.DRINKS_HOT,
    imageUrl: '/images/Drinks/Macchiato or Piccolo.jpg'
  },
  {
    id: 'h3',
    name: 'Long Black / Flat White / Cappuccino / Mocha / Latte',
    description: 'GUN COTTON COFFEE - locally roasted',
    price: 5.0,
    category: Category.DRINKS_HOT,
    imageUrl: '/images/Drinks/Cappuccino.jpg'
  },
  {
    id: 'h4',
    name: 'Spiced Chai',
    description: 'Traditional spiced chai latte (dirty +$0.5)',
    price: 5.0,
    category: Category.DRINKS_HOT,
    imageUrl: '/images/Drinks/Spiced Chai.jpg',
    extras: [
      { name: 'Make it dirty', price: 0.5 }
    ]
  },
  {
    id: 'h5',
    name: 'Hot Chocolate',
    description: 'Rich and creamy hot chocolate',
    price: 4.8,
    category: Category.DRINKS_HOT,
    imageUrl: '/images/Drinks/Hot Chocolate.jpg'
  },
  {
    id: 'h6',
    name: 'Matcha S/L',
    description: 'Small $6 or Large $6.9',
    price: 6.0,
    category: Category.DRINKS_HOT,
    imageUrl: '/images/Drinks/Matcha.jpg'
  },
  {
    id: 'h7',
    name: 'Loose Leaf Tea - English Breakfast',
    description: 'English breakfast tea served with milk',
    price: 4.5,
    category: Category.DRINKS_HOT,
    imageUrl: '/images/Drinks/Loose Leaf Tea - English breakfast tea served with milk .jpg'
  },
  {
    id: 'h8',
    name: 'Loose Leaf Tea - Green Tea Mint + Rose',
    description: 'Refreshing green tea with mint and rose',
    price: 4.5,
    category: Category.DRINKS_HOT,
    imageUrl: '/images/Drinks/Loose Leaf Tea - Green Tea Mint + Rose.jpg'
  },
  {
    id: 'h9',
    name: 'Loose Leaf Tea - Peppermint',
    description: 'Soothing peppermint tea',
    price: 4.5,
    category: Category.DRINKS_HOT,
    imageUrl: '/images/Drinks/Loose Leaf Tea - Peppermint .jpg'
  },

  // SWIRLS
  {
    id: 's1',
    name: 'Affogato',
    description: 'Espresso poured over vanilla ice cream',
    price: 6.5,
    category: Category.DRINKS_SWIRLS,
    imageUrl: '/images/Drinks/Affogato.jpg',
    ingredients: ['Espresso', 'Vanilla ice cream']
  },
  {
    id: 's2',
    name: 'Iced Coffee',
    description: 'Served over ice, ice-cream and topped with whipped cream',
    price: 8.9,
    category: Category.DRINKS_SWIRLS,
    imageUrl: '/images/Drinks/Iced Coffee.jpg',
    ingredients: ['Coffee', 'Ice', 'Ice cream', 'Whipped cream']
  },
  {
    id: 's3',
    name: 'Iced Chocolate',
    description: 'Served over ice, ice-cream and topped with whipped cream',
    price: 8.9,
    category: Category.DRINKS_SWIRLS,
    imageUrl: '/images/Drinks/Iced Chocolate.jpg',
    ingredients: ['Chocolate', 'Ice', 'Ice cream', 'Whipped cream']
  },
  {
    id: 's4',
    name: 'Iced Mocha',
    description: 'Served over ice, ice-cream and topped with whipped cream',
    price: 8.9,
    category: Category.DRINKS_SWIRLS,
    imageUrl: '/images/Drinks/Iced Mocha.jpg',
    ingredients: ['Mocha', 'Ice', 'Ice cream', 'Whipped cream']
  },
  {
    id: 's5',
    name: 'Coffee Frappe',
    description: 'Blended espresso, ice, vanilla syrup, ice-cream & milk',
    price: 10.0,
    category: Category.DRINKS_SWIRLS,
    imageUrl: '/images/Drinks/Coffee Frappe.jpg',
    ingredients: ['Espresso', 'Ice', 'Vanilla syrup', 'Ice cream', 'Milk']
  },

  // COLD STUFF
  {
    id: 'c1',
    name: 'Smoothie - Mango',
    description: 'Coconut milk, honey and Greek natural yoghurt',
    price: 11.9,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Smoothies - Mango.jpg',
    ingredients: ['Mango', 'Coconut milk', 'Honey', 'Greek yoghurt'],
    extras: [
      { name: 'Chia', price: 2 },
      { name: 'Vanilla protein scoop Genetix 32.2g', price: 4 },
      { name: 'Peanut butter', price: 1 },
      { name: 'Ice-cream', price: 2 }
    ]
  },
  {
    id: 'c2',
    name: 'Smoothie - Banana',
    description: 'Coconut milk, honey and Greek natural yoghurt',
    price: 11.9,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Smoothies - banana.jpg',
    ingredients: ['Banana', 'Coconut milk', 'Honey', 'Greek yoghurt'],
    extras: [
      { name: 'Chia', price: 2 },
      { name: 'Vanilla protein scoop Genetix 32.2g', price: 4 },
      { name: 'Peanut butter', price: 1 },
      { name: 'Ice-cream', price: 2 }
    ]
  },
  {
    id: 'c3',
    name: 'Smoothie - Mixed Berry',
    description: 'Coconut milk, honey and Greek natural yoghurt',
    price: 11.9,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Smoothies - mix berry.jpg',
    ingredients: ['Mixed berries', 'Coconut milk', 'Honey', 'Greek yoghurt'],
    extras: [
      { name: 'Chia', price: 2 },
      { name: 'Vanilla protein scoop Genetix 32.2g', price: 4 },
      { name: 'Peanut butter', price: 1 },
      { name: 'Ice-cream', price: 2 }
    ]
  },
  {
    id: 'c4',
    name: 'Açaí Smoothie',
    description: 'Brazilian açaí, banana, honey and apple juice',
    price: 13.9,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Açaí Smoothie.jpg',
    ingredients: ['Brazilian açaí', 'Banana', 'Honey', 'Apple juice']
  },
  {
    id: 'c5',
    name: 'Milkshake - Caramel',
    description: 'Classic caramel milkshake',
    price: 8.9,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Milkshakes - Caramelo.jpg'
  },
  {
    id: 'c6',
    name: 'Milkshake - Vanilla',
    description: 'Classic vanilla milkshake',
    price: 8.9,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Milkshakes - vanilla.jpg'
  },
  {
    id: 'c7',
    name: 'Milkshake - Chocolate',
    description: 'Classic chocolate milkshake',
    price: 8.9,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Milkshake - Chocolate.jpg'
  },
  {
    id: 'c8',
    name: 'Milkshake - Strawberry',
    description: 'Classic strawberry milkshake',
    price: 8.9,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Milkshake - Strawberry.jpg'
  },
  {
    id: 'c9',
    name: 'Ultimate Oreo Shake',
    description: 'Premium Oreo milkshake',
    price: 13.8,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Ultimate Oreo Shake.jpg'
  },
  {
    id: 'c10',
    name: 'Ultimate Pink Cloud',
    description: 'Premium pink cloud milkshake',
    price: 13.8,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Ultimate Pink Cloud.jpg'
  },
  {
    id: 'c11',
    name: 'Iced Long Black',
    description: 'Double shot espresso on ice, with water',
    price: 5.0,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Iced Long Black.jpg',
    ingredients: ['Double shot espresso', 'Ice', 'Water']
  },
  {
    id: 'c12',
    name: 'Iced Latte',
    description: 'Double shot espresso on ice, with milk',
    price: 6.0,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Iced latte : Iced chai.jpg',
    ingredients: ['Double shot espresso', 'Ice', 'Milk']
  },
  {
    id: 'c13',
    name: 'Iced Chai',
    description: 'Double shot chai on ice, with milk',
    price: 6.0,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Iced latte : Iced chai.jpg',
    ingredients: ['Chai', 'Ice', 'Milk']
  },
  {
    id: 'c14',
    name: 'Allies Cold Pressed Juice - Orange',
    description: 'Fresh cold pressed orange juice',
    price: 8.0,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Allies cold pressed juices - Orange.jpg'
  },
  {
    id: 'c15',
    name: 'Allies Cold Pressed Juice - Ginger Apple',
    description: 'Fresh cold pressed ginger apple juice',
    price: 8.0,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Allies cold pressed juices - Ginger apple.jpg'
  },
  {
    id: 'c16',
    name: 'Allies Cold Pressed Juice - Green Juice',
    description: 'Fresh cold pressed green juice',
    price: 8.0,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Allies cold pressed juices - green juice.jpg'
  },
  {
    id: 'c17',
    name: 'Allies Cold Pressed Juice - Love Beets',
    description: 'Fresh cold pressed beetroot juice',
    price: 8.0,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Allies cold pressed juices - lovebeets.jpg'
  },
  {
    id: 'c18',
    name: 'Allies Cold Pressed Juice - Sublime Pine',
    description: 'Fresh cold pressed pineapple juice',
    price: 8.0,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Allies cold pressed juices - sublime pine.jpg'
  },
  {
    id: 'c19',
    name: 'House Iced Tea',
    description: 'Green Tea Mint & Rose Peppermint blend, house-made passionfruit syrup, fresh mixed berries',
    price: 9.0,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/House Iced Tea.jpg',
    ingredients: ['Green tea', 'Mint', 'Rose', 'Peppermint', 'Passionfruit syrup', 'Mixed berries']
  },
  {
    id: 'c20',
    name: 'Iced Matcha',
    description: 'Choose your preferred milk and check with our staff for today\'s syrup options.',
    price: 7.2,
    category: Category.DRINKS_COLD,
    imageUrl: '/images/Drinks/Iced Matcha.jpg',
    ingredients: ['Matcha', 'Milk', 'Ice', 'Syrup']
  },

  // BEER & COCKTAILS
  {
    id: 'bc1',
    name: 'Corona',
    description: 'Classic Mexican beer',
    price: 9.0,
    category: Category.BEER_COCKTAILS,
    imageUrl: '/images/Beer & Cocktails/corona.jpg'
  },
  {
    id: 'bc2',
    name: 'Great Northern Super Crisp',
    description: 'Australian lager',
    price: 8.0,
    category: Category.BEER_COCKTAILS,
    imageUrl: '/images/Beer & Cocktails/Great Northern Super Crisp.jpg'
  },
  {
    id: 'bc3',
    name: 'Matsos Ginger Beer',
    description: 'Refreshing ginger beer',
    price: 10.0,
    category: Category.BEER_COCKTAILS,
    imageUrl: '/images/Beer & Cocktails/Matsos Ginger Beer.jpg'
  },
  {
    id: 'bc4',
    name: 'Mimosa',
    description: 'Classic champagne and orange juice cocktail',
    price: 9.0,
    category: Category.BEER_COCKTAILS,
    imageUrl: '/images/Beer & Cocktails/Mimosa.jpg'
  },
  {
    id: 'bc5',
    name: 'Espresso Martini',
    description: 'A classic caffeine kick with premium vodka and fresh espresso',
    price: 15.0,
    category: Category.BEER_COCKTAILS,
    imageUrl: '/images/Beer & Cocktails/Espresso Martini.jpg'
  },
  {
    id: 'bc6',
    name: 'Aperol Spritz',
    description: 'Italian aperitif cocktail',
    price: 12.0,
    category: Category.BEER_COCKTAILS,
    imageUrl: '/images/Beer & Cocktails/Aperol Spritz.jpg'
  },
  {
    id: 'bc7',
    name: 'Frozen Piña Colada',
    description: 'Tropical blend of pineapple, coconut and rum',
    price: 18.0,
    category: Category.BEER_COCKTAILS,
    imageUrl: '/images/Beer & Cocktails/Frozen Pina Colada.jpg'
  },
  {
    id: 'bc8',
    name: 'House Spirits',
    description: 'Selection of house spirits',
    price: 10.0,
    category: Category.BEER_COCKTAILS,
    imageUrl: '/images/Beer & Cocktails/House Spirits.jpg'
  }
];
