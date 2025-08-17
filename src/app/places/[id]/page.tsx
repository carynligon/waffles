'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BreakfastPlace, Review } from '@/types';
import ReviewForm from '@/components/ReviewForm';
import ReviewCard from '@/components/ReviewCard';

interface PlaceDetailsProps {
  params: Promise<{ id: string }>;
}

export default function PlaceDetails({ params }: PlaceDetailsProps) {
  const [id, setId] = useState<string>('');
  const router = useRouter();
  const [place, setPlace] = useState<BreakfastPlace | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    const initializeParams = async () => {
      const { id: placeId } = await params;
      setId(placeId);
    };
    initializeParams();
  }, [params]);

  useEffect(() => {
    if (id) {
      fetchPlace();
      fetchReviews();
    }
  }, [id]);

  const fetchPlace = async () => {
    try {
      const response = await fetch(`/api/places/${id}`);
      if (response.ok) {
        const data = await response.json();
        setPlace(data);
      } else {
        router.push('/places');
      }
    } catch (error) {
      console.error('Error fetching place:', error);
      router.push('/places');
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await fetch(`/api/reviews?placeId=${id}`);
      if (response.ok) {
        const data = await response.json();
        setReviews(data);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleReviewSubmit = () => {
    fetchReviews();
    fetchPlace(); // Refresh place to update average rating
    setShowReviewForm(false);
  };

  const toggleVisited = async () => {
    if (!place) return;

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
        fetchPlace();
      }
    } catch (error) {
      console.error('Error updating place:', error);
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

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!place) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => router.back()}
        className="mb-6 text-amber-600 hover:text-amber-700 font-medium"
      >
        ← Back to places
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{place.name}</h1>
              <p className="text-lg text-gray-600">{place.address}</p>
            </div>
            <button
              onClick={toggleVisited}
              className={`p-2 rounded-full transition-colors ${
                place.isVisited
                  ? 'text-green-600 hover:bg-green-50'
                  : 'text-gray-400 hover:bg-gray-50'
              }`}
              title={place.isVisited ? 'Mark as not visited' : 'Mark as visited'}
            >
              {place.isVisited ? '✅' : '⭕'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {place.cuisine && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Cuisine</h3>
                <p className="text-lg">{place.cuisine}</p>
              </div>
            )}
            
            {place.priceRange && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Price Range</h3>
                <p className="text-lg">{getPriceDisplay(place.priceRange)}</p>
              </div>
            )}

            {place.rating && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Rating</h3>
                <div className="flex items-center">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < place.rating! ? 'text-yellow-400' : 'text-gray-300'}>
                        ⭐
                      </span>
                    ))}
                  </div>
                  <span>{place.rating}/5</span>
                </div>
              </div>
            )}
          </div>

          {place.notes && (
            <div className="mb-8">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Notes</h3>
              <p className="text-gray-700">{place.notes}</p>
            </div>
          )}

          <div className="flex items-center space-x-4 mb-8">
            {place.website && (
              <a
                href={place.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-amber-600 hover:text-amber-700"
              >
                🌐 Website
              </a>
            )}
            {place.phone && (
              <a
                href={`tel:${place.phone}`}
                className="inline-flex items-center text-amber-600 hover:text-amber-700"
              >
                📞 {place.phone}
              </a>
            )}
          </div>

          <div className="border-t pt-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Reviews</h2>
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium"
              >
                {showReviewForm ? 'Cancel' : 'Add Review'}
              </button>
            </div>

            {showReviewForm && (
              <div className="mb-6">
                <ReviewForm 
                  placeId={id} 
                  onSubmit={handleReviewSubmit}
                  onCancel={() => setShowReviewForm(false)}
                />
              </div>
            )}

            {reviews.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No reviews yet. Be the first to review this place!
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t text-sm text-gray-500 flex justify-between">
            <span>Added {formatDate(place.dateAdded)}</span>
            {place.isVisited && place.dateVisited && (
              <span>Visited {formatDate(place.dateVisited)}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}