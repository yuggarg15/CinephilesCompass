import React from 'react';
import MovieCard from '../../../components/MovieCard';

const MovieCarousel = ({ title, movies }) => {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4 text-white">{title}</h2>
      <div className="flex overflow-x-auto space-x-4 pb-4 -mx-4 px-4">
        {movies.map((movie) => (
          <div key={movie.id} className="flex-shrink-0 w-40">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MovieCarousel;