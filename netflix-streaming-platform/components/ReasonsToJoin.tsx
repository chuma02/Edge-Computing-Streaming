'use client';

export default function ReasonsToJoin() {
  const reasons = [
    {
      id: 1,
      title: 'Enjoy on your TV',
      description: 'Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.',
      icon: (
        <svg className="w-12 h-12 md:w-16 md:h-16" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H3V4h18v12z" />
        </svg>
      ),
    },
    {
      id: 2,
      title: 'Downloads',
      description: 'Save your favorites easily and always have something to watch.',
      icon: (
        <svg className="w-12 h-12 md:w-16 md:h-16" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
        </svg>
      ),
    },
    {
      id: 3,
      title: 'Watch everywhere',
      description: 'Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.',
      icon: (
        <svg className="w-12 h-12 md:w-16 md:h-16" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
        </svg>
      ),
    },
    {
      id: 4,
      title: 'Create profiles for kids',
      description: 'Send kids on adventures with their favorite characters in a space made just for them — free with your membership.',
      icon: (
        <svg className="w-12 h-12 md:w-16 md:h-16" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-black px-4 md:px-16 py-12 md:py-20 relative z-10">
      {/* Section Title */}
      <div className="max-w-6xl mx-auto mb-12 md:mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-2">
          More Reasons to Join
        </h2>
        <p className="text-lg text-gray-400">
          Get even more value with a Netflix membership.
        </p>
      </div>

      {/* Reasons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
        {reasons.map((reason) => (
          <div
            key={reason.id}
            className="bg-gradient-to-br from-gray-900 to-black border border-gray-700 hover:border-gray-500 rounded-lg p-6 md:p-8 transition-all hover:shadow-2xl group cursor-pointer"
          >
            {/* Icon */}
            <div className="text-[#E50914] mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
              {reason.icon}
            </div>

            {/* Title */}
            <h3 className="text-lg md:text-xl font-bold text-white mb-3">
              {reason.title}
            </h3>

            {/* Description */}
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              {reason.description}
            </p>

            {/* Accent Line */}
            <div className="mt-6 h-1 w-0 bg-gradient-to-r from-[#E50914] to-transparent group-hover:w-full transition-all duration-500"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
