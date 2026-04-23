import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Add from './component/Add'
import Topbar from './component/Topbar'
import Home from './component/Home'
import { Route, Routes } from 'react-router-dom'
import Edit from './component/Edit'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <Add/> */}
     <Topbar/>
    {/*<Home/>*/}
      <Routes>
      <Route path="/"element={<Home/>}/>
      <Route path="/add"element={<Add/>}/>
      <Route path="/edit"element={<Edit/>}/>
      
      </Routes>

    
    </>
  )
}

export default App
