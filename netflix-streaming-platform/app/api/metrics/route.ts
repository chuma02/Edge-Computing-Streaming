import { NextRequest, NextResponse } from 'next/server';
import { getEdgeLocation, getCacheHeaders } from '@/lib/edge-utils';

// Enable Edge Runtime
export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const startTime = Date.now();

  try {
    // Get location data
    const latitude = Number(request.geo?.latitude) || 40.7128;
    const longitude = Number(request.geo?.longitude) || -74.006;
    const country = request.geo?.country || request.headers.get('x-vercel-ip-country') || 'US';
    const edgeLocation = getEdgeLocation(latitude, longitude);

    // Generate performance metrics
    const metrics = {
      edge: {
        location: edgeLocation,
        country,
        responseTime: Date.now() - startTime,
      },
      cache: {
        hitRate: Math.random() * 0.3 + 0.7, // Simulated 70-100% cache hit rate
        missRate: Math.random() * 0.3, // Simulated 0-30% cache miss rate
      },
      performance: {
        ttfb: Math.floor(Math.random() * 50) + 10, // Time to first byte
        fcp: Math.floor(Math.random() * 500) + 500, // First contentful paint
        lcp: Math.floor(Math.random() * 1000) + 1000, // Largest contentful paint
        cls: (Math.random() * 0.1).toFixed(3), // Cumulative layout shift
        fid: Math.floor(Math.random() * 50) + 10, // First input delay
      },
      requests: {
        total: Math.floor(Math.random() * 10000) + 50000,
        perSecond: Math.floor(Math.random() * 100) + 500,
      },
      timestamp: Date.now(),
    };

    const response = NextResponse.json({
      success: true,
      data: metrics,
    });

    // Add cache headers
    const cacheHeaders = getCacheHeaders(30, 60); // Cache for 30 seconds, stale 1 minute
    Object.entries(cacheHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch metrics',
      },
      { status: 500 }
    );
  }
}
