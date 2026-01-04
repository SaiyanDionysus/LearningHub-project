import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navigationItems } from '../../data/navigation';
import type {NavigationItem} from '../../data/navigation';
import { BookOpen, ChevronRight } from 'lucide-react';
import { clsx } from '../../utils/clsx';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const isActive = (item: NavigationItem) => {
    if (item.path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(item.path);
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Learning Hub
            </h1>
            <p className="text-sm text-gray-500">База знаний</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navigationItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={clsx(
              'group flex items-center space-x-4 p-4 rounded-2xl transition-all duration-200 border',
              isActive(item)
                ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 shadow-sm'
                : 'border-transparent hover:bg-gray-50 hover:border-gray-200'
            )}
          >
            <div
              className={clsx(
                'flex h-12 w-12 items-center justify-center rounded-xl text-lg transition-all duration-200',
                isActive(item)
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : `bg-gradient-to-r ${item.gradient} text-white opacity-80 group-hover:opacity-100 group-hover:shadow-lg`
              )}
            >
              {item.icon}
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className={clsx(
                'font-semibold truncate transition-colors duration-200',
                isActive(item) ? 'text-blue-700' : 'text-gray-700 group-hover:text-gray-900'
              )}>
                {item.title}
              </h3>
              {item.description && (
                <p className="text-sm text-gray-500 truncate mt-1">
                  {item.description}
                </p>
              )}
            </div>

            <ChevronRight
              className={clsx(
                'h-5 w-5 transition-all duration-200 flex-shrink-0',
                isActive(item)
                  ? 'text-blue-500 translate-x-0'
                  : 'text-gray-400 -translate-x-1 group-hover:translate-x-0 group-hover:text-gray-600'
              )}
            />
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-center text-sm text-gray-500">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent font-semibold">
            Learning Hub v1.0
          </div>
          <p className="mt-1">Для внутреннего использования</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;