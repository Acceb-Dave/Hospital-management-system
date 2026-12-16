import React from 'react'
import Register from './Register'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Bookappoint from './Book-Appointment'
import Appointments from './Appointments'


const App = () => {
  return (
    <BrowserRouter>
      <header className='header'>
        <nav>
          <Link className="dashboard-link" to="/register">Register</Link>
          <Link className="dashboard-link" to="/appointment">Book Appointment</Link>
          <Link className="dashboard-link" to="/appointments">Appointments</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/appointment" element={<Bookappoint />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="*" element={<Navigate to="/register" replace />} />

        </Routes>
    </BrowserRouter>
  )
}

export default App
