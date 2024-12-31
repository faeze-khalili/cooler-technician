import './App.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Home from './pages/home/Home'
import RepairForm from './pages/repairForm/RepairForm'
import Login from './components/auth/Login'
import Register from './components/auth/Register'
import OTPVerification from "./components/auth/OTPVerification"
import Dashboard from './pages/dashboard/DashboardHome'
import ProtectedRoute from './components/protectedRoute/ProtectedRoute';



function App() {

  return (
    <>
    <AuthProvider>
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="/repair" element={<RepairForm />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<OTPVerification />} />
        <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
      </Routes>
    </AuthProvider>

    </>
  )
}

export default App
