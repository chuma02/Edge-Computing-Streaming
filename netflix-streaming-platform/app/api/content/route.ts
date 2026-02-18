import { NextRequest, NextResponse } from 'next/server';
import { mockVideos } from '@/lib/data';
import { createEdgeResponse, getRegionalContent, getCacheHeaders, getEdgeLocation } from '@/lib/edge-utils';

// Enable Edge Runtime
export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const startTime = Date.now();

  try {
    // Get user location from edge (Vercel) or use defaults for development
    const country = request.geo?.country || request.headers.get('x-vercel-ip-country') || 'US';
    const latitude = Number(request.geo?.latitude) || 40.7128;
    const longitude = Number(request.geo?.longitude) || -74.006;
    
    // Get edge location
    const edgeLocation = getEdgeLocation(latitude, longitude);

    // Get regional preferences
    const preferences = getRegionalContent(country);

    // Filter and sort videos based on regional preferences
    const personalizedContent = mockVideos
      .filter(video => {
        return video.genre.some(genre => 
          preferences.some(pref => 
            genre.toLowerCase().includes(pref.toLowerCase()) || 
            video.category.toLowerCase().includes(pref.toLowerCase())
          )
        );
      })
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 20);

    // If no personalized content, return all videos
    const content = personalizedContent.length > 0 ? personalizedContent : mockVideos;

    const responseTime = Date.now() - startTime;

    const response = NextResponse.json(
      createEdgeResponse({
        videos: content,
        personalization: {
          country,
          preferences,
          edgeLocation,
        },
      }, {
        responseTime,
        edgeLocation,
        cacheStatus: 'MISS',
      })
    );

    // Add aggressive caching for content
    const cacheHeaders = getCacheHeaders(3600, 86400); // Cache for 1 hour, stale 24 hours
    Object.entries(cacheHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch personalized content',
      },
      { status: 500 }
    );
  }
}
