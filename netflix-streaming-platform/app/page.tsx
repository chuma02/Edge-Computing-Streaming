import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import LandingHero from '@/components/LandingHero';
import ReasonsToJoin from '@/components/ReasonsToJoin';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import PerformanceMonitor from '@/components/PerformanceMonitor';
import { 
  TrendingVideos
} from '@/components/StreamingComponents';
import {
  VideoRowSkeleton
} from '@/components/Loading';

export default function Home() {
  return (
    <div 
      className="min-h-screen bg-black relative"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1533613220915-121e63e19eac?w=1200&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/60 z-0" />
      
      {/* Content wrapper */}
      <div className="relative z-10">
        <Navbar />
      
      {/* Landing Hero Section */}
      <LandingHero />

      {/* Video Rows with Progressive Loading */}
      <div className="space-y-8 md:space-y-12 pb-16 relative z-10">
        {/* Trending Videos - Loads First */}
        <Suspense fallback={<VideoRowSkeleton />}>
          <TrendingVideos />
        </Suspense>

        {/* Reasons to Join Section */}
        <ReasonsToJoin />

        {/* FAQ Section */}
        <FAQ />

        {/* Edge Computing & Performance Monitoring */}
        <div className="px-4 md:px-8 lg:px-12 space-y-6">
          {/* Performance Monitor - Shows global metrics and edge optimization */}
          <Suspense fallback={<div className="bg-black border border-gray-800 rounded-lg p-6 h-48 animate-pulse" />}>
            <PerformanceMonitor />
          </Suspense>
          

        </div>
      </div>

      </div>

      <Footer />
    </div>
  );
}
