import React from 'react';
import { useLocation } from 'react-router-dom';
import { navigationItems } from '../../data/navigation';

const Header: React.FC = () => {
  const location = useLocation();
  
  // Находим текущий активный раздел
  const currentSection = navigationItems.find(item => {
    if (item.path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(item.path);
  });

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {currentSection?.title || 'Learning Hub'}
            </h1>
            {currentSection?.description && (
              <p className="text-gray-600 mt-1">{currentSection.description}</p>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              Beta
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;