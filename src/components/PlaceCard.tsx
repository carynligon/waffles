'use client';

import { useState } from 'react';
import { BreakfastPlace } from '@/types';
import Link from 'next/link';

interface PlaceCardProps {
  place: BreakfastPlace;
  onUpdate: () => void;
}

export default function PlaceCard({ place, onUpdate }: PlaceCardProps) {
  const [loading, setLoading] = useState(false);

  const toggleVisited = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/places/${place.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...place,
          isVisited: !place.isVisited,
          dateVisited: !place.isVisited ? new Date().toISOString() : null,
        }),
      });

      if (response.ok) {
        onUpdate();
      }
    } catch (error) {
      console.error('Error updating place:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPriceDisplay = (priceRange?: string) => {
    switch (priceRange) {
      case 'budget': return '$';
      case 'moderate': return '$$';
      case 'expensive': return '$$$';
      default: return '';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {place.name}
          </h3>
          <button
            onClick={toggleVisited}
            disabled={loading}
            className={`ml-2 p-1 rounded-full transition-colors ${
              place.isVisited
                ? 'text-green-600 hover:bg-green-50'
                : 'text-gray-400 hover:bg-gray-50'
            }`}
            title={place.isVisited ? 'Mark as not visited' : 'Mark as visited'}
          >
            {place.isVisited ? '✅' : '⭕'}
          </button>
        </div>

        <p className="text-sm text-gray-600 mb-3">{place.address}</p>

        <div className="flex items-center justify-between mb-3">
          {place.cuisine && (
            <span className="inline-block bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full">
              {place.cuisine}
            </span>
          )}
          {place.priceRange && (
            <span className="text-sm font-medium text-gray-700">
              {getPriceDisplay(place.priceRange)}
            </span>
          )}
        </div>

        {place.rating && (
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < place.rating! ? 'text-yellow-400' : 'text-gray-300'}>
                  ⭐
                </span>
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">{place.rating}/5</span>
          </div>
        )}

        {place.notes && (
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {place.notes}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Added {formatDate(place.dateAdded)}</span>
          {place.isVisited && place.dateVisited && (
            <span>Visited {formatDate(place.dateVisited)}</span>
          )}
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          <div className="flex space-x-2">
            {place.website && (
              <a
                href={place.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-600 hover:text-amber-700 text-sm"
              >
                🌐
              </a>
            )}
            {place.phone && (
              <a
                href={`tel:${place.phone}`}
                className="text-amber-600 hover:text-amber-700 text-sm"
              >
                📞
              </a>
            )}
          </div>

          <div className="flex space-x-2">
            <Link
              href={`/places/${place.id}`}
              className="text-sm text-amber-600 hover:text-amber-700 font-medium"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}