import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Signup from './components/Signup'
import Login from './components/Login'
import Admin from './components/Admin'
import Dashboard from './components/Dashboard'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  )
}

export default App