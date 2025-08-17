import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { breakfastPlaces } from '@/lib/schema';
import { eq, ilike, and } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query');
    const cuisine = searchParams.get('cuisine');
    const priceRange = searchParams.get('priceRange');
    const isVisited = searchParams.get('isVisited');

    let whereClause = undefined;

    if (query || cuisine || priceRange || isVisited !== null) {
      const conditions = [];
      
      if (query) {
        conditions.push(ilike(breakfastPlaces.name, `%${query}%`));
      }
      
      if (cuisine) {
        conditions.push(eq(breakfastPlaces.cuisine, cuisine));
      }
      
      if (priceRange) {
        conditions.push(eq(breakfastPlaces.priceRange, priceRange as 'budget' | 'moderate' | 'expensive'));
      }
      
      if (isVisited !== null) {
        conditions.push(eq(breakfastPlaces.isVisited, isVisited === 'true'));
      }
      
      whereClause = conditions.length > 1 ? and(...conditions) : conditions[0];
    }

    const places = await db.select().from(breakfastPlaces).where(whereClause);
    
    return NextResponse.json(places);
  } catch (error) {
    console.error('Error fetching places:', error);
    return NextResponse.json({ error: 'Failed to fetch places' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const [newPlace] = await db.insert(breakfastPlaces).values({
      name: body.name,
      address: body.address,
      cuisine: body.cuisine,
      priceRange: body.priceRange,
      imageUrl: body.imageUrl,
      website: body.website,
      phone: body.phone,
      notes: body.notes,
      isVisited: body.isVisited || false,
      dateVisited: body.dateVisited ? new Date(body.dateVisited) : null,
      rating: body.rating,
    }).returning();

    return NextResponse.json(newPlace, { status: 201 });
  } catch (error) {
    console.error('Error creating place:', error);
    return NextResponse.json({ error: 'Failed to create place' }, { status: 500 });
  }
}