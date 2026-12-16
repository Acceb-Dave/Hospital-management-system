import React from 'react'
import Register from './Register'
import image1 from './abstract-wings-cross-healthcare-icon_1034893-5577.avif'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import Bookappoint from './Book-Appointment'
import Appointments from './Appointments'


const App = () => {
  return (
    <BrowserRouter>
      <header className='header'>
        <div className='logo'>
          <img src={image1} alt="CarePoint health logo" />
        </div>
        <nav>
          <Link className="dashboard-link" to="/dashboard">Dashboard</Link>
          <Link className="dashboard-link" to="/register">Register</Link>
          <Link className="dashboard-link" to="/appointment">Book Appointment</Link>
          <Link className="dashboard-link" to="/appointments">Appointments</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/appointment" element={<Bookappoint />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="*" element={<Navigate to="/register" replace />} />

        </Routes>
    </BrowserRouter>
  )
}

export default App
