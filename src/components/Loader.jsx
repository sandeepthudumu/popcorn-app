import React from 'react';

const Loader = () => (
  <div role="status" className="flex items-center justify-center p-4">
    <div
      className="inline-block h-8 w-8 animate-spin rounded-full
                 border-4 border-solid border-current border-r-transparent
                 text-blue-600"
    >
      <span className="sr-only">Loading...</span>
    </div>
  </div>
);

export default Loader;
