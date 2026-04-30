
import React from 'react';
import { MenuItem } from '../types';

interface MenuItemCardProps {
  item: MenuItem;
  onImageClick: () => void;
  onCardClick: () => void;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onImageClick, onCardClick }) => {
  return (
    <div 
      className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col sm:flex-row h-full transition-all hover:shadow-lg duration-300 border border-gray-100 cursor-pointer group"
      onClick={onCardClick}
    >
      <div 
        className="sm:w-1/3 h-48 sm:h-auto overflow-hidden relative cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onImageClick();
        }}
      >
        <img 
          src={item.imageUrl} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-5 sm:w-2/3 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-brand-yellow transition-colors">
              {item.name}
            </h3>
            <span className="text-lg font-bold text-brand-yellow shrink-0 ml-4">
              ${item.price.toFixed(2)}
            </span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            {item.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between mt-auto">
          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {item.tags.map(tag => (
                <span 
                  key={tag} 
                  className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] uppercase tracking-wider font-bold rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <button className="text-brand-yellow hover:text-yellow-600 transition-colors ml-auto">
            <i className="fas fa-info-circle text-lg"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;
