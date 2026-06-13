import { use, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Maincontainer from "./components/Maincontainer";

import Logo from "./components/Logo"
import Search from "./components/Search"
 import NumResults from "./components/NumResults"
import Watchedbox from "./components/Watchedbox";
import MovieList from "./components/MovieList"
import Box from "./components/Listbox";
 import WatchedSummary from "./components/WatchedSummary"
 import WatchedMovieslist from "./components/WatchedMovieslist";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import Moviesdetails from "./components/Moviesdetails";

const tempMovieData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0133093",
    Title: "The Matrix",
    Year: "1999",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt6751668",
    Title: "Parasite",
    Year: "2019",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
  },
];

const tempWatchedData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];



export default function App() {

  const [query, setQuery] =useState("");
 const [movies, setMovies] =useState(tempMovieData);
const tempquery="interstellar"
const [isLoading,setisLoading]=useState(false)
const [error,setError]=useState("")
const [selectedId,setSelectedId]=useState(null)


// this the better way to store the data in localstorage 
 const [watched, setWatched] = useState(() => {
  const storagedata = localStorage.getItem("watched");
  return storagedata ? JSON.parse(storagedata) : [];
});




function handleSelectMovie(id){
  setSelectedId((selectedId)=>(id===selectedId?null:id))
}
function handleCloseMovie(){
   setSelectedId(null)
}
function handleAddwatched(movie){
setWatched((watched)=>[...watched,movie])
}

function handleDeleteWatched(id){
  setWatched((watched)=>watched.filter((movie)=>movie.imdbID !== id))
}

// one way to store the data in the local storage ,the better is in top 🔝🔝
useEffect(()=>{
  localStorage.setItem("watched" ,JSON.stringify(watched))
},[watched])

 useEffect(()=>{
  const controller = new AbortController();
  const signal = controller.signal;

  async function fetchmovies(){
    try{setisLoading(true)
        setError("");
    const res =await fetch( `https://www.omdbapi.com/?i=tt3896198&apikey=328220a5&s=${query}`,{signal:controller.signal})

 if (!res.ok) throw new Error("Something went wrong with fetching movies");

    const data =await res.json()
  if (data.Response === "False") throw new Error("Movies not found");


    setMovies(data.Search)
    setError("")
    // console.log(data.Search)
    setisLoading(false)}catch(err){
      console.error(err.message)
      setError(err.message)

      if(err.name !=="AbortError"){
        setError(err.message)
      }
    }finally{
setisLoading(false)
}
 if(query.length < 3){
  setError("")
  setMovies([])
return

 }

  }
  handleCloseMovie()
  fetchmovies();
  return function(){
    controller.abort()
  }

 },[query])

  return (
    <>
      
<Navbar >

<Logo/>
<Search query={query} setQuery={setQuery}/>
<NumResults movies={movies}/>

</Navbar>

<Maincontainer >
        <Box>
        {/* { isLoading ? <Loader/>: <MovieList movies={movies}/>} */}
        {isLoading && <Loader/>}
        {!isLoading && !error && <MovieList movies={movies} 
        onSelectMovie={handleSelectMovie}
         onCloseMovie={handleCloseMovie}
        // onAddWatched={handleAddwatched}  
         />}
        {error && <ErrorMessage message={error}/> }
        </Box>

        <Box>
           { selectedId ? <Moviesdetails selectedId={selectedId}
             onCloseMovie={handleCloseMovie}
        onAddWatched={handleAddwatched} 
        watched={watched} />:

          <><WatchedSummary watched={watched} />
          <WatchedMovieslist watched={watched} onDeleteWatched={handleDeleteWatched} /></>
        }
        </Box>
{/* 
     <Watchedbox /> */}
</Maincontainer>
   
    </>
  );
}