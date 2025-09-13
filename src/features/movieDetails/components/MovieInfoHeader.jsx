import React from 'react';
import { getImageUrl } from '../../../api/tmdbApi';
import placeholder from '../../../assets/placeholder.png';

const MovieInfoHeader = ({ movie }) => {
  const posterUrl = getImageUrl(movie.poster_path, 'w500');
  const backdropUrl = getImageUrl(movie.backdrop_path, 'w1280');

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <img src={backdropUrl} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      
      <div className="relative container mx-auto p-8 flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0 w-64 mx-auto md:mx-0">
          <img src={posterUrl || placeholder} alt={movie.title} className="rounded-lg shadow-lg w-full" />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-white">{movie.title} ({movie.release_date.substring(0, 4)})</h1>
          <p className="text-lg text-gray-300 italic mt-1">{movie.tagline}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {movie.genres.map(genre => (
              <span key={genre.id} className="bg-gray-700 text-white text-xs font-bold px-2 py-1 rounded-full">{genre.name}</span>
            ))}
          </div>
          <h2 className="text-2xl font-semibold mt-6 mb-2 text-white">Overview</h2>
          <p className="text-gray-200">{movie.overview}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieInfoHeader;