import React, { useEffect, useRef, useState } from 'react'

const Search = ({query, setQuery}) => {

  const inputEl = useRef(null)
  useEffect(()=>{
function callback(e){
  if(document.activeElement ===inputEl.current)return;
  if(e.code === "Enter"){
  inputEl.current.focus();
  setQuery("");
  }
 
}
document.addEventListener("keydown",callback);
return ()=>document.addEventListener("keydown",callback)
 
  },[setQuery])
  return (
    <div>
         <input
        className="w-full sm:w-72 px-4 py-2 rounded-md bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        ref={inputEl}
      />
    </div>
  )
}

export default Search