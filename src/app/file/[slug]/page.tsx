'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Movie } from '@/types/movie';

const API_URL = '/api/movies';

export default function FilePage() {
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
        <div className="text-center py-8">Loading...</div>
      </main>
    );
  }

  if (!movie) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-4">
        <div className="text-center py-8">Movie not found</div>
      </main>
    );
  }

  const handleDownload = () => {
    if (movie.videoUrl) {
      window.open(movie.videoUrl, '_blank');
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-4">
      <div className="section-blue mb-4">
        {movie.title}
      </div>

      <div className="bg-white p-4">
        <div className="py-2">
          <span className="font-bold">File Name: </span>
          {movie.title}.mp4
        </div>

        <div className="separator"></div>

        <div className="py-2">
          <span className="font-bold">File Size: </span>
          <span className="green-text">{movie.fileSize || 'N/A'}</span>
        </div>

        <div className="separator"></div>

        {movie.videoUrl ? (
          <div className="py-4">
            <video
              controls
              className="w-full"
              preload="metadata"
            >
              <source src={movie.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        ) : (
          <div className="py-4 text-center text-gray-500">
            No video available
          </div>
        )}

        <div className="separator"></div>

        <div className="text-center py-4">
          <button
            onClick={handleDownload}
            className="download-red"
            disabled={!movie.videoUrl}
          >
            DIRECT DOWNLOAD
          </button>
        </div>

        <div className="text-center py-2">
          <Link href="/" className="button-blue inline-block">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
