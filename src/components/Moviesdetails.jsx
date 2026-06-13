import React, { useEffect, useRef, useState } from 'react';
import StarRating from './StarRating';
import { FaArrowLeft } from "react-icons/fa";
import Loader from './Loader';
import Usekey from './Usekey';

const Moviesdetails = ({ selectedId, onCloseMovie,onAddWatched,watched=[]}) => {
  const [movie, setMovie] = useState({});
  const [isLoading ,setisLoading]=useState(false)
  const [userRating,setuserRating]=useState("")

const isWatched=watched.map((movie)=>movie.imdbID).includes(selectedId)
const watchedUserRating=watched.find((movie)=>movie.imdbID===selectedId)?.userRating



  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
    
  } = movie;

function handleAdd(){
  const newWatchedMovies={
    imdbID:selectedId,
    title,
    year,
    poster,
    imdbRating:Number(imdbRating),
    runtime:Number(runtime.split("").at(0)),
     userRating,
     countRatingDecisions:countRef.current
   
  }
  onAddWatched(newWatchedMovies);
  onCloseMovie()
}

Usekey("Escape", onCloseMovie)
// useEffect(()=>{
//   function callback(e){
// if(e.code==="Escape"){
//   onclose()
//   console.log("closing")
// }
//   }

//   document.addEventListener("keydown",callback)
// },[onCloseMovie])

useEffect(()=>{
  if(!title) return
  document.title=`movie | ${title}`
  return function(){
    document.title="usepopcorn"
  }
},[title])

  useEffect(() => {
    async function getMovieDetails() {
    setisLoading(true)
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=328220a5&i=${selectedId}`
      );
      const data = await res.json();
      setMovie(data);
      setisLoading(false)
    }
    getMovieDetails();
  }, [selectedId]);

  const countRef =useRef(0);
  useEffect(()=>{
    if(userRating) countRef.current ++
  },[userRating])

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      {isLoading ?(<Loader/>):<>
      <header className="flex flex-col md:flex-row gap-6">
        <button
          className="self-start px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-700 transition"
          onClick={onCloseMovie}
          
        >
          <FaArrowLeft />
        </button>
        <img
          src={poster}
          alt={`Poster of ${title}`}
          className="w-full md:w-1/3 rounded-lg object-cover"
        />
        <div className="flex-1 space-y-2">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-gray-600">
            {runtime} &bull; {genre}
          </p>
          <p className="text-yellow-500 font-semibold">
            ⭐ {imdbRating} IMDb Rating
          </p>
        </div>
      </header>

      <section className="mt-6 space-y-4">
        <div> 
       {!isWatched ?
          <><StarRating maxRating={10}  onsetRating={setuserRating}/>
{userRating > 2 && (<button 
  onClick={handleAdd}
  className="bg-blue-500 hover:bg-blue-700 m-4
   text-white font-bold py-2 px-8 rounded-ee-full">
  + Add to list
</button>)}</>:(
  <p>You have rated this movie {watchedUserRating}</p>
)

}

        </div>
        <p className="text-gray-700">{plot}</p>
        <p className="text-gray-700">
          <span className="font-semibold">Starring:</span> {actors}
        </p>
        <p className="text-gray-700">
          <span className="font-semibold">Directed by:</span> {director}
        </p>
      </section>
      </>}
    </div>
  );
};

export default Moviesdetails;
