import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails } from '../../api/tmdbApi';
import Spinner from '../../components/Spinner';
import ErrorDisplay from '../../components/ErrorDisplay';
import MovieInfoHeader from './components/MovieInfoHeader';
import CastList from './components/CastList';
import VideoPlayer from './components/VideoPlayer';

const MovieDetailsPage = () => {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getMovieDetails(movieId);
        setMovie(response.data);
      } catch (err) {
        setError("Could not fetch movie details. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    window.scrollTo(0, 0);
    fetchDetails();
  }, [movieId]);

  if (loading) return <Spinner />;
  if (error) return <ErrorDisplay message={error} />;
  if (!movie) return null;

  const trailer = movie.videos?.results?.find(
    (video) => video.type === 'Trailer' && video.site === 'YouTube'
  );

  return (
    <div className="space-y-8">
      <MovieInfoHeader movie={movie} />
      {trailer && <VideoPlayer videoKey={trailer.key} />}
      <CastList cast={movie.credits?.cast} />
    </div>
  );
};

export default MovieDetailsPage;