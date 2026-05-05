import React, { useState } from 'react';
import WatchedSummary from './WatchedSummary';
import WatchedMovieslist from './WatchedMovieslist';

const Watchedbox = ({ watched }) => {
  const [isOpen2, setIsOpen2] = useState(true);

  return (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <button
        className="mb-4 px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
        onClick={() => setIsOpen2((open) => !open)}
      >
        {isOpen2 ? '–' : '+'}
      </button>

      {isOpen2 && (
        <>
        
        </>
      )}
    </div>
  );
};

export default Watchedbox;
