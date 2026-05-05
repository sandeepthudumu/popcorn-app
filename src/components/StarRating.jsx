import React from 'react'
import { useState } from 'react';
import Star from './Star';


const StarRating = ({
  maxRating=5,
  size=48,
  message=[],
  defaultrating=0,
  className="",
onsetRating
}) => {
  const containerStyle={
    display:"flex",alignItems:"center",gap:"16px"
  }
  const starContainerStyle={
display:"flex",gap:"4px"
  }
  const textstyle={
    lineHeight:"1",
    margin:"0"
  }
   const [rating, setRating] = useState(defaultrating);
   const [temRating,setTemRating]=useState(0)

   function handlerating(rating){
    setRating(rating)
    onsetRating(rating)
   }
return (
    <div style={containerStyle} className={className}>
      <div style={starContainerStyle}>
        {Array.from({ length: maxRating ,initially:0}, (_, i) => (
          <Star 
          key={i}
          filled={temRating ? temRating >=i+1:rating >=i+1}
          onClick={() => handlerating(i + 1)}
        onHoverIn={()=>setTemRating(i+1)}
        onHoverout={()=>setTemRating(0)}
           />
        ))}
      </div>
      <p style={textstyle}>
        {message.length === maxRating ?message[temRating ?temRating -1 :rating -1]:temRating ||rating ||  ""}</p>
    </div>
  );
};

export default StarRating;