import React, { useEffect, useState } from 'react'

function Cards() {
    const [data,setData]=useState([])
     function fetchData()
     {
        fetch('https://jsonplaceholder.typicode.com/comments')
        .then(ele=>ele.json())
        .then(data1=>setData(data1))
     }
   useEffect(() => {
     fetchData()
  }, []);

    
  return (
    <>
    {
       data.map((e) =>{
         return <div className='h-auto w-[500px] bg-blue-500'>
        <p className='text-2xl font-bold p-4'>Lorem ipsum dolor sit amet consectetur
             adipisicing elit. Placeat, nostrum maiores 
             repudiandae saepe cumque ea amet quaerat 
             expedita dolore voluptate sapiente consequatur fugit rem quae 
             laboriosam dicta quisquam praesentium magnam.</p>
             <p>{e.name}</p>
         </div>
       })
    }
    </>
     
     
    
  )

}

export default Cards