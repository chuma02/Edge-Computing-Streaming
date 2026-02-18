// Video content types
export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  duration: number;
  category: string;
  genre: string[];
  releaseYear: number;
  rating: number;
  featured: boolean;
}

// User location and geolocation types
export interface UserLocation {
  country: string;
  region: string;
  city: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

// Performance metrics types
export interface PerformanceMetrics {
  responseTime: number;
  edgeLocation: string;
  cacheStatus: 'HIT' | 'MISS' | 'BYPASS';
  timestamp: number;
}

// Streaming event types
export interface StreamingEvent {
  type: 'view_count' | 'trending' | 'recommendation' | 'performance';
  data: any;
  timestamp: number;
}

// Edge response types
export interface EdgeResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  metrics?: PerformanceMetrics;
}
