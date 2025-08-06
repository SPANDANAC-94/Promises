import React from 'react'
import { useState,useEffect } from 'react'

function Albums() {
 const [value1,setValue1]=useState([])
   function data1()
   {
      fetch('https://jsonplaceholder.typicode.com/albums')
      .then(ele=>ele.json())
      .then(data=>setValue1(data))
   }
   
  
useEffect(() => {
      data1();
   }, []);
   return(
     <div>
        <>
        {
            value1.map((c)=>
            {
                return <div className='h-auto w-[500px] bg-blue-300'>
              <p className='text-2xl font-bold p-4'>{c.title}</p>
         </div>
        
   
               
            })
        }
        </>
        

    </div>
   )


}

export default Albums