import { NextRequest, NextResponse } from 'next/server';
import { getVideosByCategory } from '@/lib/data';
import { createEdgeResponse, getCacheHeaders, getEdgeLocation } from '@/lib/edge-utils';

// Enable Edge Runtime
export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const startTime = Date.now();

  try {
    // Get query parameters
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || 'all';
    
    // Get user location
    const latitude = Number(request.geo?.latitude) || 40.7128;
    const longitude = Number(request.geo?.longitude) || -74.006;
    const edgeLocation = getEdgeLocation(latitude, longitude);

    // Get videos based on category
    const videos = getVideosByCategory(category);

    const responseTime = Date.now() - startTime;

    const response = NextResponse.json(
      createEdgeResponse({
        videos,
        category,
        count: videos.length,
      }, {
        responseTime,
        edgeLocation,
        cacheStatus: 'MISS',
      })
    );

    // Add cache headers
    const cacheHeaders = getCacheHeaders(7200, 86400); // Cache for 2 hours, stale 24 hours
    Object.entries(cacheHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch videos',
      },
      { status: 500 }
    );
  }
}
