'use client';

import { useState } from 'react';
import { BreakfastPlace } from '@/types';
import PlaceCard from '@/components/PlaceCard';

export default function Random() {
  const [selectedPlace, setSelectedPlace] = useState<BreakfastPlace | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unvisitedOnly, setUnvisitedOnly] = useState(true);

  const fetchRandomPlace = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const url = `/api/places/random${unvisitedOnly ? '?unvisited=true' : ''}`;
      const response = await fetch(url);
      
      if (response.ok) {
        const place = await response.json();
        setSelectedPlace(place);
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'No places found');
      }
    } catch (err) {
      setError('Failed to fetch random place');
      console.error('Error fetching random place:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceUpdate = () => {
    // If the selected place was marked as visited and we're only showing unvisited,
    // we should fetch a new random place
    if (unvisitedOnly && selectedPlace?.isVisited) {
      fetchRandomPlace();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          🎲 Random Breakfast Place
        </h1>
        <p className="text-gray-600 mb-6">
          Can&apos;t decide where to go? Let us pick for you!
        </p>
        
        <div className="flex items-center justify-center mb-6">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={unvisitedOnly}
              onChange={(e) => setUnvisitedOnly(e.target.checked)}
              className="w-4 h-4 text-amber-600 bg-gray-100 border-gray-300 rounded focus:ring-amber-500"
            />
            <span className="ml-2 text-sm text-gray-700">
              Only show places I haven&apos;t visited
            </span>
          </label>
        </div>

        <button
          onClick={fetchRandomPlace}
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Finding a place...
            </span>
          ) : (
            '🎲 Pick Random Place'
          )}
        </button>
      </div>

      {error && (
        <div className="max-w-md mx-auto mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center">
            <div className="text-red-400 text-2xl mr-3">😔</div>
            <div>
              <h3 className="text-sm font-medium text-red-800">No places found</h3>
              <p className="text-sm text-red-600 mt-1">{error}</p>
              {unvisitedOnly && (
                <button
                  onClick={() => setUnvisitedOnly(false)}
                  className="text-sm text-red-700 underline mt-1"
                >
                  Try including visited places
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {selectedPlace && (
        <div className="max-w-md mx-auto">
          <div className="text-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Your random pick is...
            </h2>
          </div>
          <div className="transform hover:scale-105 transition-transform">
            <PlaceCard 
              place={selectedPlace} 
              onUpdate={handlePlaceUpdate}
            />
          </div>
          
          <div className="text-center mt-6">
            <button
              onClick={fetchRandomPlace}
              className="text-amber-600 hover:text-amber-700 font-medium"
            >
              🔄 Pick Another Place
            </button>
          </div>
        </div>
      )}

      {!selectedPlace && !error && !loading && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🎲</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Ready to discover your next breakfast adventure?
          </h3>
          <p className="text-gray-500">
            Click the button above to get a random place recommendation!
          </p>
        </div>
      )}
    </div>
  );
}