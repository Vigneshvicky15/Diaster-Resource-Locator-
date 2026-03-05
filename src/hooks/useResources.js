import { useState, useEffect, useCallback } from 'react';
import { getResources as fetchDBResources, addResource as addDBResource } from '../services/db';

const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
};

export const useResources = (userLocation) => {
    const [resources, setResources] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadResources = useCallback(async () => {
        setIsLoading(true);
        try {
            const dbResources = await fetchDBResources();

            let processedResources = dbResources;
            if (userLocation) {
                processedResources = dbResources.map(res => ({
                    ...res,
                    distance: calculateDistance(userLocation.lat, userLocation.lng, res.lat, res.lng)
                })).sort((a, b) => a.distance - b.distance);
            }

            setResources(processedResources);
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Failed to load resources from local database.');
        } finally {
            setIsLoading(false);
        }
    }, [userLocation]);

    useEffect(() => {
        loadResources();
    }, [loadResources]);

    const addResource = async (resourceData) => {
        try {
            const savedResource = await addDBResource(resourceData);
            setResources(prev => {
                const updated = [...prev, savedResource];
                if (userLocation) {
                    return updated.map(res => ({
                        ...res,
                        distance: calculateDistance(userLocation.lat, userLocation.lng, res.lat, res.lng)
                    })).sort((a, b) => a.distance - b.distance);
                }
                return updated;
            });
            return savedResource;
        } catch (err) {
            console.error(err);
            throw new Error('Could not add resource offline');
        }
    };

    return { resources, isLoading, error, addResource, reload: loadResources };
};
