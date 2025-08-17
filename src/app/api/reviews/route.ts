import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { reviews } from '@/lib/schema';
import { eq } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const placeId = searchParams.get('placeId');
    
    let whereClause = undefined;
    if (placeId) {
      whereClause = eq(reviews.placeId, placeId);
    }

    const placeReviews = await db.select().from(reviews).where(whereClause);
    
    return NextResponse.json(placeReviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const [newReview] = await db.insert(reviews).values({
      placeId: body.placeId,
      content: body.content,
      rating: body.rating,
      photos: body.photos,
    }).returning();

    return NextResponse.json(newReview, { status: 201 });
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json({ error: 'Failed to create review' }, { status: 500 });
  }
}