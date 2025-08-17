import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { breakfastPlaces } from '@/lib/schema';
import { eq, sql } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const unvisitedOnly = searchParams.get('unvisited') === 'true';
    
    let whereClause = undefined;
    if (unvisitedOnly) {
      whereClause = eq(breakfastPlaces.isVisited, false);
    }

    const [randomPlace] = await db
      .select()
      .from(breakfastPlaces)
      .where(whereClause)
      .orderBy(sql`RANDOM()`)
      .limit(1);
    
    if (!randomPlace) {
      return NextResponse.json({ 
        error: unvisitedOnly 
          ? 'No unvisited places found' 
          : 'No places found' 
      }, { status: 404 });
    }
    
    return NextResponse.json(randomPlace);
  } catch (error) {
    console.error('Error fetching random place:', error);
    return NextResponse.json({ error: 'Failed to fetch random place' }, { status: 500 });
  }
}