import React from 'react';
import WatchedMovie from './Watchedmovie';

const WatchedMoviesList = ({ watched,onDeleteWatched }) => {
  // if (!watched || !Array.isArray(watched)) return null;

  return (
    <ul className="space-y-4 max-h-[70vh] overflow-y-auto pl-4 list-decimal list-inside">
      {watched.map((movie) => (
        <WatchedMovie movie={movie} key={movie.imdbID} onDeleteWatched={onDeleteWatched} />
      ))}
    </ul>
  );
};

export default WatchedMoviesList;
