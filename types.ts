
export enum Category {
  BREAKFAST = 'Breakfast',
  BIG_BREAKFAST = 'Big Breakfast',
  SWEET_BREAKFAST = 'Sweet Breakfast',
  KIDS_STUFF = 'Kids Stuff',
  BURGERS = 'BackStreet Burgers',
  LUNCH = 'Lunch Menu',
  SIDES = 'Sides',
  EXTRA_BITS = 'Extra Bits',
  DRINKS_HOT = 'Hot Stuff',
  DRINKS_COLD = 'Cold Stuff',
  DRINKS_SWIRLS = 'Swirls',
  BEER_COCKTAILS = 'Beer & Cocktails'
}

export interface ExtraOption {
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
  tags?: string[];
  ingredients?: string[];
  allergens?: string[];
  extras?: ExtraOption[];
}
