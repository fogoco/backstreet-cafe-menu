import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import CategoryNav from './components/CategoryNav';
import MenuItemCard from './components/MenuItemCard';
import ItemDetailModal from './components/ItemDetailModal';
import { MENU_ITEMS } from './constants';
import { Category, MenuItem } from './types';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Group categories - Drinks includes Hot Stuff, Swirls, Cold Stuff
  const drinkCategories = [Category.DRINKS_HOT, Category.DRINKS_COLD, Category.DRINKS_SWIRLS];
  
  const mainCategories = useMemo(() => {
    const allCategories = Object.values(Category);
    return allCategories.filter(cat => !drinkCategories.includes(cat));
  }, []);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      let matchesCategory = false;
      
      if (activeCategory === 'All') {
        matchesCategory = true;
      } else if (activeCategory === 'Drinks') {
        matchesCategory = drinkCategories.includes(item.category);
      } else {
        matchesCategory = item.category === activeCategory;
      }
      
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  // Group filtered items by category if "All" is selected
  // Added explicit type Record<string, MenuItem[]> to useMemo to fix "unknown" type error during mapping
  const groupedItems = useMemo<Record<string, MenuItem[]>>(() => {
    if (activeCategory !== 'All') return { [activeCategory]: filteredItems };
    
    const groups: Record<string, MenuItem[]> = {};
    filteredItems.forEach(item => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });
    return groups;
  }, [activeCategory, filteredItems]);

  return (
    <div className="min-h-screen pb-20">
      <Header />

      <div className="max-w-7xl mx-auto px-4 mt-6">
        {/* Search Bar */}
        <div className="relative mb-8 max-w-lg mx-auto">
          <input
            type="text"
            placeholder="Search our delicious menu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 py-3 pl-12 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-yellow focus:border-transparent transition-all shadow-sm"
          />
          <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
        </div>
      </div>

      <CategoryNav 
        categories={mainCategories} 
        activeCategory={activeCategory} 
        onSelectCategory={setActiveCategory}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {Object.keys(groupedItems).length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4 text-gray-200">
              <i className="fas fa-utensils"></i>
            </div>
            <p className="text-gray-400">No items found. Try a different search.</p>
          </div>
        ) : (
          Object.entries(groupedItems).map(([category, items]) => (
            <section key={category} className="mb-12 last:mb-0">
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl font-brand text-gray-900">{category}</h2>
                <div className="h-px bg-gray-200 flex-grow"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {items.map(item => (
                  <MenuItemCard 
                    key={item.id} 
                    item={item}
                    onImageClick={() => {
                      setSelectedItem(item);
                      setIsDetailModalOpen(true);
                    }}
                    onCardClick={() => {
                      setSelectedItem(item);
                      setIsDetailModalOpen(true);
                    }}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </main>

      {/* Modal */}
      <ItemDetailModal
        item={selectedItem}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
      />

      {/* Floating Info Footer */}
      <footer className="fixed bottom-16 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-40">
        <div className="bg-black/90 backdrop-blur-lg text-white p-4 rounded-3xl shadow-2xl border border-white/10 flex justify-around items-center">
          <div className="text-center">
            <p className="text-[10px] text-brand-yellow uppercase font-bold">Rating</p>
            <div className="flex items-center gap-1 justify-center">
              <span className="font-bold">4.8</span>
              <div className="flex gap-0.5 ml-1">
                <i className="fas fa-star text-brand-yellow text-[10px]"></i>
                <i className="fas fa-star text-brand-yellow text-[10px]"></i>
                <i className="fas fa-star text-brand-yellow text-[10px]"></i>
                <i className="fas fa-star text-brand-yellow text-[10px]"></i>
                <div className="relative">
                  <i className="far fa-star text-brand-yellow text-[10px]"></i>
                  <i className="fas fa-star text-brand-yellow text-[10px] absolute top-0 left-0" style={{ clipPath: 'inset(0 50% 0 0)' }}></i>
                </div>
              </div>
            </div>
          </div>
          <div className="h-8 w-px bg-white/20"></div>
          <div className="text-center">
            <p className="text-[10px] text-brand-yellow uppercase font-bold">Reviews</p>
            <p className="font-bold">900+</p>
          </div>
          <div className="h-8 w-px bg-white/20"></div>
          <div className="bg-brand-yellow text-white px-4 py-2 rounded-xl font-bold text-xs text-center">
            Order at the counter
          </div>
        </div>
      </footer>

      {/* Address */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white py-3">
        <p className="text-center text-sm text-gray-800">
          3/121 Mooloolaba Esplanade, Mooloolaba, QLD
        </p>
      </div>
    </div>
  );
};

export default App;