import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import {BrowserRouter as Router,Routes,Route} from 'react-router'
import Posts from './Components/Posts'
import Comments from './Components/Comments'
import Albums from './Components/Albums'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <Router>
         <Routes>
           <Route path='/' element={<Navbar/>}/>
           <Route path='/postsOfuser' element={<Posts/>}/>
          <Route path='/Comments'element={<Comments/>}/>
           <Route path='/Albums'element={<Albums/>}/>
         </Routes>
       </Router>
        {/* <Navbar/> */}
    </>
  )
}  

export default App
