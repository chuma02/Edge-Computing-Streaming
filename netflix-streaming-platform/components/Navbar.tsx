'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages = [
    'English',
    'Español',
    'Français',
    'Deutsch',
    '日本語',
    '한국어',
    '中文',
    'Português',
    'Italiano',
    'हिन्दी'
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-black' : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-16 py-4 md:py-6">
        {/* Logo - Left Side */}
        <Link href="/" className="text-red-600 text-3xl md:text-5xl font-black tracking-tighter hover:text-red-500 transition-colors">
          NETFLIX
        </Link>

        {/* Right Side - Language Selector & Sign In */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Language Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
              onBlur={() => setTimeout(() => setShowLanguageDropdown(false), 200)}
              className="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-black/50 border border-gray-600 hover:border-white rounded transition-all text-white text-sm md:text-base"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              <span className="hidden sm:inline">{selectedLanguage}</span>
              <svg className={`w-4 h-4 transition-transform ${showLanguageDropdown ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 10l5 5 5-5z" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {showLanguageDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-black/95 border border-gray-700 rounded shadow-2xl max-h-80 overflow-y-auto">
                {languages.map((language) => (
                  <button
                    key={language}
                    onClick={() => {
                      setSelectedLanguage(language);
                      setShowLanguageDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                      selectedLanguage === language
                        ? 'bg-red-600 text-white'
                        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    {language}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sign In Button */}
          <Link
            href="/signin"
            className="px-4 md:px-6 py-1.5 md:py-2 bg-red-600 hover:bg-red-700 text-white text-sm md:text-base font-semibold rounded transition-all hover:scale-105 shadow-lg"
          >
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
}
