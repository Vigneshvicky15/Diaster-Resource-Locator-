import React from 'react';

const getIconForType = (type) => {
    switch (type) {
        case 'Shelter': return '🏠';
        case 'Food': return '🍲';
        case 'Medical': return '🏥';
        case 'Emergency Contact': return '📞';
        default: return '📍';
    }
};

export const ResourceCard = ({ resource, onClick }) => {
    return (
        <div
            onClick={() => onClick(resource)}
            role="button"
            tabIndex={0}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer
                 hover:shadow-lg hover:-translate-y-1 hover:border-red-100
                 active:scale-95 transition-all duration-300 group animate-fade-in"
        >
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                    <div className="text-2xl h-12 w-12 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-red-100 transition-colors">
                        {getIconForType(resource.type)}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 group-hover:text-emergency-red transition-colors">{resource.name}</h3>
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{resource.type}</span>
                    </div>
                </div>
                <div className="bg-gray-100 px-2 py-1 rounded text-xs font-bold text-gray-600">
                    {resource.distance != null ? `${resource.distance.toFixed(1)} km` : 'N/A'}
                </div>
            </div>

            <div className="space-y-2 mt-4">
                <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="truncate">{resource.address}</span>
                </div>

                <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {resource.contact || 'No contact available'}
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-xs">
                <span className={`font-semibold ${resource.availability === 'High' ? 'text-green-600' : resource.availability === 'Medium' ? 'text-orange-500' : 'text-red-600'}`}>
                    Status: {resource.availability || 'Unknown'}
                </span>
                <span className="text-gray-400">
                    Updated: {new Date(resource.lastUpdated).toLocaleDateString()}
                </span>
            </div>
        </div>
    );
};
