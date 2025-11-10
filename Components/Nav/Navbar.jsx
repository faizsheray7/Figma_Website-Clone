import React, { useState } from "react";
import { FiSearch, FiHeart, FiShoppingCart, FiUser, FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

import logoImg from "../../assets/logo.png"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // ✅ toggle state for mobile menu

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 md:px-10 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold">Exclusive</h1>

        {/* Search Bar (hidden on small screens) */}

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm text-gray-800 hover:text-red-500">Home</Link>
          <Link to="/Contact" className="text-sm text-gray-800 hover:text-red-500">Contact</Link>
          <Link to="/About" className="text-sm text-gray-800 hover:text-red-500">About</Link>
          <Link to="/Signup" className="text-sm text-gray-800 hover:text-red-500">Sign Up</Link>
        </ul>

        <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-md">
          <input
            type="text"
            placeholder="What are you looking for?"
            className="bg-transparent outline-none text-sm w-56"
          />
          <FiSearch className="text-gray-600 cursor-pointer" />
        </div>
        {/* Right Side Icons (desktop only) */}
        <div className="hidden md:flex items-center space-x-4">
          <FiHeart className="text-gray-700 text-xl cursor-pointer hover:text-red-500" />
          <FiShoppingCart className="text-gray-700 text-xl cursor-pointer hover:text-red-500" />
           <Link to="/Account">
            <FiUser className="text-gray-700 text-xl cursor-pointer hover:text-red-500" />
          </Link>
        </div>

        {/* Hamburger Icon (mobile only) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-gray-700 focus:outline-none"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-inner">
          {/* Search (mobile version) */}
          <div className="flex items-center bg-gray-100 mx-4 my-3 px-3 py-2 rounded-md">
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-sm w-full"
            />
            <FiSearch className="text-gray-600 cursor-pointer" />
          </div>

          {/* Nav Links */}
          <ul className="flex flex-col items-center space-y-4 py-4 border-t">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="text-gray-800 text-base hover:text-red-500"
            >
              Home
            </Link>
            <Link
              to="/Contact"
              onClick={() => setIsOpen(false)}
              className="text-gray-800 text-base hover:text-red-500"
            >
              Contact
            </Link>
            <Link
              to="/About"
              onClick={() => setIsOpen(false)}
              className="text-gray-800 text-base hover:text-red-500"
            >
              About
            </Link>
            <Link
              to="/Signup"
              onClick={() => setIsOpen(false)}
              className="text-gray-800 text-base hover:text-red-500"
            >
              Sign Up
            </Link>
          </ul>

          {/* Mobile Icons */}
          <div className="flex justify-center space-x-6 pb-4">
            <FiHeart className="text-gray-700 text-xl cursor-pointer hover:text-red-500" />
            <FiShoppingCart className="text-gray-700 text-xl cursor-pointer hover:text-red-500" />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
