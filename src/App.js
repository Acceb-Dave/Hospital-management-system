import React, { useState } from 'react'
import Register from './Register'
import logo from './Screenshot 2026-12-16 at 11.23.05.png'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import Bookappoint from './Book-Appointment'
import Appointments from './Appointments'


const App = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <BrowserRouter>
      <header className='header'>
        <div className='logo'>
          <img src={logo} alt="Wellspring Health Center logo" />
        </div>
        <div className="brand-name">
          Wellspring
          <span>Health Center</span>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'nav-open' : ''}>
          <Link className="dashboard-link" to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
          <Link className="dashboard-link" to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
          <Link className="dashboard-link" to="/appointment" onClick={() => setMenuOpen(false)}>Book Appointment</Link>
          <Link className="dashboard-link" to="/appointments" onClick={() => setMenuOpen(false)}>Appointments</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/appointment" element={<Bookappoint />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="*" element={<Navigate to="/register" replace />} />

        </Routes>
    </BrowserRouter>
  )
}

export default App
