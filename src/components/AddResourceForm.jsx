import React, { useState } from 'react';

export const AddResourceForm = ({ isOpen, onClose, onAdd }) => {
    const [formData, setFormData] = useState({
        name: '',
        type: 'Shelter',
        address: '',
        contact: '',
        availability: 'High',
        lat: '',
        lng: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await onAdd({
                ...formData,
                lat: parseFloat(formData.lat) || 0,
                lng: parseFloat(formData.lng) || 0
            });
            onClose();
        } catch (error) {
            console.error('Error adding resource:', error);
        } finally {
            setIsSubmitting(false);
            setFormData({
                name: '', type: 'Shelter', address: '', contact: '', availability: 'High', lat: '', lng: ''
            });
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white w-full max-w-lg md:rounded-3xl rounded-t-3xl shadow-xl overflow-hidden animate-slide-up h-[90vh] md:h-auto flex flex-col">
                <div className="flex justify-between items-center p-6 border-b border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-900">Add Resource</h2>
                    <button onClick={onClose} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 overflow-y-auto flex-1 hide-scrollbar">
                    <form id="add-resource-form" onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Resource Name</label>
                            <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all placeholder:text-gray-400" placeholder="e.g. Red Cross Shelter" />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
                            <select name="type" value={formData.type} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white">
                                <option value="Shelter">Shelter</option>
                                <option value="Food">Food / Water</option>
                                <option value="Medical">Medical</option>
                                <option value="Emergency Contact">Emergency Contact</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Address</label>
                            <input required type="text" name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all placeholder:text-gray-400" placeholder="Full street address" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Latitude</label>
                                <input type="number" step="any" name="lat" value={formData.lat} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-500 outline-none transition-all" placeholder="Lat" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Longitude</label>
                                <input type="number" step="any" name="lng" value={formData.lng} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-500 outline-none transition-all" placeholder="Lng" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Contact Info</label>
                            <input type="text" name="contact" value={formData.contact} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-500 outline-none transition-all placeholder:text-gray-400" placeholder="Phone or email" />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Availability</label>
                            <select name="availability" value={formData.availability} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-500 outline-none transition-all bg-white">
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                                <option value="Full">Full / Closed</option>
                            </select>
                        </div>
                    </form>
                </div>

                <div className="p-6 border-t border-gray-100 bg-gray-50 md:rounded-b-3xl">
                    <button type="submit" form="add-resource-form" disabled={isSubmitting} className="w-full bg-emergency-red text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-red-500/30 hover:bg-emergency-dark active:scale-95 transition-all flex justify-center items-center disabled:opacity-70 disabled:active:scale-100">
                        {isSubmitting ? (
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : 'Save Resource'}
                    </button>
                </div>
            </div>
        </div>
    );
};
