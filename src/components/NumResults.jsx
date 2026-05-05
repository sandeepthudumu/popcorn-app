import React from 'react'

const NumResults = ({movies}) => {
  return (
    <div>
         <p className="text-sm text-gray-300">
        Found <strong className="text-yellow-400">{movies?.length || 0}</strong> results
      </p>
    </div>
  )
}

export default NumResults