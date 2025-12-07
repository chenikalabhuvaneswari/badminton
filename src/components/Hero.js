import React from 'react';
import { badmintion, GIF2 } from '../utilities/constants';

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center">
      
      {/* Background GIF with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={GIF2}
          alt="Badminton Background"
          className="w-full h-full object-cover  blur-sm "
        />
        {/* Gradient Overlays for Better Look */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50"></div>
        
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 opacity-10" 
             style={{backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 20px)'}}>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-20 w-full">
        <div className="grid grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Content */}
          <div className="text-white">
            <h1 className="pt-12 text-3xl font-bold mb-2 leading-tight">
              Master Badminton with Expert Coaching
            </h1>
            
            <p className="text-xl mb-8 text-gray-200">
              Join India's premier badminton club with world-class facilities, 
              professional trainers, and a community of passionate players.
            </p>

            {/* Features List */}
            <div className="space-y-2 mb-8">
              <div className="flex items-center gap-3">
                <span className="text-2xl">✓</span>
                <span className="text-lg">Professional Coaching</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">✓</span>
                <span className="text-lg">World-Class Facilities</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">✓</span>
                <span className="text-lg">All Skill Levels Welcome</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition duration-300 transform hover:scale-105">
                Start Free Trial
              </button>
              <button className="bg-white hover:bg-gray-100 text-blue-900 px-8 py-4 rounded-lg text-lg font-semibold transition duration-300 transform hover:scale-105">
                View Programs
              </button>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="flex justify-center">
            <div className="relative">
              <img 
                src={badmintion}
                alt="Badminton Player"
                className="rounded-2xl  h-90 w-40 shadow-2xl  max-w-md transform hover:scale-105 transition duration-300"
              />
        
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

export default Hero;