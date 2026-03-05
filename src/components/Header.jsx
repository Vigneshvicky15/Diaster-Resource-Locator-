import React, { useState, useEffect } from 'react';

const OfflineBanner = () => {
    const [isOffline, setIsOffline] = useState(!navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOffline(false);
        const handleOffline = () => setIsOffline(true);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    if (!isOffline) return null;

    return (
        <div className="bg-orange-500 text-white text-center py-2 px-4 shadow-md text-sm font-semibold animate-slide-up sticky top-0 z-50">
            ⚠️ You are currently offline. Viewing cached resources.
        </div>
    );
};

export const Header = () => {
    return (
        <>
            <OfflineBanner />
            <header className="bg-white border-b border-gray-200 sticky top-0 md:top-auto z-40 transition-all duration-300 shadow-sm pt-safe pb-3 px-4 md:px-6">
                <div className="max-w-7xl mx-auto flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2 cursor-pointer group">
                        <div className="bg-emergency-red text-white p-2 rounded-xl shadow-lg shadow-red-500/30 group-hover:scale-105 transition-transform duration-300">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Locator</h1>
                            <p className="text-xs text-emergency-red font-medium tracking-wide uppercase">Disaster Relief</p>
                        </div>
                    </div>
                    <button className="md:hidden p-2 bg-gray-100 text-gray-600 rounded-full active:scale-95 transition-transform" aria-label="Menu">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </header>
        </>
    );
};
