import { useState, useEffect } from 'react';

export const useGeolocation = () => {
    const isSupported = typeof navigator !== 'undefined' && 'geolocation' in navigator;
    const [location, setLocation] = useState(null);
    const [error, setError] = useState(!isSupported ? 'Geolocation is not supported by your browser' : null);
    const [isLoading, setIsLoading] = useState(isSupported);

    useEffect(() => {
        if (!isSupported) {
            return;
        }

        const success = (position) => {
            setLocation({
                lat: position.coords.latitude,
                lng: position.coords.longitude
            });
            setIsLoading(false);
            setError(null);
        };

        const fail = (err) => {
            setError(`Location permission denied or unavailable. (${err.message})`);
            setIsLoading(false);
        };

        const options = {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        };

        navigator.geolocation.getCurrentPosition(success, fail, options);
    }, []);

    return { location, error, isLoading };
};
