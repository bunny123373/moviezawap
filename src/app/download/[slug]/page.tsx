'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Movie } from '@/types/movie';

const API_URL = '/api/movies';

export default function DownloadPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchMovie();
    }
  }, [slug]);

  const fetchMovie = async () => {
    try {
      const res = await fetch(`${API_URL}/${slug}`);
      const data = await res.json();
      if (data.success) {
        setMovie(data.data);
      }
    } catch (error) {
      console.error('Error fetching movie:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-4">
        <div className="text-center py-8 text-gray-400">Loading...</div>
      </main>
    );
  }

  if (!movie) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-4">
        <div className="text-center py-8 text-gray-400">Movie not found</div>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-4">
      <div className="bg-gray-900 rounded-lg overflow-hidden shadow-md border border-gray-700 p-4">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-24 flex-shrink-0">
            <img
              src={movie.poster || '/placeholder-poster.jpg'}
              alt={movie.title}
              className="w-full h-full object-cover rounded border-2 border-white"
            />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">{movie.title}</h1>
            <div className="flex flex-wrap gap-2 mt-1">
              {movie.quality && (
                <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded">
                  {movie.quality}
                </span>
              )}
              {movie.fileSize && (
                <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded">
                  {movie.fileSize}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-4">
          <h2 className="font-bold text-white mb-3 text-center">Download Options</h2>
          
          <div className="space-y-3">
            <Link href={`/file/${movie.slug}`} className="block">
              <button className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700">
                DOWNLOAD NOW
              </button>
            </Link>
            
            <Link href={`/file/${movie.slug}`} className="block">
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                Alternative Server
              </button>
            </Link>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-700 text-center">
          <Link href={`/movie/${movie.slug}`} className="text-blue-400 text-sm underline">
            ← Back to Movie Details
          </Link>
        </div>
      </div>
    </main>
  );
}
