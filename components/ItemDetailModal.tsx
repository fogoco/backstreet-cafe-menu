import React, { useEffect } from 'react';
import { MenuItem } from '../types';

interface ItemDetailModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
}

const ItemDetailModal: React.FC<ItemDetailModalProps> = ({ item, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="relative bg-white rounded-3xl max-w-2xl w-full my-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/90 text-gray-800 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center hover:bg-brand-yellow hover:text-white transition-all shadow-lg"
          aria-label="Close"
        >
          <span className="text-2xl leading-none">×</span>
        </button>

        <div 
          className="relative h-64 rounded-t-3xl overflow-hidden"
        >
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h2 className="text-white text-3xl font-bold mb-1">{item.name}</h2>
            <p className="text-brand-yellow text-2xl font-bold">${item.price.toFixed(2)}</p>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{item.description}</p>
          </div>

          {item.ingredients && item.ingredients.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {item.ingredients.map((ingredient, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          )}

          {item.tags && item.tags.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Dietary Info</h3>
              <div className="flex flex-wrap gap-2">
                {item.tags.map(tag => (
                  <span 
                    key={tag}
                    className="px-3 py-1 bg-green-100 text-green-700 text-xs uppercase font-bold rounded-full"
                  >
                    {tag === 'gf' && '🌾 Gluten Free'}
                    {tag === 'gfo' && '🌾 Gluten Free Option'}
                    {tag === 'v' && '🌱 Vegetarian'}
                    {tag === 'vg' && '🌱 Vegan'}
                    {tag === 'df' && '🥛 Dairy Free'}
                  </span>
                ))}
              </div>
            </div>
          )}

          {item.allergens && item.allergens.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-2">⚠️ Allergens</h3>
              <p className="text-red-600 text-sm">{item.allergens.join(', ')}</p>
            </div>
          )}

          {item.extras && item.extras.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Add Extras</h3>
              <div className="space-y-2">
                {item.extras.map((extra, index) => (
                  <div 
                    key={index}
                    className="flex justify-between items-center p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <span className="text-gray-700 font-medium">{extra.name}</span>
                    <span className="text-brand-yellow font-bold">+${extra.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetailModal;
