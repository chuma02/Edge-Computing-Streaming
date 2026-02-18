'use client';

import { useRef } from 'react';
import { Video } from '@/types';
import Image from 'next/image';

interface RankedVideoRowProps {
  title: string;
  videos: Video[];
}

export default function RankedVideoRow({ title, videos }: RankedVideoRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const scrollAmount = direction === 'left' ? -800 : 800;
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
          className="flex gap-3 md:gap-4 lg:gap-6 overflow-x-scroll scrollbar-hide scroll-smooth pb-8 -mb-8"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videos.map((video, index) => (
            <div
              key={video.id}
              className="relative flex-shrink-0 w-[140px] md:w-[180px] lg:w-[220px] group cursor-pointer"
            >
              {/* Video Poster with Netflix Logo and Ranking */}
              <div className="relative group-hover:scale-105 transition-transform duration-300">
                {/* Poster Image */}
                <div className="relative w-full aspect-[2/3] rounded overflow-hidden shadow-2xl border-2 border-gray-700 group-hover:border-gray-500 transition-colors">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 140px, (max-width: 1024px) 180px, 220px"
                  />
                  
                  {/* Ranking Number Inside - Bottom Left */}
                  <div className="absolute bottom-1 left-1 z-20 pointer-events-none">
                    <svg
                      className="w-[32px] md:w-[40px] lg:w-[48px] h-auto"
                      viewBox="0 0 100 150"
                      fill="none"
                    >
                      {/* Number with stroke */}
                      <text
                        x="50"
                        y="120"
                        fontSize="140"
                        fontWeight="900"
                        fontFamily="Arial Black, sans-serif"
                        textAnchor="middle"
                        fill="rgba(0,0,0,0.9)"
                        stroke="rgba(255,255,255,0.8)"
                        strokeWidth="4"
                      >
                        {index + 1}
                      </text>
                    </svg>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <h3 className="text-white font-bold text-sm md:text-base line-clamp-2">
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-300">⭐ {video.rating}</span>
                        <span className="text-xs text-gray-400">{video.releaseYear}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Netflix Logo Badge */}
                <div className="absolute top-2 right-2 z-30 bg-black/80 backdrop-blur-sm rounded-sm px-1.5 py-1 flex items-center">
                  <span className="text-[#E50914] font-black text-xs md:text-sm" style={{ fontFamily: 'Arial Black, sans-serif' }}>
                    N
                  </span>
                </div>
              </div>
            </div>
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
