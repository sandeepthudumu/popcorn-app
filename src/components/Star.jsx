import React from 'react'
import { FaStar } from 'react-icons/fa';
const Star = ({filled,onClick,onHoverIn,onHoverout}) => {
  return (
    <div>
        <FaStar 
        onClick={onClick}
       color={filled ?"red":"orange"}
        //condition ? expressionIfTrue : expressionIfFalse;
     onMouseEnter={onHoverIn}
     onMouseLeave={onHoverout}

       style={{cursor:"pointer"}}
        />
    </div>
  )
}

export default Star