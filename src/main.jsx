import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import StarRating from "./components/StarRating"


// function Test(){
//   const [MovieRating,setMovieRating]=useState(0)
//   return(
//     <div>
//        <StarRating color="blue" maxRating={10} onsetRating={setMovieRating}/>
//   <p>this movie is rated {MovieRating} stars</p>
//     </div>
//   )
// }
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <App />
  </StrictMode>,
    //  <StarRating maxRating={5}  message={["Terrible","Bad","okay","Good","Amazing"]}/>
    // <StarRating size={48} color="red" defaultrating={2} className="test"/>
    // <Test/>

   

  
)
