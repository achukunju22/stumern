import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { Route, Routes } from 'react-router-dom'
import NavBar from './component/Navbar'
import View from './component/View'
import Add from './component/Add'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <NavBar/>
    <Routes>
      <Route path='/' element={<View/>}/>
      <Route path='/add' element={<Add/>}/>
    </Routes>
    </>
  )
}

export default App
