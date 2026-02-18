import { useState, useCallback } from 'react';
import { useMovies } from './hooks/useMovies';
import movieService from './services/movieService';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import MovieRow from './components/MovieRow';
import './index.css';

function App() {
  // Featured movie for hero banner
  const { movies: trendingMovies, loading: trendingLoading, error: trendingError } = useMovies(
    movieService.getTrending
  );

  // All category data
  const { movies: topRated, loading: topRatedLoading } = useMovies(
    movieService.getTopRated
  );
  const { movies: actionMovies, loading: actionLoading } = useMovies(
    movieService.getAction
  );
  const { movies: comedyMovies, loading: comedyLoading } = useMovies(
    movieService.getComedy
  );
  const { movies: horrorMovies, loading: horrorLoading } = useMovies(
    movieService.getHorror
  );
  const { movies: romanceMovies, loading: romanceLoading } = useMovies(
    movieService.getRomance
  );
  const { movies: documentaries, loading: docLoading } = useMovies(
    movieService.getDocumentaries
  );

  // Search functionality
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = useCallback(async (query) => {
    setSearchQuery(query);
    setSearchLoading(true);
    try {
      const results = await movieService.searchMovies(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  }, []);

  const featuredMovie = trendingMovies.length > 0 ? trendingMovies[0] : null;

  return (
    <div className="min-h-screen bg-netflix-black">
      {/* Navbar */}
      <Navbar onSearch={handleSearch} />

      {/* Hero Banner */}
      <section id="home">
        <HeroBanner movie={featuredMovie} loading={trendingLoading} error={trendingError} />
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8 md:py-12">
        {/* Search Results */}
        {searchQuery && (
          <MovieRow
            title={`Search Results for "${searchQuery}"`}
            movies={searchResults}
            loading={searchLoading}
          />
        )}

        {/* Trending Movies */}
        <section id="trending">
          <MovieRow
            title="Trending Now"
            movies={trendingMovies}
            loading={trendingLoading}
          />
        </section>

        {/* Movie Categories */}
        <section id="categories">
          <MovieRow
            title="Top Rated"
            movies={topRated}
            loading={topRatedLoading}
          />
          <MovieRow
            title="Action Movies"
            movies={actionMovies}
            loading={actionLoading}
          />
          <MovieRow
            title="Comedy Movies"
            movies={comedyMovies}
            loading={comedyLoading}
          />
          <MovieRow
            title="Horror Movies"
            movies={horrorMovies}
            loading={horrorLoading}
          />
          <MovieRow
            title="Romance Movies"
            movies={romanceMovies}
            loading={romanceLoading}
          />
          <MovieRow
            title="Documentaries"
            movies={documentaries}
            loading={docLoading}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-netflix-black border-t border-gray-800 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <p className="text-gray-500 text-center text-sm">
            © 2024 Netflix Movies. All rights reserved. Powered by React + Vite
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
