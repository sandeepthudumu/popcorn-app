import React, { useState } from 'react';

import Watchedbox from "./Watchedbox"
import Listbox from './Listbox';

const Maincontainer = ({children}) => {
      const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

 
// {tempMovieData,tempWatchedData}



  return (
    <main className="p-4 sm:p-8 bg-gray-100 min-h-screen grid grid-cols-1 md:grid-cols-2 gap-6">

{children}

    </main>
  );
};

export default Maincontainer;
