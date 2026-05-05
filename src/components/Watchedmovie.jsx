import React from 'react';

const WatchedMovie = ({ movie ,onDeleteWatched}) => {
  return (
    <li className="flex gap-4 items-start bg-gray-50 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow">
      <img
        src={movie.poster}
        alt={`${movie.title} poster`}
        className="w-16 h-24 object-cover   rounded"
      />
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{movie.title}</h3>
        <div className="text-sm text-gray-600 mt-1 space-y-1">
          <p>⭐️ <span>{movie.imdbRating}</span></p>
          <p>🌟 <span>{movie.userRating}</span></p>
          <p>⏳ <span>{movie.runtime} min</span></p>
        </div>
     <button
  onClick={() => onDeleteWatched(movie.imdbID)}
  className="
    bg-red-500 hover:bg-red-700
    text-white font-bold
    w-20 h-8 mt-4 p-3
    flex items-center justify-center
    rounded-full
    shadow-md hover:shadow-lg
    transition duration-200
  "
  aria-label="Delete watched movie"
>
Delete
</button>

      </div>
    </li>
  );
};

export default WatchedMovie;
