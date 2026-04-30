
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white px-6 pt-12 pb-8 text-center relative overflow-hidden">
      {/* Abstract background element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/10 rounded-bl-full -z-10" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-yellow/5 rounded-tr-full -z-10" />

      <div className="mb-4">
        <img 
          src="/images/logo.png" 
          alt="BackStreet Cafe Logo" 
          className="h-32 w-auto object-contain mx-auto"
        />
      </div>
      
      <h1 className="text-4xl font-brand text-gray-900 mb-2">BackStreet Cafe Menu</h1>
      <p className="text-gray-500 max-w-md mx-auto text-sm">
        Fresh • Local • Mostly House-Made
      </p>
      <div className="mt-6 flex justify-center gap-6 text-gray-400">
        <a href="#" className="hover:text-brand-yellow transition-colors"><i className="fab fa-facebook-f"></i></a>
        <a href="#" className="hover:text-brand-yellow transition-colors"><i className="fab fa-instagram"></i></a>
        <a href="#" className="hover:text-brand-yellow transition-colors"><i className="fas fa-map-marker-alt"></i></a>
      </div>
    </header>
  );
};

export default Header;
