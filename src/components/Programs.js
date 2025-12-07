import React from 'react';
import { PROGRAMS } from '../utilities/constants';

function Programs() {
    const programs = PROGRAMS;

  return (
    <section className=" bg-white relative overflow-hidden">
    
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-6">
          <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            OUR PROGRAMS
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Choose Your Path to Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select the perfect program tailored to your skill level and goals. 
            All programs include access to our premium facilities.
          </p>
        </div>  

        {/* Programs Grid */}
        <div className="grid grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div 
              key={index}
              className={`relative bg-white rounded-3xl overflow-hidden transition-all duration-300 border-2 ${
                program.popular 
                  ? 'border-blue-500 shadow-2xl transform scale-105' 
                  : 'border-gray-200 shadow-lg hover:shadow-2xl hover:-translate-y-2'
              }`}
            >
              
              {/* Badge */}
              {program.badge && (
                <div className={`absolute top-6 right-6 ${program.badgeColor} text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg`}>
                  {program.badge}
                </div>
              )}

              {/* Card Content */}
              <div className="p-8">
                
                {/* Level Badge */}
                <div className={`inline-block bg-gradient-to-r ${program.color} text-white px-4 py-1 rounded-full text-sm font-semibold mb-4`}>
                  {program.level}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {program.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {program.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-end gap-2">
                    <span className="text-5xl font-bold text-gray-900">{program.price}</span>
                    <span className="text-gray-500 mb-2">/ {program.duration}</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 my-6"></div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className={`w-full bg-gradient-to-r ${program.color} text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${
                  program.popular ? 'shadow-lg' : ''
                }`}>
                  Enroll Now
                </button>

              </div>

            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-12 border border-blue-100">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Not Sure Which Program to Choose?
          </h3>
          <p className="text-gray-600 mb-6 text-lg max-w-2xl mx-auto">
            Book a free trial session and our coaches will help you find the perfect program 
            based on your current skill level and goals.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg">
              Book Free Trial
            </button>
            <button className="bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105">
              Contact Coach
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Programs;