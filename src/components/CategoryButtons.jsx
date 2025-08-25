const CategoryButtons = ({ onCategorySelect, activeCategory, loading }) => {
  const categories = [
    { id: 'mountain', name: 'Mountain', icon: '🏔️' },
    { id: 'beaches', name: 'Beaches', icon: '🏖️' },
    { id: 'birds', name: 'Birds', icon: '🐦' },
    { id: 'food', name: 'Food', icon: '🍔' },
    { id: 'cars', name: 'Cars', icon: '🚗' },
    { id: 'nature', name: 'Nature', icon: '🌲' }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategorySelect(category.name)}
            disabled={loading}
            className={`
              flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 
              ${activeCategory === category.name 
                ? 'bg-blue-500 text-white border-blue-500 shadow-lg' 
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:bg-blue-50'
              }
              ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}
            `}
          >
            <span className="text-2xl mb-2">{category.icon}</span>
            <span className="text-sm font-medium">{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryButtons;