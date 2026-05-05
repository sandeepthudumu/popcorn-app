import React, { useEffect } from 'react'

const Usekey = (key,action) => {
    useEffect(()=>{
        function callback(e){
            if(e.code.toLowerCase() === key.toLowerCase() ){
            action();
            }
            
        }
        document.addEventListener("keydown",callback);
        return function(){
            document.removeEventListener("keydown",callback)
        }
    },[action,key])
  return (
    <div>
        
    </div>
  )
}

export default Usekey