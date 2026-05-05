import React from 'react'

const ErrorMessage = ({message}) => {
  return (
    <div>
        <span>⛔</span>{message}
    </div>
  )
}

export default ErrorMessage