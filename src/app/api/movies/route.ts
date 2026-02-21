import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Movie } from '@/models/Movie';

export async function GET() {
  try {
    await dbConnect();
    const movies = await Movie.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, data: movies });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch movies' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { generateUniqueSlug } = await import('@/lib/utils');
    
    const slug = await generateUniqueSlug(body.title, Movie);
    
    const movie = await Movie.create({
      ...body,
      slug,
    });
    
    return NextResponse.json({ success: true, data: movie }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create movie' }, { status: 500 });
  }
}
