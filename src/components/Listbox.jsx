import React, { useState } from 'react'


const Box = ({children}) => {
   
       const [isOpen, setIsOpen] = useState(true);
  return (
    <div>
        <div className="bg-white rounded-xl shadow-lg p-4">
        <button
          className="mb-4 px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? '–' : '+'}
        </button>

        {isOpen && children}
      </div>
    </div>
  )
}

export default Box