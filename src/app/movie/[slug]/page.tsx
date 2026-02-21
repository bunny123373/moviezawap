'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Movie } from '@/types/movie';

const API_URL = '/api/movies';

export default function MoviePage() {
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
      <div className="bg-gray-900 rounded-lg overflow-hidden shadow-md border border-gray-700">
        <div className="flex flex-col md:flex-row gap-6 p-4">
          <div className="w-full md:w-64 flex-shrink-0">
            <img
              src={movie.poster || '/placeholder-poster.jpg'}
              alt={movie.title}
              className="w-full rounded-lg border-2 border-white"
            />
          </div>
          
          <div className="flex-1">
            <h1 className="text-xl font-bold text-white mb-3">{movie.title}</h1>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.quality && (
                <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">
                  {movie.quality}
                </span>
              )}
              <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">
                {movie.category}
              </span>
            </div>

            <div className="space-y-2 text-sm mb-4">
              {movie.releaseDate && (
                <div className="flex">
                  <span className="text-gray-400 w-24">Release:</span>
                  <span className="text-white">{movie.releaseDate}</span>
                </div>
              )}
              {movie.runtime && (
                <div className="flex">
                  <span className="text-gray-400 w-24">Runtime:</span>
                  <span className="text-white">{movie.runtime}</span>
                </div>
              )}
              {movie.genre && (
                <div className="flex">
                  <span className="text-gray-400 w-24">Genre:</span>
                  <span className="text-white">{movie.genre}</span>
                </div>
              )}
              {movie.fileSize && (
                <div className="flex">
                  <span className="text-gray-400 w-24">Size:</span>
                  <span className="text-green-400">{movie.fileSize}</span>
                </div>
              )}
            </div>

            {movie.description && (
              <p className="text-sm text-gray-300 mb-4">{movie.description}</p>
            )}

            <Link href={`/download/${movie.slug}`}>
              <button className="w-full md:w-auto bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700">
                DOWNLOAD NOW
              </button>
            </Link>
          </div>
        </div>

        {movie.screenshots && movie.screenshots.length > 0 && (
          <div className="p-4 border-t border-gray-700">
            <h2 className="font-bold text-white mb-3">Screenshots</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {movie.screenshots.map((screenshot, index) => (
                <img
                  key={index}
                  src={screenshot}
                  alt={`Screenshot ${index + 1}`}
                  className="w-full rounded border border-gray-600"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4">
        <Link href="/" className="text-blue-400 text-sm underline">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
