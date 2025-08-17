export interface BreakfastPlace {
  id: string;
  name: string;
  address: string;
  cuisine?: string;
  priceRange?: 'budget' | 'moderate' | 'expensive';
  imageUrl?: string;
  website?: string;
  phone?: string;
  notes?: string;
  isVisited: boolean;
  dateAdded: string;
  dateVisited?: string;
  rating?: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  placeId: string;
  content: string;
  rating: number;
  dateCreated: string;
  photos?: string[];
}

export interface SearchFilters {
  query?: string;
  cuisine?: string;
  priceRange?: 'budget' | 'moderate' | 'expensive';
  isVisited?: boolean;
  rating?: number;
}