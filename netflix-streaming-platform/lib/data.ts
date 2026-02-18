import { Video } from '@/types';

// Mock Netflix-style video content
export const mockVideos: Video[] = [
  {
    id: '1',
    title: 'Stranger Things',
    description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
    thumbnail: 'https://images.unsplash.com/photo-1574267432644-f610f1f6b5c0?w=800&h=450&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: 3420,
    category: 'trending',
    genre: ['Sci-Fi', 'Horror', 'Drama'],
    releaseYear: 2016,
    rating: 8.7,
    featured: true,
  },
  {
    id: '2',
    title: 'The Crown',
    description: 'Follows the political rivalries and romance of Queen Elizabeth II\'s reign and the events that shaped the second half of the 20th century.',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=450&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    duration: 3600,
    category: 'trending',
    genre: ['Drama', 'Historical', 'Biography'],
    releaseYear: 2016,
    rating: 8.6,
    featured: false,
  },
  {
    id: '3',
    title: 'Wednesday',
    description: 'Follows Wednesday Addams\' years as a student at Nevermore Academy, where she tries to master her emerging psychic ability.',
    thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=450&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    duration: 2880,
    category: 'trending',
    genre: ['Comedy', 'Horror', 'Mystery'],
    releaseYear: 2022,
    rating: 8.2,
    featured: true,
  },
  {
    id: '4',
    title: 'Breaking Bad',
    description: 'A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student.',
    thumbnail: 'https://images.unsplash.com/photo-1574267432644-f610f1f6b5c0?w=800&h=450&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    duration: 2940,
    category: 'trending',
    genre: ['Crime', 'Drama', 'Thriller'],
    releaseYear: 2008,
    rating: 9.5,
    featured: false,
  },
  {
    id: '5',
    title: 'Money Heist',
    description: 'An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain.',
    thumbnail: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800&h=450&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    duration: 4200,
    category: 'trending',
    genre: ['Action', 'Crime', 'Mystery'],
    releaseYear: 2017,
    rating: 8.2,
    featured: false,
  },
  {
    id: '6',
    title: 'The Witcher',
    description: 'Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.',
    thumbnail: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800&h=450&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    duration: 3600,
    category: 'trending',
    genre: ['Action', 'Adventure', 'Fantasy'],
    releaseYear: 2019,
    rating: 8.0,
    featured: true,
  },
  {
    id: '7',
    title: 'Black Mirror',
    description: 'An anthology series exploring a twisted, high-tech multiverse where humanity\'s greatest innovations and darkest instincts collide.',
    thumbnail: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=800&h=450&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    duration: 3000,
    category: 'trending',
    genre: ['Drama', 'Sci-Fi', 'Thriller'],
    releaseYear: 2011,
    rating: 8.7,
    featured: false,
  },
  {
    id: '8',
    title: 'Squid Game',
    description: 'Hundreds of cash-strapped contestants accept an invitation to compete in children\'s games for a tempting prize, but the stakes are deadly.',
    thumbnail: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&h=450&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    duration: 3240,
    category: 'trending',
    genre: ['Action', 'Drama', 'Mystery'],
    releaseYear: 2021,
    rating: 8.0,
    featured: true,
  },
  {
    id: '9',
    title: 'Dark',
    description: 'A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families.',
    thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=450&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    duration: 3600,
    category: 'trending',
    genre: ['Crime', 'Drama', 'Mystery'],
    releaseYear: 2017,
    rating: 8.8,
    featured: false,
  },
  {
    id: '10',
    title: 'Narcos',
    description: 'A chronicled look at the criminal exploits of Colombian drug lord Pablo Escobar, as well as the many other drug kingpins who plagued the country.',
    thumbnail: 'https://images.unsplash.com/photo-1574267432644-f610f1f6b5c0?w=800&h=450&fit=crop&q=70',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    duration: 2880,
    category: 'trending',
    genre: ['Biography', 'Crime', 'Drama'],
    releaseYear: 2015,
    rating: 8.8,
    featured: false,
  },
  {
    id: '11',
    title: 'Ozark',
    description: 'A financial advisor drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss.',
    thumbnail: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=800&h=450&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
    duration: 3600,
    category: 'new',
    genre: ['Crime', 'Drama', 'Thriller'],
    releaseYear: 2017,
    rating: 8.5,
    featured: false,
  },
  {
    id: '12',
    title: 'Shadow and Bone',
    description: 'Dark forces conspire against orphan mapmaker Alina Starkov when she unleashes an extraordinary power that could change the fate of her war-torn world.',
    thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&h=450&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    duration: 3240,
    category: 'new',
    genre: ['Action', 'Adventure', 'Drama'],
    releaseYear: 2021,
    rating: 7.6,
    featured: true,
  },
];

// Filter videos by category
export const getVideosByCategory = (category: string): Video[] => {
  if (category === 'all') return mockVideos;
  return mockVideos.filter(video => video.category === category);
};

// Get featured videos
export const getFeaturedVideos = (): Video[] => {
  return mockVideos.filter(video => video.featured);
};

// Get video by ID  
export const getVideoById = (id: string): Video | undefined => {
  return mockVideos.find(video => video.id === id);
};

// Simulate delay for streaming
export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Format duration to hours and minutes
export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
};
