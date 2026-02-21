import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Movie } from '@/models/Movie';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ category: string }> }
) {
  try {
    await dbConnect();
    const { category } = await params;
    const decodedCategory = decodeURIComponent(category);
    const movies = await Movie.find({ category: decodedCategory }).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, data: movies });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch movies' }, { status: 500 });
  }
}
