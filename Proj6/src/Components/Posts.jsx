import React, { useState,useEffect } from 'react'

function Posts() {
const [value,setValue]=useState([])
 function data()
 {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(ele=>ele.json())
    .then(data=>setValue(data))
 }

 useEffect(() => {
      data();
   }, []);
 return(
    <div>
        <>
        {
            value.map((b)=>
            {
                return <div className='h-auto w-[500px] bg-blue-300'>
              <p className='text-2xl font-bold p-4'>{b.title}</p>
         </div>
        
   
               
            })
        }
        </>
        

    </div>
 )   
}

export default Posts