import React, { useState } from 'react';


const Navbar = ({children}) => {


  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
{children}
    </nav>
  );
};

export default Navbar;
