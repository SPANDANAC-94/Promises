import React from 'react'
import { useState,useEffect } from 'react';

function Comments() {
    const [value2,setValue2]=useState([])
     function data2()
     {
        fetch('https://jsonplaceholder.typicode.com/comments')
        .then(ele=>ele.json())
        .then(data=>setValue2(data))
     }
    
     useEffect(() => {
          data2();
       }, []);
  return (
      <div>
        <>
        {
            value2.map((d)=>
            {
                return <div className='h-auto w-[500px] bg-blue-300'>
              <p className='text-2xl font-bold p-4'>{d.name}</p>
         </div>
        
   
               
            })
        }
        </>
        

    </div>
  
  )
}

export default Comments