const DB_NAME = 'disaster-resources-db';
const STORE_NAME = 'resources';
const DB_VERSION = 1;

/**
 * Initialize IndexedDB
 */
export const initDB = () => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = (event) => {
            console.error('IndexedDB error:', event.target.error);
            reject('IndexedDB Error');
        };

        request.onsuccess = (event) => {
            resolve(event.target.result);
        };

        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
                store.createIndex('type', 'type', { unique: false });
            }
        };
    });
};

/**
 * Get all resources
 */
export const getResources = async () => {
    try {
        const db = await initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([STORE_NAME], 'readonly');
            const store = transaction.objectStore(STORE_NAME);
            const request = store.getAll();

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject('Failed to fetch resources');
        });
    } catch (error) {
        console.error(error);
        return [];
    }
};

/**
 * Add a new resource
 */
export const addResource = async (resource) => {
    try {
        const db = await initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([STORE_NAME], 'readwrite');
            const store = transaction.objectStore(STORE_NAME);

            const newResource = {
                ...resource,
                id: crypto.randomUUID(),
                lastUpdated: new Date().toISOString()
            };

            const request = store.add(newResource);

            request.onsuccess = () => resolve(newResource);
            request.onerror = () => reject('Failed to add resource');
        });
    } catch (error) {
        console.error(error);
        throw error;
    }
};
