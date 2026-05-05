import React from 'react';
import Movie from './Movie';

const MovieList = ({ movies, onSelectMovie }) => (
  <div>
    <ul className="space-y-4 max-h-[70vh] overflow-y-auto">
      {movies?.map((movie, i) => (
        <Movie
          key={`${movie.imdbID}-${i}`}
          movie={movie}
          onSelectMovie={onSelectMovie}
        />
      ))}
    </ul>
  </div>
);

export default MovieList;
