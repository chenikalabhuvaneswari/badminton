import React from 'react';
import { NAVLOGO } from '../utilities/constants';

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-blue-500 shadow-md z-50">
      <div className="max-w-9xl mx-auto px-8 py-4">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div>
            <img src= {NAVLOGO} alt="Badminton Club Logo" className="h-15 w-14 rounded-lg inline-block mr-2 "/>
          </div>

          {/* Navigation Links */}
          <div className="flex gap-8">
            <a 
              href="#home" 
              className="text-white text-xl hover:text-blue-900 transition duration-300"
            >
              Home
            </a>
            <a 
              href="#programs" 
              className="text-white text-xl hover:text-blue-900 transition duration-300"
            >
              Programs
            </a>
            <a 
              href="#pricing" 
              className="text-white text-xl hover:text-blue-900 transition duration-300"
            >
              Pricing
            </a>
            <a 
              href="#contact" 
              className="text-white text-xl hover:text-blue-900 transition duration-300"
            >
              Contact
            </a>
          </div>

          {/* CTA Button */}
          <button className="bg-blue-900 text-xl text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition duration-300">
            Join Now
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;