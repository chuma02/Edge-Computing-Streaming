'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SignInForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sign in attempted:', { email, password });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-900 to-black">
      {/* Header with Logo and Get Help */}
      <div className="flex items-center justify-between px-4 md:px-16 py-6">
        <Link href="/" className="text-[#E50914] font-black text-3xl md:text-4xl hover:opacity-80 transition-opacity">
          NETFLIX
        </Link>
        <Link href="#" className="text-gray-400 hover:text-white text-base transition-colors">
          Get Help
        </Link>
      </div>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="w-full max-w-md px-4 md:px-8">
          {/* Description Text */}
          <div className="mb-8 space-y-4">
            <p className="text-white text-[1.35rem] md:text-[1.6875rem] font-black">
              Enter your info to sign in
            </p>
            <p className="text-gray-400 text-lg">
              Or{' '}
              <span className="text-white font-semibold cursor-pointer hover:underline">
                get started with a new account.
              </span>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <input
                type="email"
                placeholder="Email or phone number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#E50914] focus:border-transparent text-base transition-all"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#E50914] focus:border-transparent text-base transition-all"
                required
              />
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full py-3 bg-[#E50914] hover:bg-red-700 text-white font-bold text-lg rounded transition-all hover:shadow-xl mb-4"
            >
              Sign In
            </button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-black/80 text-gray-400">or</span>
              </div>
            </div>

            {/* Sign Up Link */}
            <p className="text-center text-gray-400">
              New to Netflix?{' '}
              <span className="text-white hover:underline cursor-pointer font-semibold">
                Sign up now
              </span>
            </p>
          </form>

          {/* Forgot Password Link */}
          <div className="mt-6 text-center">
            <a href="#" className="text-gray-400 hover:underline text-sm">
              Forgot password?
            </a>
          </div>

          {/* Remember Me */}
          <div className="mt-6">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4 bg-gray-700 border border-gray-600 rounded cursor-pointer"
              />
              <span className="text-gray-400 group-hover:text-gray-300 text-sm">Remember me</span>
            </label>
          </div>

          {/* reCAPTCHA Notice */}
          <div className="mt-8 text-center text-xs text-gray-500 px-4">
            <p className="mb-2">
              This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
              <a href="#" className="text-gray-400 hover:underline">
                Learn more
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
