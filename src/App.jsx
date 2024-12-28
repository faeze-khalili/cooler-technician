import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Navbar from './components/navbar/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <Navbar />
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="" element={<Home />} />
        <Route path="" element={<Home />} />
        <Route path="" element={<Home />} />
      </Routes>
    </>
  )
}

export default App
