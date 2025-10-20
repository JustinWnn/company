"use client";

import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-10">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <div>
            <Link href="/" className="text-2xl font-bold text-yellow-500 hover:text-yellow-600">
              Los Pollos Hermanos
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-600 hover:text-yellow-500 transition-colors duration-300">Home</Link>
            <Link href="#about" className="text-gray-600 hover:text-yellow-500 transition-colors duration-300">About</Link>
            <Link href="#services" className="text-gray-600 hover:text-yellow-500 transition-colors duration-300">Our Services</Link>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gray-600 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4">
            <Link href="/" className="block py-2 px-4 text-sm text-gray-600 hover:bg-yellow-100" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="#about" className="block py-2 px-4 text-sm text-gray-600 hover:bg-yellow-100" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="#services" className="block py-2 px-4 text-sm text-gray-600 hover:bg-yellow-100" onClick={() => setIsOpen(false)}>Our Services</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;