import { pgTable, text, timestamp, integer, boolean, uuid } from 'drizzle-orm/pg-core';

export const breakfastPlaces = pgTable('breakfast_places', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  address: text('address').notNull(),
  cuisine: text('cuisine'),
  priceRange: text('price_range', { enum: ['budget', 'moderate', 'expensive'] }),
  imageUrl: text('image_url'),
  website: text('website'),
  phone: text('phone'),
  notes: text('notes'),
  isVisited: boolean('is_visited').default(false).notNull(),
  dateAdded: timestamp('date_added').defaultNow().notNull(),
  dateVisited: timestamp('date_visited'),
  rating: integer('rating'), // 1-5 scale
});

export const reviews = pgTable('reviews', {
  id: uuid('id').primaryKey().defaultRandom(),
  placeId: uuid('place_id').references(() => breakfastPlaces.id).notNull(),
  content: text('content').notNull(),
  rating: integer('rating').notNull(), // 1-5 scale
  dateCreated: timestamp('date_created').defaultNow().notNull(),
  photos: text('photos').array(), // Array of photo URLs
});