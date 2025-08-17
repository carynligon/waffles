'use client';

import { useState, useEffect } from 'react';
import { BreakfastPlace } from '@/types';
import PlaceCard from '@/components/PlaceCard';
import SearchFilters from '@/components/SearchFilters';

export default function Places() {
  const [places, setPlaces] = useState<BreakfastPlace[]>([]);
  const [filteredPlaces, setFilteredPlaces] = useState<BreakfastPlace[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlaces();
  }, []);

  const fetchPlaces = async () => {
    try {
      const response = await fetch('/api/places');
      if (response.ok) {
        const data = await response.json();
        setPlaces(data);
        setFilteredPlaces(data);
      }
    } catch (error) {
      console.error('Error fetching places:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (filters: {
    query?: string;
    cuisine?: string;
    priceRange?: string;
    isVisited?: boolean;
    rating?: number;
  }) => {
    let filtered = [...places];

    if (filters.query) {
      const query = filters.query.toLowerCase();
      filtered = filtered.filter(
        place =>
          place.name.toLowerCase().includes(query) ||
          place.address.toLowerCase().includes(query) ||
          place.cuisine?.toLowerCase().includes(query)
      );
    }

    if (filters.cuisine) {
      filtered = filtered.filter(place => place.cuisine === filters.cuisine);
    }

    if (filters.priceRange) {
      filtered = filtered.filter(place => place.priceRange === filters.priceRange);
    }

    if (filters.isVisited !== undefined) {
      filtered = filtered.filter(place => place.isVisited === filters.isVisited);
    }

    if (filters.rating) {
      filtered = filtered.filter(place => place.rating && place.rating >= filters.rating!);
    }

    setFilteredPlaces(filtered);
  };

  const handlePlaceUpdate = () => {
    fetchPlaces();
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Breakfast Places</h1>
        <div className="text-sm text-gray-500">
          {filteredPlaces.length} of {places.length} places
        </div>
      </div>

      <SearchFilters onFilter={handleSearch} />

      {filteredPlaces.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🍳</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No places found</h3>
          <p className="text-gray-500">
            {places.length === 0
              ? "Start by adding your first breakfast place!"
              : "Try adjusting your search filters."}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPlaces.map(place => (
            <PlaceCard
              key={place.id}
              place={place}
              onUpdate={handlePlaceUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}