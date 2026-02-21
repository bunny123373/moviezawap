'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Movie } from '@/types/movie';

const API_URL = '/api/movies';

export default function CategoryPage() {
  const params = useParams();
  const category = params?.category as string;
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryName, setCategoryName] = useState('');

  useEffect(() => {
    if (category) {
      fetchMovies();
    }
  }, [category]);

  const fetchMovies = async () => {
    try {
      const res = await fetch(`${API_URL}/category/${encodeURIComponent(category)}`);
      const data = await res.json();
      if (data.success) {
        setMovies(data.data);
        setCategoryName(category.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()));
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-4">
      <div className="section-blue mb-4">
        {categoryName}
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : movies.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No movies found in this category
        </div>
      ) : (
        <div className="bg-white">
          {movies.map((movie) => (
            <div key={movie._id} className="separator">
              <Link href={`/movie/${movie.slug}`} className="movie-title-link block py-2">
                {movie.title}
              </Link>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 text-center">
        <Link href="/" className="button-blue">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
