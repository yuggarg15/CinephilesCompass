import React from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../api/tmdbApi";
import placeholder from "../assets/placeholder.png";

const MovieCard = ({ movie }) => {
  const posterUrl = getImageUrl(movie.poster_path, "w342");

  return (
    <Link to={`/movie/${movie.id}`} className="block group">
      <div className="overflow-hidden rounded-lg bg-gray-800 aspect-[2/3]">
        <img
          src={posterUrl || placeholder}
          alt={movie.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="mt-2">
        <h3 className="text-sm font-semibold text-white truncate group-hover:text-cyan-400">
          {movie.title}
        </h3>
        <p className="text-xs text-gray-400">
          {movie.release_date ? movie.release_date.substring(0, 4) : "N/A"}
        </p>
      </div>
    </Link>
  );
};

export default MovieCard;
