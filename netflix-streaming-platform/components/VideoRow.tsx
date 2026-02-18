'use client';

import { useRef } from 'react';
import { Video } from '@/types';
import VideoCard from './VideoCard';

interface VideoRowProps {
  title: string;
  videos: Video[];
}

export default function VideoRow({ title, videos }: VideoRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const scrollAmount = direction === 'left' ? -1200 : 1200;
      rowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-3 px-4 md:px-16">
      {/* Title */}
      <h2 className="text-white text-lg md:text-2xl font-bold hover:text-gray-300 transition-colors cursor-pointer">
        {title}
      </h2>

      {/* Video Row */}
      <div className="relative group/row">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-40 w-12 md:w-16 bg-black/50 backdrop-blur-sm opacity-0 group-hover/row:opacity-100 transition-all flex items-center justify-center hover:bg-black/70"
          aria-label="Scroll left"
        >
          <svg className="w-10 h-10 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>

        {/* Videos Container */}
        <div
          ref={rowRef}
          className="flex gap-2 md:gap-3 overflow-x-scroll scrollbar-hide scroll-smooth pb-8 -mb-8"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-40 w-12 md:w-16 bg-black/50 backdrop-blur-sm opacity-0 group-hover/row:opacity-100 transition-all flex items-center justify-center hover:bg-black/70"
          aria-label="Scroll right"
        >
          <svg className="w-10 h-10 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
