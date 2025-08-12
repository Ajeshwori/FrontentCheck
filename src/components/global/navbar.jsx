import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="flex items-center h-16 mx-auto px-4 max-w-[1100px]">
      {/* Left - Logo */}
      <div className="flex-1">
        <Link to="/" className="text-xl font-bold">Logo</Link>
      </div>

      {/* Right - Menu */}
      <div className="flex-[1.5] flex justify-between items-center">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact Us</Link>
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/register">
          <button className="bg-blue-500 text-white px-8 py-2 font-semibold rounded-sm">
            Sign-up
          </button>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
