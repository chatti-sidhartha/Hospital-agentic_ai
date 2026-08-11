import React from 'react'
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
        <div className='logo'>
            ❤️ Smart Hospital
        </div>
        <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/queue">Queue</Link></li>
        </ul>
    </nav>
  )
}

export default Navbar