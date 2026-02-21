'use client';

import { useState, useEffect } from 'react';
import { Movie } from '@/types/movie';

const API_URL = '/api/movies';
const ADMIN_SECRET = 'moviezap2026';

interface TMDBSearchResult {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  overview: string;
}

const categories = [
  'Telugu (2026) Movies',
  'Tamil New Movies',
  'Hollywood Telugu Dubbed',
  'Telugu WEB Series',
];

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [secret, setSecret] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [tmdbSearch, setTmdbSearch] = useState('');
  const [tmdbResults, setTmdbResults] = useState<TMDBSearchResult[]>([]);
  const [searchingTmdb, setSearchingTmdb] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: categories[0],
    poster: '',
    screenshots: '',
    description: '',
    releaseDate: '',
    genre: '',
    quality: '',
    runtime: '',
    fileSize: '',
    videoUrl: '',
  });

  useEffect(() => {
    const storedAuth = localStorage.getItem('admin_auth');
    if (storedAuth === 'true') {
      setIsAuthenticated(true);
      fetchMovies();
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (secret === ADMIN_SECRET) {
      setIsAuthenticated(true);
      localStorage.setItem('admin_auth', 'true');
      fetchMovies();
    } else {
      alert('Invalid secret key');
    }
  };

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (data.success) {
        setMovies(data.data);
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin_auth');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const movieData = {
      ...formData,
      screenshots: formData.screenshots.split('\n').filter((s) => s.trim()),
    };

    try {
      let res;
      if (editingMovie) {
        res = await fetch(`${API_URL}/${editingMovie.slug}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(movieData),
        });
      } else {
        res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(movieData),
        });
      }

      const data = await res.json();
      if (data.success) {
        alert(editingMovie ? 'Movie updated!' : 'Movie added!');
        resetForm();
        fetchMovies();
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      console.error('Error saving movie:', error);
      alert('Error saving movie');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (movie: Movie) => {
    setEditingMovie(movie);
    setFormData({
      title: movie.title,
      category: movie.category,
      poster: movie.poster,
      screenshots: movie.screenshots?.join('\n') || '',
      description: movie.description,
      releaseDate: movie.releaseDate,
      genre: movie.genre,
      quality: movie.quality,
      runtime: movie.runtime,
      fileSize: movie.fileSize,
      videoUrl: movie.videoUrl,
    });
    setShowForm(true);
    setTmdbSearch('');
    setTmdbResults([]);
  };

  const handleDelete = async (slug: string) => {
    if (!confirm('Delete this movie?')) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/${slug}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        fetchMovies();
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      console.error('Error deleting movie:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingMovie(null);
    setFormData({
      title: '',
      category: categories[0],
      poster: '',
      screenshots: '',
      description: '',
      releaseDate: '',
      genre: '',
      quality: '',
      runtime: '',
      fileSize: '',
      videoUrl: '',
    });
    setTmdbSearch('');
    setTmdbResults([]);
  };

  const searchTmdb = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tmdbSearch.trim()) return;
    setSearchingTmdb(true);
    try {
      const res = await fetch(`/api/tmdb?q=${encodeURIComponent(tmdbSearch)}`);
      const data = await res.json();
      setTmdbResults(data.results || []);
    } catch (error) {
      console.error('Error searching TMDB:', error);
    } finally {
      setSearchingTmdb(false);
    }
  };

  const selectTmdbMovie = async (result: TMDBSearchResult) => {
    try {
      const res = await fetch('/api/tmdb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tmdbId: result.id }),
      });
      const data = await res.json();
      
      const genres = data.genres?.map((g: { name: string }) => g.name).join(', ') || '';
      const hours = Math.floor(data.runtime / 60);
      const minutes = data.runtime % 60;
      const runtime = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
      
      setFormData({
        ...formData,
        title: result.title,
        poster: result.poster_path ? `https://image.tmdb.org/t/p/w500${result.poster_path}` : '',
        description: result.overview || '',
        releaseDate: result.release_date?.split('-')[0] || '',
        genre: genres,
        runtime: data.runtime ? runtime : '',
      });
      setTmdbSearch('');
      setTmdbResults([]);
    } catch (error) {
      console.error('Error fetching movie details:', error);
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="max-w-md mx-auto px-4 py-8">
        <div className="bg-gray-900 rounded-lg shadow-md p-6 border border-gray-700">
          <h1 className="text-xl font-bold text-center mb-6 text-white">Admin Login</h1>
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block mb-2 font-medium text-gray-300">Secret Key</label>
              <input
                type="password"
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="Enter admin secret"
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
              Login
            </button>
          </form>
        </div>
      </main>
    );
  }

  if (showForm) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-4">
        <div className="bg-gray-900 rounded-lg shadow-md overflow-hidden border border-gray-700">
          <div className="bg-blue-600 text-white px-4 py-3">
            <h1 className="text-lg font-bold">{editingMovie ? 'Edit Movie' : 'Add New Movie'}</h1>
          </div>
          
          {!editingMovie && (
            <div className="bg-gray-800 p-4 border-b border-gray-700">
              <form onSubmit={searchTmdb} className="flex gap-2">
                <input
                  type="text"
                  className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Search TMDB..."
                  value={tmdbSearch}
                  onChange={(e) => setTmdbSearch(e.target.value)}
                />
                <button type="submit" className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700">
                  {searchingTmdb ? '...' : 'Search'}
                </button>
              </form>
              {tmdbResults.length > 0 && (
                <div className="mt-2 max-h-40 overflow-y-auto border border-gray-600 rounded-lg">
                  {tmdbResults.map((result) => (
                    <button
                      key={result.id}
                      onClick={() => selectTmdbMovie(result)}
                      className="w-full text-left p-2 hover:bg-gray-700 flex items-center gap-2 border-b border-gray-600 last:border-b-0"
                    >
                      {result.poster_path && (
                        <img src={`https://image.tmdb.org/t/p/w92${result.poster_path}`} alt={result.title} className="w-8 h-12 object-cover rounded" />
                      )}
                      <span className="text-sm text-white">{result.title} ({result.release_date?.split('-')[0] || 'N/A'})</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium text-gray-300 text-sm">Title</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-300 text-sm">Category</label>
                <select
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-300 text-sm">Poster URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    className="flex-1 px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    value={formData.poster}
                    onChange={(e) => setFormData({ ...formData, poster: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (!formData.title) return alert('Enter movie title first');
                      setSearchingTmdb(true);
                      try {
                        const res = await fetch(`/api/tmdb?q=${encodeURIComponent(formData.title)}`);
                        const data = await res.json();
                        if (data.results?.[0]?.poster_path) {
                          setFormData({
                            ...formData,
                            poster: `https://image.tmdb.org/t/p/w500${data.results[0].poster_path}`
                          });
                        } else {
                          alert('No poster found');
                        }
                      } catch (error) {
                        console.error('Error searching poster:', error);
                      } finally {
                        setSearchingTmdb(false);
                      }
                    }}
                    className="px-3 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 text-sm"
                    disabled={searchingTmdb}
                  >
                    {searchingTmdb ? '...' : 'Auto Fill'}
                  </button>
                </div>
                {formData.poster && (
                  <img src={formData.poster} alt="Poster preview" className="mt-2 w-24 h-36 object-cover rounded border border-gray-500" />
                )}
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-300 text-sm">Quality</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={formData.quality}
                  onChange={(e) => setFormData({ ...formData, quality: e.target.value })}
                />
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-300 text-sm">Release Date</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={formData.releaseDate}
                  onChange={(e) => setFormData({ ...formData, releaseDate: e.target.value })}
                />
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-300 text-sm">Runtime</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={formData.runtime}
                  onChange={(e) => setFormData({ ...formData, runtime: e.target.value })}
                />
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-300 text-sm">File Size</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={formData.fileSize}
                  onChange={(e) => setFormData({ ...formData, fileSize: e.target.value })}
                />
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-300 text-sm">Genre</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={formData.genre}
                  onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block mb-1 font-medium text-gray-300 text-sm">Video URL</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={formData.videoUrl}
                  onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block mb-1 font-medium text-gray-300 text-sm">Screenshots (one per line)</label>
                <textarea
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  rows={2}
                  value={formData.screenshots}
                  onChange={(e) => setFormData({ ...formData, screenshots: e.target.value })}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block mb-1 font-medium text-gray-300 text-sm">Description</label>
                <textarea
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
                {loading ? 'Saving...' : editingMovie ? 'Update Movie' : 'Add Movie'}
              </button>
              <button type="button" onClick={resetForm} className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-4">
      <div className="bg-gray-900 rounded-lg shadow-md overflow-hidden border border-gray-700">
        <div className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center">
          <h1 className="text-lg font-bold">Admin Panel</h1>
          <button onClick={handleLogout} className="text-sm bg-blue-700 px-3 py-1 rounded hover:bg-blue-800">
            Logout
          </button>
        </div>

        <div className="p-4">
          <button onClick={() => setShowForm(true)} className="mb-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            + Add Movie
          </button>

          {loading ? (
            <div className="text-center py-4 text-gray-400">Loading...</div>
          ) : movies.length === 0 ? (
            <div className="text-center py-8 text-gray-400">No movies found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="text-left p-3 text-sm text-gray-300">Title</th>
                    <th className="text-left p-3 text-sm text-gray-300">Category</th>
                    <th className="text-left p-3 text-sm text-gray-300">Quality</th>
                    <th className="text-right p-3 text-sm text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {movies.map((movie) => (
                    <tr key={movie._id} className="border-t border-gray-700 hover:bg-gray-800">
                      <td className="p-3 text-sm text-white">{movie.title}</td>
                      <td className="p-3 text-sm text-gray-400">{movie.category}</td>
                      <td className="p-3 text-sm text-gray-400">{movie.quality || '-'}</td>
                      <td className="p-3 text-right">
                        <button onClick={() => handleEdit(movie)} className="text-blue-400 hover:underline text-sm mr-2">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(movie.slug)} className="text-red-400 hover:underline text-sm">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
