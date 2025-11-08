import React from 'react';

interface POICategoriesProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

const POICategories: React.FC<POICategoriesProps> = ({ activeCategory, setActiveCategory }) => {
  const categories = [
    { id: 'all', name: 'All', icon: '🌍' },
    { id: 'school', name: 'Schools', icon: '🏫' },
    { id: 'restaurant', name: 'Restaurants', icon: '🍽️' },
    { id: 'transit', name: 'Transit', icon: '🚇' },
    { id: 'shopping', name: 'Shopping', icon: '🛍️' },
    { id: 'park', name: 'Parks', icon: '🌳' },
    { id: 'healthcare', name: 'Healthcare', icon: '🏥' },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => setActiveCategory(category.id)}
          className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
            activeCategory === category.id
              ? 'bg-amber-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          aria-pressed={activeCategory === category.id}
        >
          <span className="mr-2">{category.icon}</span>
          {category.name}
        </button>
      ))}
    </div>
  );
};

export default POICategories;