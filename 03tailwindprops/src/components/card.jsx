import React from 'react'


function Card(props) {
  console.log(props.userName);
    return (
    <>
     
<div className="bg-white">
  
      <h1>{props.userName}</h1>
        <img src="src\narsale.JPG" className="z-0 h-full rounded-md object-cover"/>
        
      
</div>

    </>
  )
}

export default Card