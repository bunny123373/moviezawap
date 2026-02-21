import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Movie } from '@/models/Movie';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;
    const movie = await Movie.findOne({ slug }).lean();
    
    if (!movie) {
      return NextResponse.json({ success: false, error: 'Movie not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: movie });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch movie' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;
    const body = await request.json();
    
    const movie = await Movie.findOneAndUpdate(
      { slug },
      body,
      { new: true }
    );
    
    if (!movie) {
      return NextResponse.json({ success: false, error: 'Movie not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: movie });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update movie' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;
    const movie = await Movie.findOneAndDelete({ slug });
    
    if (!movie) {
      return NextResponse.json({ success: false, error: 'Movie not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: movie });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete movie' }, { status: 500 });
  }
}
