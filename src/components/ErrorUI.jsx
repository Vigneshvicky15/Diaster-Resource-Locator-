import React from 'react';

export const ErrorState = ({ title, message, onRetry, icon }) => {
    return (
        <div className="flex flex-col items-center justify-center p-8 text-center animate-fade-in bg-white rounded-3xl shadow-sm border border-gray-100 max-w-md w-full mx-auto my-8">
            <div className="text-5xl mb-4 bg-red-50 h-24 w-24 rounded-full flex items-center justify-center">
                {icon || '⚠️'}
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-500 text-sm mb-6">{message}</p>

            {onRetry && (
                <button
                    onClick={onRetry}
                    className="bg-emergency-red hover:bg-emergency-dark text-white font-semibold py-3 px-8 rounded-xl transition-colors duration-200 active:scale-95"
                >
                    Try Again
                </button>
            )}
        </div>
    );
};

export const LoadingSkeleton = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 h-48 animate-pulse flex flex-col justify-between">
                    <div className="flex gap-4 items-center">
                        <div className="h-12 w-12 rounded-full bg-gray-200"></div>
                        <div className="space-y-2 flex-1">
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="h-3 bg-gray-200 rounded w-full"></div>
                        <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                    </div>
                </div>
            ))}
        </div>
    );
};
