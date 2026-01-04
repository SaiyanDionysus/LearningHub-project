export interface NavigationItem {
  id: string;
  title: string;
  icon: string;
  path: string;
  description?: string;
  gradient: string;
}

export const navigationItems: NavigationItem[] = [
  {
    id: 'home',
    title: 'Главная',
    icon: '🏠',
    path: '/',
    description: 'Обзор всех материалов',
    gradient: 'from-gray-500 to-gray-700'
  },  
  {
    id: 'car-meeting',
    title: '🚗 Встреча машины',
    icon: '🚗',
    path: '/section/1', // Должен соответствовать ID из бэкенда
    description: 'Процесс встречи, оформления и работы с тарой',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'documentation',
    title: '📋 Оформление документов',
    icon: '📋',
    path: '/section/2',
    description: 'Процессы документооборота',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    id: 'orders',
    title: '📦 Работа с заказами',
    icon: '📦',
    path: '/section/3',
    description: 'Обработка заказов и перевод в TO',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    id: 'quality-control',
    title: '🔍 Контроль качества',
    icon: '🔍',
    path: '/section/4',
    description: 'Проверка качества продукции',
    gradient: 'from-purple-500 to-indigo-500'
  },
  {
    id: 'client-service',
    title: '💼 Обслуживание клиентов',
    icon: '💼',
    path: '/section/5',
    description: 'Работа с клиентами',
    gradient: 'from-orange-500 to-red-500'
  }
];
