import React from 'react';
import { ResourceCard } from './ResourceCard';

export const ResourceList = ({ resources, onResourceClick }) => {
    if (resources.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-center animate-fade-in mt-12">
                <div className="text-6xl mb-4 bg-gray-100 h-24 w-24 rounded-full flex items-center justify-center">
                    🔍
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No resources found</h3>
                <p className="text-gray-500 text-sm max-w-sm">
                    We couldn't find any resources matching your filters. Try selecting a different category or add a new resource.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
            {resources.map((resource, index) => (
                <div
                    key={resource.id}
                    className="opacity-0 w-full animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
                >
                    <ResourceCard resource={resource} onClick={onResourceClick} />
                </div>
            ))}
        </div>
    );
};
