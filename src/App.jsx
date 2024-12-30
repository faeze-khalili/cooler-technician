import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Navbar from './components/navbar/Navbar'
import RepairForm from './pages/repairForm/RepairForm'
import Login from './pages/login/Login'
import Signup from './pages/signup/Signup'
import Dashboard from './pages/dashboard/DashboardHome'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <Navbar />
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="/repair" element={<RepairForm />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>
    </>
  )
}

export default App
