'use client';

import { useState } from 'react';

export default function Footer() {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  return (
    <footer className="px-4 md:px-16 py-12 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Contact Section */}
        <div className="mb-8">
          <p className="text-gray-400 text-sm hover:text-gray-300 cursor-pointer transition-colors">
            Have questions?{' '}
            <a href="tel:+2348030907817" className="text-gray-400 hover:text-gray-300">
              Call +2348030907817 (toll-free)
            </a>
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 text-sm">
          {/* Column 1 */}
          <div className="space-y-4">
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Frequently asked questions</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Service Center</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Account</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Press Center</a>
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Investors</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Job Exchange</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Use gift cards</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Buy gift cards</a>
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Ways to see</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Terms of Use</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Cookie Preferences</a>
          </div>

          {/* Column 4 */}
          <div className="space-y-4">
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Company Information</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Contact Us</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Speed Test</a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors block">Legal Guarantee</a>
          </div>
        </div>

        {/* Additional Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 text-sm">
          <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors">Legal Notices</a>
          <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors">Only on Netflix</a>
          <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors">Ad options</a>
        </div>

        {/* Language & Copyright */}
        <div className="pt-8 border-t border-gray-700 space-y-4">
          <div className="relative inline-block mb-4">
            <button
              onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
              onBlur={() => setTimeout(() => setShowLanguageDropdown(false), 200)}
              className="flex items-center gap-2 px-4 py-2 bg-transparent border border-gray-600 hover:border-gray-400 rounded text-gray-400 hover:text-gray-300 text-sm transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              <span>Select Language</span>
            </button>

            {showLanguageDropdown && (
              <div className="absolute top-full mt-2 left-0 bg-black border border-gray-600 rounded w-48 z-50">
                {['English', 'Portuguese'].map((language) => (
                  <button
                    key={language}
                    onClick={() => {
                      setSelectedLanguage(language);
                      setShowLanguageDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                      selectedLanguage === language
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-400 hover:bg-gray-900 hover:text-white'
                    }`}
                  >
                    {language}
                  </button>
                ))}
              </div>
            )}
          </div>

          <p className="text-gray-600 text-xs">
            Netflix UK
          </p>

          <p className="text-gray-600 text-xs max-w-2xl">
            This page is protected by the Google reCAPTCHA service to ensure that it is not a robot.{' '}
            <a href="#" className="text-gray-500 hover:text-gray-400 underline">More information</a>.
          </p>

          <p className="text-gray-600 text-xs pt-4">
            © 2026 Netflix - All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
