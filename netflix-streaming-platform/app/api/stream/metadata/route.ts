import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

interface VideoMetadata {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  rating: string;
  isNew: boolean;
}

export async function GET(request: NextRequest): Promise<Response> {
  const geo = request.geo || {};
  const country = geo.country || 'US';

  // Videos with metadata
  const videos: VideoMetadata[] = [
    {
      id: '1',
      title: 'Stranger Things',
      description: 'A group of kids uncover mysterious experiments and secret government exploits while looking for their missing friend.',
      thumbnail: '/video-placeholder.jpg',
      duration: '47 min',
      rating: 'TV-14',
      isNew: false,
    },
    {
      id: '2',
      title: 'The Crown',
      description: 'This drama series explores the political rivalries and romance of Queen Elizabeth II\'s reign.',
      thumbnail: '/video-placeholder.jpg',
      duration: '54 min',
      rating: 'TV-MA',
      isNew: false,
    },
    {
      id: '3',
      title: 'Black Mirror',
      description: 'An anthology series exploring a twisted, high-tech near-future where humanity\'s greatest innovations and failings are reflected.',
      thumbnail: '/video-placeholder.jpg',
      duration: '48 min',
      rating: 'TV-MA',
      isNew: true,
    },
  ];

  // Stream response with custom headers
  const responseData = {
    success: true,
    region: country,
    contentCount: videos.length,
    videos,
    streamMetadata: {
      timestamp: new Date().toISOString(),
      edgeLocation: country,
      cacheKey: `videos-${country}`,
      ttl: 3600,
    },
  };

  return NextResponse.json(responseData, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
      'X-Edge-Location': country,
      'Content-Encoding': 'gzip',
      'Transfer-Encoding': 'chunked',
    },
  });
}
