import { NextRequest } from 'next/server';

export const runtime = 'edge';
export const maxDuration = 25; // Edge function timeout

export async function GET(request: NextRequest): Promise<Response> {
  let encoder = new TextEncoder();

  // Create a custom response that streams data
  let readable = new ReadableStream({
    async start(controller) {
      try {
        // Send initial connection established message
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ type: 'connected', message: 'Real-time stream connected', timestamp: new Date().toISOString() })}\n\n`
          )
        );

        // Get geolocation from edge runtime
        const geo = request.geo || {};
        const region = geo.country || 'unknown';

        // Send region-specific trending data
        const trendingData = {
          type: 'trending-update',
          region,
          trending: [
            { rank: 1, title: 'Stranger Things', viewsPerSecond: Math.floor(Math.random() * 10000) },
            { rank: 2, title: 'The Crown', viewsPerSecond: Math.floor(Math.random() * 10000) },
            { rank: 3, title: 'Black Mirror', viewsPerSecond: Math.floor(Math.random() * 10000) },
          ],
          timestamp: new Date().toISOString(),
        };

        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(trendingData)}\n\n`)
        );

        // Stream metrics every second for 10 seconds
        for (let i = 1; i <= 10; i++) {
          await new Promise((resolve) => setTimeout(resolve, 1000));

          const metrics = {
            type: 'metrics-update',
            activeUsers: 250000000 + Math.floor(Math.random() * 1000000),
            bandwidth: (Math.random() * 100).toFixed(2) + ' Gbps',
            avgLatency: (Math.random() * 50).toFixed(2) + ' ms',
            edgeLatency: (Math.random() * 10).toFixed(2) + ' ms',
            cacheHitRate: (70 + Math.random() * 30).toFixed(1) + '%',
            timestamp: new Date().toISOString(),
          };

          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(metrics)}\n\n`)
          );
        }

        // Send completion message
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ type: 'complete', message: 'Stream complete', timestamp: new Date().toISOString() })}\n\n`
          )
        );

        controller.close();
      } catch (error) {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ type: 'error', error: error instanceof Error ? error.message : 'Unknown error' })}\n\n`
          )
        );
        controller.close();
      }
    },
  });

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
