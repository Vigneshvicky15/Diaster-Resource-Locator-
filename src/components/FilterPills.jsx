import React from 'react';

const categories = ['All', 'Shelter', 'Food', 'Medical', 'Emergency Contact'];

export const FilterPills = ({ activeFilter, setActiveFilter }) => {
    return (
        <div className="w-full overflow-x-auto pb-4 pt-2 hide-scrollbar">
            <div className="flex px-4 md:px-0 gap-3 md:justify-center">
                {categories.map((category) => {
                    const isActive = activeFilter === category;
                    return (
                        <button
                            key={category}
                            onClick={() => setActiveFilter(category)}
                            className={`
                whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold 
                transition-all duration-300 ease-out active:scale-95
                ${isActive
                                    ? 'bg-emergency-red text-white shadow-md shadow-red-500/20'
                                    : 'bg-white text-gray-600 border border-gray-200 hover:border-emergency-red hover:text-emergency-red'}
              `}
                            aria-pressed={isActive}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
