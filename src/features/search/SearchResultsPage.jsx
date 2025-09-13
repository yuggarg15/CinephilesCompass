import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { searchMovies } from '../../api/tmdbApi';
import MovieCard from '../../components/MovieCard';
import Spinner from '../../components/Spinner';
import ErrorDisplay from '../../components/ErrorDisplay';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const SearchResultsPage = () => {
  const query = useQuery().get("q");
  const = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setResults();
      return;
    }

    const performSearch = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await searchMovies(query);
        setResults(response.data.results);
      } catch (err) {
        setError("Failed to perform search.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [query]);

  if (loading) return <Spinner />;
  if (error) return <ErrorDisplay message={error} />;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        {results.length > 0? `Search Results for "${query}"` : `No results found for "${query}"`}
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {results.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default SearchResultsPage;