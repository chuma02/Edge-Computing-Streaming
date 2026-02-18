import { NextRequest } from 'next/server';

// Enable Edge Runtime for SSE
export const runtime = 'edge';

export async function GET(request: NextRequest) {
  // Create a readable stream for SSE
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      // Send initial connection message
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ 
          type: 'connected', 
          message: 'Connected to streaming events',
          timestamp: Date.now()
        })}\n\n`)
      );

      // Simulate real-time events
      const eventTypes = ['view_count', 'trending', 'recommendation', 'performance'];
      let eventCount = 0;

      const interval = setInterval(() => {
        if (eventCount >= 50) {
          // Stop after 50 events
          clearInterval(interval);
          controller.close();
          return;
        }

        // Generate random event
        const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
        const event = {
          type: eventType,
          data: generateEventData(eventType),
          timestamp: Date.now(),
        };

        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(event)}\n\n`)
        );

        eventCount++;
      }, 2000); // Send event every 2 seconds

      // Cleanup on abort
      request.signal.addEventListener('abort', () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}

// Generate event data based on type
function generateEventData(type: string) {
  switch (type) {
    case 'view_count':
      return {
        videoId: Math.floor(Math.random() * 12) + 1,
        views: Math.floor(Math.random() * 10000) + 1000,
        change: Math.floor(Math.random() * 500) + 50,
      };
    case 'trending':
      return {
        videoId: Math.floor(Math.random() * 12) + 1,
        trendScore: Math.floor(Math.random() * 100),
        position: Math.floor(Math.random() * 10) + 1,
      };
    case 'recommendation':
      return {
        userId: `user-${Math.floor(Math.random() * 1000)}`,
        videoId: Math.floor(Math.random() * 12) + 1,
        confidence: Math.random() * 0.5 + 0.5,
      };
    case 'performance':
      return {
        region: ['US-EAST', 'US-WEST', 'EU-WEST', 'ASIA-PACIFIC'][Math.floor(Math.random() * 4)],
        responseTime: Math.floor(Math.random() * 100) + 20,
        cacheHitRate: Math.random() * 0.3 + 0.7,
      };
    default:
      return {};
  }
}
