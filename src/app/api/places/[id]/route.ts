import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { breakfastPlaces } from '@/lib/schema';
import { eq } from 'drizzle-orm';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const [place] = await db.select().from(breakfastPlaces).where(eq(breakfastPlaces.id, id));
    
    if (!place) {
      return NextResponse.json({ error: 'Place not found' }, { status: 404 });
    }
    
    return NextResponse.json(place);
  } catch (error) {
    console.error('Error fetching place:', error);
    return NextResponse.json({ error: 'Failed to fetch place' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const [updatedPlace] = await db
      .update(breakfastPlaces)
      .set({
        name: body.name,
        address: body.address,
        cuisine: body.cuisine,
        priceRange: body.priceRange,
        imageUrl: body.imageUrl,
        website: body.website,
        phone: body.phone,
        notes: body.notes,
        isVisited: body.isVisited,
        dateVisited: body.dateVisited ? new Date(body.dateVisited) : null,
        rating: body.rating,
      })
      .where(eq(breakfastPlaces.id, id))
      .returning();

    if (!updatedPlace) {
      return NextResponse.json({ error: 'Place not found' }, { status: 404 });
    }
    
    return NextResponse.json(updatedPlace);
  } catch (error) {
    console.error('Error updating place:', error);
    return NextResponse.json({ error: 'Failed to update place' }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const [deletedPlace] = await db
      .delete(breakfastPlaces)
      .where(eq(breakfastPlaces.id, id))
      .returning();

    if (!deletedPlace) {
      return NextResponse.json({ error: 'Place not found' }, { status: 404 });
    }
    
    return NextResponse.json({ message: 'Place deleted successfully' });
  } catch (error) {
    console.error('Error deleting place:', error);
    return NextResponse.json({ error: 'Failed to delete place' }, { status: 500 });
  }
}