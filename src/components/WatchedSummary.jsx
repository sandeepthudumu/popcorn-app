import React from 'react';

const WatchedMoviesList = ({ watched }) => {
  // if (!watched || !Array.isArray(watched)) return null;

  return (
    <ul className="flex flex-row flex-wrap gap-6 overflow-x-auto p-5">
      {watched.map((movie) => (
        <li
          key={movie.imdbID}
          className="flex-none w-56 bg-white rounded-lg shadow-md p-4"
        >
          <div className="flex flex-col items-center">
            <img
              src={movie.poster}
              alt={`${movie.title} poster`}
              className="w-40 h-auto rounded mb-3"
            />
            <h3 className="text-center text-lg font-semibold">{movie.Title}</h3>
            <div className="mt-2 text-sm text-gray-600 space-y-1">
              <p>⭐️ {movie.imdbRating}</p>
              <p>🌟 {movie.userRating}</p>
              <p>⏳ {movie.runtime} min</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default WatchedMoviesList;
