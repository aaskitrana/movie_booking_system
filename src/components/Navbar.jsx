import React, { useState } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a className="nav-logo" href="/">MovieBook</a>

        <button
          className={`nav-hamburger ${open ? 'open' : ''}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          <li><a href="/">Home</a></li>
          <li><a href="/movies">Movies</a></li>
          <li><a href="/bookings">Bookings</a></li>
          <li><a href="/profile">Profile</a></li>
        </ul>

        <div className={`nav-actions ${open ? 'open' : ''}`}>
          <a className="btn btn-outline" href="/login">Login</a>
          <a className="btn btn-primary" href="/register">Register</a>
        </div>
      </div>
    </nav>
  )
}
