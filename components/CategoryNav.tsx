
import React from 'react';
import { Category } from '../types';

interface CategoryNavProps {
  categories: Category[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryNav: React.FC<CategoryNavProps> = ({ categories, activeCategory, onSelectCategory }) => {
  return (
    <div className="sticky top-0 z-30 bg-[#fcfbf7]/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
          <button
            onClick={() => onSelectCategory('All')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeCategory === 'All'
                ? 'bg-brand-yellow text-white shadow-md'
                : 'bg-white text-gray-500 hover:bg-gray-100'
            }`}
          >
            All Menu
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 truncate ${
                activeCategory === category
                  ? 'bg-brand-yellow text-white shadow-md'
                  : 'bg-white text-gray-500 hover:bg-gray-100'
              }`}
              title={category}
            >
              {category}
            </button>
          ))}
          <button
            onClick={() => onSelectCategory('Drinks')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeCategory === 'Drinks'
                ? 'bg-brand-yellow text-white shadow-md'
                : 'bg-white text-gray-500 hover:bg-gray-100'
            }`}
          >
            Drinks
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryNav;
