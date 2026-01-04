import React from 'react';
import { Link } from 'react-router-dom';
import { navigationItems } from '../data/navigation';
import { ArrowRight, BookOpen, Users, TrendingUp } from 'lucide-react';

const HomePage: React.FC = () => {
  const featuredSections = navigationItems.filter(item => item.id !== 'home');

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Добро пожаловать в <span className="text-lime-300">Learning Hub</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Вся необходимая информация и инструкции для эффективной работы в одном месте
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <BookOpen className="h-8 w-8 text-yellow-300 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">База знаний</h3>
                <p className="text-blue-100 text-sm">Полные инструкции и руководства</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <Users className="h-8 w-8 text-yellow-300 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Для команды</h3>
                <p className="text-blue-100 text-sm">Актуальная информация для всех сотрудников</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <TrendingUp className="h-8 w-8 text-yellow-300 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Постоянное развитие</h3>
                <p className="text-blue-100 text-sm">Регулярное обновление материалов</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Sections */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Популярные разделы
          </h2>
          <p className="text-gray-600 text-lg">
            Выберите интересующий вас раздел для изучения
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSections.map((section) => (
            <Link
              key={section.id}
              to={section.path}
              className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              <div className={`flex h-16 w-16 items-center justify-center rounded-2xl text-2xl bg-gradient-to-r ${section.gradient} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {section.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {section.title}
              </h3>
              
              <p className="text-gray-600 mb-4 line-clamp-2">
                {section.description}
              </p>
              
              <div className="flex items-center text-blue-600 font-semibold">
                <span>Изучить</span>
                <ArrowRight className="h-4 w-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </Link>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 text-center">
          <div className="inline-grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-gray-900">{featuredSections.length}</div>
              <div className="text-gray-600">Разделов</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">50+</div>
              <div className="text-gray-600">Инструкций</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">100%</div>
              <div className="text-gray-600">Актуальность</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">24/7</div>
              <div className="text-gray-600">Доступ</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;