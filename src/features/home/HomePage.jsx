import React, { useState, useEffect } from 'react';
import MovieCarousel from './components/MovieCarousel';
import { getPopularMovies, getTopRatedMovies, getUpcomingMovies } from '../../api/tmdbApi';
import Spinner from '../../components/Spinner';
import ErrorDisplay from '../../components/ErrorDisplay';

const HomePage = () => {
  const [movies, setMovies] = useState({
    popular:,
    topRated:,
    upcoming:,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const = await Promise.all();
        setMovies({
          popular: popularRes.data.results,
          topRated: topRatedRes.data.results,
          upcoming: upcomingRes.data.results,
        });
      } catch (error) {
        console.error("Failed to fetch movies:", error);
        setError("Could not load movies. Please check your connection or API key.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  },);

  if (loading) return <Spinner />;
  if (error) return <ErrorDisplay message={error} />;

  return (
    <div className="space-y-12">
      <MovieCarousel title="Popular Movies" movies={movies.popular} />
      <MovieCarousel title="Top Rated Movies" movies={movies.topRated} />
      <MovieCarousel title="Upcoming Movies" movies={movies.upcoming} />
    </div>
  );
};

export default HomePage;