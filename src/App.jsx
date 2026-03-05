import React, { useState, useMemo } from 'react';
import { useGeolocation } from './hooks/useGeolocation';
import { useResources } from './hooks/useResources';
import { Header } from './components/Header';
import { FilterPills } from './components/FilterPills';
import { ResourceList } from './components/ResourceList';
import { AddResourceForm } from './components/AddResourceForm';
import { ErrorState, LoadingSkeleton } from './components/ErrorUI';
import './App.css';

function App() {
  const { location, error: geoError, isLoading: isGeoLoading } = useGeolocation();
  const { resources, isLoading: isResourcesLoading, error: resourcesError, addResource, reload } = useResources(location);

  const [activeFilter, setActiveFilter] = useState('All');
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);

  const filteredResources = useMemo(() => {
    if (activeFilter === 'All') return resources;
    return resources.filter(res => res.type === activeFilter);
  }, [resources, activeFilter]);

  const handleAddResource = async (data) => {
    await addResource(data);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header />

      <main className="w-full">
        {geoError && (
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-xl">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    {geoError}. Displaying resources without distance sorting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="sticky top-16 md:top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-gray-200">
          <div className="max-w-7xl mx-auto">
            <FilterPills activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
          </div>
        </div>

        {resourcesError ? (
          <ErrorState
            title="Database Error"
            message={resourcesError}
            icon="💾"
            onRetry={reload}
          />
        ) : isGeoLoading || isResourcesLoading ? (
          <div className="max-w-7xl mx-auto">
            <LoadingSkeleton />
          </div>
        ) : (
          <ResourceList
            resources={filteredResources}
            onResourceClick={(resource) => setSelectedResource(resource)}
          />
        )}
      </main>

      {/* FAB for Mobile */}
      <button
        onClick={() => setIsAddFormOpen(true)}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 w-16 h-16 bg-emergency-red text-white rounded-full shadow-lg shadow-red-500/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 z-40 group"
        aria-label="Add Resource"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>

      <AddResourceForm
        isOpen={isAddFormOpen}
        onClose={() => setIsAddFormOpen(false)}
        onAdd={handleAddResource}
      />

      {/* Simple detail slide-over modal for resource details */}
      {selectedResource && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedResource(null)}>
          <div className="bg-white w-full max-w-md h-full animate-slide-up md:animate-[slideLeft_0.3s_ease-in-out] p-6 shadow-2xl relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedResource(null)} className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="mt-8">
              <span className="text-xs font-semibold text-emergency-red uppercase tracking-wide">{selectedResource.type}</span>
              <h2 className="text-3xl font-bold mt-1 mb-4 text-gray-900">{selectedResource.name}</h2>

              <div className="space-y-6 mt-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 text-xl">📍</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Address</p>
                    <p className="text-gray-600">{selectedResource.address}</p>
                    {selectedResource.distance != null && (
                      <p className="text-sm text-emergency-red mt-1 font-medium">{selectedResource.distance.toFixed(2)} km away</p>
                    )}
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 text-xl">📞</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Contact</p>
                    <p className="text-gray-600">{selectedResource.contact || 'Not provided'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 text-xl">🟢</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Availability</p>
                    <p className="text-gray-600">{selectedResource.availability}</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-4 bg-gray-50 rounded-2xl flex justify-between items-center">
                <span className="text-sm text-gray-500">Last updated</span>
                <span className="text-sm font-semibold text-gray-900">{new Date(selectedResource.lastUpdated).toLocaleString()}</span>
              </div>

              <div className="mt-8">
                <button className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-colors" onClick={() => window.open(`https://maps.google.com/?q=${selectedResource.lat},${selectedResource.lng}`)}>
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
