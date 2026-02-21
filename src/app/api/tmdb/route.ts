import { NextResponse } from 'next/server';

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query || !TMDB_API_KEY) {
    return NextResponse.json({ results: [] });
  }

  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`
    );
    const data = await res.json();
    return NextResponse.json({ results: data.results?.slice(0, 10) || [] });
  } catch (error) {
    console.error('TMDB search error:', error);
    return NextResponse.json({ results: [], error: 'Failed to search TMDB' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const { tmdbId } = await request.json();

  if (!tmdbId || !TMDB_API_KEY) {
    return NextResponse.json({ error: 'Missing tmdbId' }, { status: 400 });
  }

  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/movie/${tmdbId}?api_key=${TMDB_API_KEY}`
    );
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('TMDB details error:', error);
    return NextResponse.json({ error: 'Failed to fetch movie details' }, { status: 500 });
  }
}
