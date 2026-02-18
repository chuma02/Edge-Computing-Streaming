import { NextRequest, NextResponse } from 'next/server';
import { createEdgeResponse, getEdgeLocation, getCacheHeaders } from '@/lib/edge-utils';

// Enable Edge Runtime
export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const startTime = Date.now();

  try {
    // Get geolocation from request headers (provided by CDN/Edge)
    // In production (Vercel), request.geo is populated automatically
    // In development, we provide fallback values
    const country = request.geo?.country || request.headers.get('x-vercel-ip-country') || 'US';
    const region = request.geo?.region || 'Unknown';
    const city = request.geo?.city || 'Unknown';
    const latitude = Number(request.geo?.latitude) || 40.7128;
    const longitude = Number(request.geo?.longitude) || -74.006;

    // Determine edge location
    const edgeLocation = getEdgeLocation(latitude, longitude);

    const locationData = {
      country,
      region,
      city,
      latitude,
      longitude,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      edgeLocation,
    };

    const responseTime = Date.now() - startTime;

    const response = NextResponse.json(
      createEdgeResponse(locationData, {
        responseTime,
        edgeLocation,
        cacheStatus: 'MISS',
      })
    );

    // Add cache headers
    const cacheHeaders = getCacheHeaders(60, 300); // Cache for 1 minute, stale 5 minutes
    Object.entries(cacheHeaders).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch location data',
      },
      { status: 500 }
    );
  }
}
