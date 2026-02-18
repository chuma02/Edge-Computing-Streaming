'use client';

import { useState } from 'react';

export default function LandingHero() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Email submitted:', email);
    // Handle email submission
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Gradient - Black */}

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto pt-16 md:pt-20">
        {/* Main Heading */}
        <h3 className="text-lg md:text-3xl lg:text-4xl font-black text-white mb-4 md:mb-6 leading-tight">
          Unlimited movies, TV<br />shows, and more
        </h3>

        {/* Subheading */}
        <p className="text-lg md:text-2xl text-white mb-3 md:mb-4 font-normal">
          Starts at EUR 8.99. Cancel anytime.
        </p>

        {/* Call to Action */}
        <p className="text-base md:text-xl text-white mb-5 md:mb-6 font-medium">
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center max-w-2xl mx-auto">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full sm:flex-1 px-4 md:px-6 py-3 md:py-4 bg-black/50 border border-gray-500 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-base md:text-lg backdrop-blur-sm"
            required
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-6 md:px-10 py-3 md:py-4 bg-red-600 hover:bg-red-700 text-white text-lg md:text-2xl font-bold rounded transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2 whitespace-nowrap"
          >
            Get Started
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </form>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
