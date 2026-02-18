import { NextRequest, NextResponse } from 'next/server';

interface GeolocationData {
  continent?: string;
  country?: string;
  region?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  timezone?: string;
}

interface OptimizedContent {
  recommended: string[];
  localContent: string[];
  trendingInRegion: string[];
  bandwidth: 'high' | 'medium' | 'low';
  cacheControl: string;
}

export const runtime = 'edge';

export async function GET(request: NextRequest): Promise<Response> {
  try {
    // Extract geolocation data from edge runtime
    const geo = request.geo || {};
    const geolocationData: GeolocationData = {
      continent: geo.continent,
      country: geo.country,
      region: geo.region,
      city: geo.city,
      latitude: geo.latitude ? parseFloat(geo.latitude.toString()) : undefined,
      longitude: geo.longitude ? parseFloat(geo.longitude.toString()) : undefined,
      timezone: geo.timezone,
    };

    // Determine bandwidth based on continent
    const getBandwidth = (continent?: string): 'high' | 'medium' | 'low' => {
      if (!continent) return 'medium';
      if (['NA', 'EU', 'AS'].includes(continent)) return 'high';
      return 'medium';
    };

    // Get region-specific content recommendations
    const getRegionalContent = (country?: string): string[] => {
      const regionalContent: Record<string, string[]> = {
        US: ['Breaking Bad', 'Stranger Things', 'The Office', 'Friends'],
        GB: ['The Crown', 'Black Mirror', 'Peaky Blinders'],
        JP: ['Anime Collection', 'Tokyo Ghoul', 'Death Note'],
        BR: ['Elite', 'Narcos: Mexico'],
        IN: ['Sacred Games', 'Taj Mahal 1989'],
        DE: ['Dark', 'How to Sell Drugs Online'],
        FRA: ['Lupin', 'Emily in Paris'],
      };
      return regionalContent[country || 'US'] || regionalContent.US;
    };

    const optimizedContent: OptimizedContent = {
      recommended: getRegionalContent(geolocationData.country),
      localContent: [`Content optimized for ${geolocationData.country || 'Your Region'}`],
      trendingInRegion: [
        `${geolocationData.city || 'Your City'} Trending`,
        `Popular in ${geolocationData.region || 'Your Region'}`,
      ],
      bandwidth: getBandwidth(geolocationData.continent),
      cacheControl: 'public, s-maxage=3600, stale-while-revalidate=86400',
    };

    return NextResponse.json(
      {
        success: true,
        geolocation: geolocationData,
        optimizedContent,
        timestamp: new Date().toISOString(),
        message: `Content optimized for edge location: ${geolocationData.country}`,
      },
      {
        status: 200,
        headers: {
          'Cache-Control': optimizedContent.cacheControl,
          'Content-Type': 'application/json',
          'X-Edge-Location': geolocationData.country || 'unknown',
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to process geolocation',
        fallback: true,
      },
      { status: 500 }
    );
  }
}
