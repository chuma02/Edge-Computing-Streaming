// Edge computing utilities

export const EDGE_REGIONS = {
  'US-EAST': { name: 'US East', coordinates: { lat: 40.7128, lng: -74.006 } },
  'US-WEST': { name: 'US West', coordinates: { lat: 37.7749, lng: -122.4194 } },
  'EU-WEST': { name: 'EU West', coordinates: { lat: 51.5074, lng: -0.1278 } },
  'ASIA-PACIFIC': { name: 'Asia Pacific', coordinates: { lat: 1.3521, lng: 103.8198 } },
  'SOUTH-AMERICA': { name: 'South America', coordinates: { lat: -23.5505, lng: -46.6333 } },
};

// Get edge location based on user's geographic location
export const getEdgeLocation = (latitude: number, longitude: number): string => {
  // Simple distance calculation to find nearest edge location
  let nearestRegion = 'US-EAST';
  let minDistance = Infinity;

  Object.entries(EDGE_REGIONS).forEach(([key, region]) => {
    const distance = Math.sqrt(
      Math.pow(region.coordinates.lat - latitude, 2) +
      Math.pow(region.coordinates.lng - longitude, 2)
    );
    if (distance < minDistance) {
      minDistance = distance;
      nearestRegion = key;
    }
  });

  return nearestRegion;
};

// Cache control headers for edge optimization
export const getCacheHeaders = (maxAge: number = 3600, staleWhileRevalidate: number = 86400) => {
  return {
    'Cache-Control': `public, s-maxage=${maxAge}, stale-while-revalidate=${staleWhileRevalidate}`,
    'CDN-Cache-Control': `public, s-maxage=${maxAge}`,
    'Vercel-CDN-Cache-Control': `public, s-maxage=${maxAge}`,
  };
};

// Performance metric utilities
export const measurePerformance = (startTime: number): number => {
  return Date.now() - startTime;
};

// Geographic content personalization
export const getRegionalContent = (country: string): string[] => {
  const regionalPreferences: Record<string, string[]> = {
    'US': ['trending', 'action', 'comedy'],
    'GB': ['drama', 'mystery', 'thriller'],
    'JP': ['anime', 'action', 'sci-fi'],
    'KR': ['drama', 'romance', 'thriller'],
    'BR': ['drama', 'comedy', 'action'],
    'DEFAULT': ['popular', 'trending', 'new'],
  };

  return regionalPreferences[country] || regionalPreferences['DEFAULT'];
};

// Edge function response helper
export const createEdgeResponse = <T>(
  data: T,
  metrics?: {
    responseTime: number;
    edgeLocation: string;
    cacheStatus: 'HIT' | 'MISS' | 'BYPASS';
  }
) => {
  return {
    success: true,
    data,
    metrics: metrics ? {
      ...metrics,
      timestamp: Date.now(),
    } : undefined,
  };
};

// Error response helper
export const createErrorResponse = (error: string, statusCode: number = 500) => {
  return {
    success: false,
    error,
    statusCode,
  };
};
