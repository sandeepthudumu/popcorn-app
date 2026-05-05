import React from 'react'

const Movie = ({movie,onSelectMovie}) => {
  return (
    <div>
         <li onClick={()=>onSelectMovie(movie.imdbID)}
       
                className="flex gap-4 items-start bg-gray-50 rounded-lg p-3 shadow-sm hover:shadow-md"
              >
                <img
                  src={movie.Poster}
                  alt={`${movie.Title} poster`}
                  className="w-16 h-24 object-cover rounded"
                />
                <div>
                  <h3 className="text-lg font-semibold">{movie.Title}</h3>
                  <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                    🗓 <span>{movie.Year}</span>
                  </p>
                </div>
              </li>
    </div>
  )
}

export default Movie