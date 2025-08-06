import React from 'react'
import Posts from './Posts'
import { Link } from 'react-router'
function Navbar() {
  return (
       <div className=' h-[50px] bg-blue-300'>
        <div className='list-none flex justify-between'>
          <Link to='/postsOfuser'><li >Posts</li></Link>
            <Link to='/Comments'><li>Comments</li></Link> 
            <Link to='/Albums'><li>Albums</li></Link>
        </div>
        
        {/* <Posts/> */}
       </div>
  )
}

export default Navbar