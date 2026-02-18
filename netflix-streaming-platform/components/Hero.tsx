'use client';

import { Video } from '@/types';
import Image from 'next/image';

interface HeroProps {
  video: Video;
}

export default function Hero({ video }: HeroProps) {
  return (
    <div className="relative h-[85vh] md:h-[95vh] w-full">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          className="object-cover brightness-75"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-end md:items-center px-4 md:px-16 pb-32 md:pb-48">
        <div className="max-w-2xl space-y-5 md:space-y-6">
          {/* Netflix Series Badge */}
          {video.featured && (
            <div className="flex items-center gap-2">
              <span className="text-red-600 text-2xl md:text-3xl font-black">N</span>
              <span className="text-gray-300 text-xs md:text-sm font-semibold tracking-widest uppercase">Series</span>
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white drop-shadow-2xl leading-tight">
            {video.title}
          </h1>

          {/* Meta Information */}
          <div className="flex items-center gap-3 md:gap-4 text-sm md:text-base">
            <span className="text-green-400 font-bold text-base md:text-lg">{Math.floor(video.rating * 10)}% Match</span>
            <span className="text-white font-medium">{video.releaseYear}</span>
            <span className="border border-gray-500 text-gray-300 px-2 py-0.5 text-xs">HD</span>
            <span className="border border-gray-500 text-gray-300 px-2 py-0.5 text-xs font-semibold">{video.rating.toFixed(1)}</span>
          </div>

          {/* Description */}
          <p className="text-white text-base md:text-lg lg:text-xl max-w-xl line-clamp-3 font-normal leading-relaxed drop-shadow-lg">
            {video.description}
          </p>

          {/* Genres */}
          <div className="flex items-center gap-2 flex-wrap text-sm md:text-base">
            <span className="text-gray-400">Genres:</span>
            {video.genre.map((genre, index) => (
              <span key={genre} className="text-white">
                {genre}{index < video.genre.length - 1 ? ' •' : ''}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 md:gap-4 pt-2 md:pt-4">
            <button className="flex items-center justify-center gap-2 md:gap-3 bg-white text-black px-6 md:px-10 py-2.5 md:py-3.5 rounded text-base md:text-xl font-bold hover:bg-white/90 transition-all hover:scale-105 shadow-lg">
              <svg className="w-5 h-5 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Play
            </button>
            <button className="flex items-center justify-center gap-2 md:gap-3 bg-gray-600/80 text-white px-6 md:px-10 py-2.5 md:py-3.5 rounded text-base md:text-xl font-bold hover:bg-gray-600/60 transition-all hover:scale-105 backdrop-blur-sm shadow-lg">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              More Info
            </button>
          </div>
        </div>
      </div>

      {/* Fade effect at bottom - more prominent */}
      <div className="absolute bottom-0 left-0 right-0 h-40 md:h-48 bg-gradient-to-t from-black via-black/80 to-transparent" />
    </div>
  );
}
