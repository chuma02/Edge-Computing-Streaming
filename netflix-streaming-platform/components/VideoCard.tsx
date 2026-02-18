'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Video } from '@/types';

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative min-w-[150px] md:min-w-[250px] lg:min-w-[300px] cursor-pointer transition-all duration-300 ease-out group hover:z-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-md overflow-hidden shadow-lg">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          className={`object-cover transition-all duration-300 ${
            isHovered ? 'scale-125 brightness-110' : 'scale-100'
          }`}
        />
        
        {/* Play icon overlay on hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors">
              <svg className="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Info Card - Shows on hover with scale effect */}
      {isHovered && (
        <div className="absolute top-full left-0 right-0 mt-0 bg-zinc-900 rounded-b-md shadow-2xl p-4 transform scale-100 origin-top animate-in fade-in slide-in-from-top-2 duration-200">
          <h3 className="text-white font-bold text-base mb-2 line-clamp-1">
            {video.title}
          </h3>
          
          {/* Action Buttons Row */}
          <div className="flex items-center gap-2 mb-3">
            <button className="flex items-center justify-center w-9 h-9 bg-white rounded-full hover:bg-gray-200 transition-colors">
              <svg className="w-5 h-5 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
            <button className="flex items-center justify-center w-9 h-9 border-2 border-gray-500 rounded-full hover:border-white transition-colors group/btn">
              <svg className="w-5 h-5 text-gray-400 group-hover/btn:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
            <button className="flex items-center justify-center w-9 h-9 border-2 border-gray-500 rounded-full hover:border-white transition-colors group/btn">
              <svg className="w-5 h-5 text-gray-400 group-hover/btn:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </button>
            <button className="ml-auto flex items-center justify-center w-9 h-9 border-2 border-gray-500 rounded-full hover:border-white transition-colors group/btn">
              <svg className="w-5 h-5 text-gray-400 group-hover/btn:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Meta Info */}
          <div className="flex items-center gap-2 mb-2 text-xs">
            <span className="text-green-400 font-bold">
              {Math.floor(video.rating * 10)}% Match
            </span>
            <span className="border border-gray-600 text-gray-400 px-1.5 py-0.5">HD</span>
            <span className="text-gray-400">{video.releaseYear}</span>
          </div>

          {/* Genres */}
          <div className="flex gap-1.5 flex-wrap">
            {video.genre.slice(0, 3).map((genre, index) => (
              <span key={genre} className="text-xs text-gray-400">
                {genre}
                {index < Math.min(video.genre.length, 3) - 1 && <span className="ml-1.5">•</span>}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
