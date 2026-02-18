'use client';

import { useEffect, useState } from 'react';

interface MetricsData {
  type: string;
  timestamp: string;
  activeUsers?: number;
  bandwidth?: string;
  avgLatency?: string;
  edgeLatency?: string;
  cacheHitRate?: string;
  [key: string]: unknown;
}

export default function RealtimeDashboard() {
  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [streamStatus, setStreamStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');

  useEffect(() => {
    let eventSource: EventSource | null = null;
    let timeoutId: NodeJS.Timeout | null = null;

    try {
      eventSource = new EventSource('/api/stream/realtime');

      // Set timeout to auto-disconnect if not connected after 2 seconds
      timeoutId = setTimeout(() => {
        if (eventSource && streamStatus === 'connecting') {
          eventSource.close();
          setStreamStatus('disconnected');
        }
      }, 2000);

      eventSource.onopen = () => {
        if (timeoutId) clearTimeout(timeoutId);
        setStreamStatus('connected');
      };

      eventSource.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          setMetrics(data);
        } catch (error) {
          console.error('Failed to parse event data:', error);
        }
      };

      eventSource.onerror = () => {
        setStreamStatus('disconnected');
        if (eventSource) {
          eventSource.close();
          eventSource = null;
        }
      };
    } catch (error) {
      console.error('Failed to establish SSE connection:', error);
      setStreamStatus('disconnected');
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (eventSource) {
        eventSource.close();
      }
    };
  }, []);

  return (
    <div className="bg-black border border-gray-800 rounded-lg p-6 mt-8">
      {metrics ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {metrics.type === 'metrics-update' && (
            <>
              <div className="bg-gray-900 rounded p-4 border border-gray-800">
                <p className="text-gray-400 text-sm">Active Users</p>
                <p className="text-xl font-bold text-[#E50914]">
                  {typeof metrics.activeUsers === 'number'
                    ? (metrics.activeUsers / 1000000).toFixed(1) + 'M'
                    : '-'}
                </p>
              </div>
              <div className="bg-gray-900 rounded p-4 border border-gray-800">
                <p className="text-gray-400 text-sm">Bandwidth</p>
                <p className="text-xl font-bold text-green-500">
                  {typeof metrics.bandwidth === 'string' ? metrics.bandwidth : '-'}
                </p>
              </div>
              <div className="bg-gray-900 rounded p-4 border border-gray-800">
                <p className="text-gray-400 text-sm">Avg Latency</p>
                <p className="text-xl font-bold text-blue-500">
                  {typeof metrics.avgLatency === 'string' ? metrics.avgLatency : '-'}
                </p>
              </div>
              <div className="bg-gray-900 rounded p-4 border border-gray-800">
                <p className="text-gray-400 text-sm">Edge Latency</p>
                <p className="text-xl font-bold text-yellow-500">
                  {typeof metrics.edgeLatency === 'string' ? metrics.edgeLatency : '-'}
                </p>
              </div>
              <div className="bg-gray-900 rounded p-4 border border-gray-800">
                <p className="text-gray-400 text-sm">Cache Hit Rate</p>
                <p className="text-xl font-bold text-purple-500">
                  {typeof metrics.cacheHitRate === 'string' ? metrics.cacheHitRate : '-'}
                </p>
              </div>
              <div className="bg-gray-900 rounded p-4 border border-gray-800">
                <p className="text-gray-400 text-sm">Last Update</p>
                <p className="text-sm font-mono text-gray-300">
                  {metrics.timestamp ? new Date(metrics.timestamp).toLocaleTimeString() : '-'}
                </p>
              </div>
            </>
          )}
          {metrics.type === 'trending-update' && (
            <div className="col-span-2 md:col-span-3">
              <p className="text-gray-400 text-sm mb-3">Trending in {typeof metrics.region === 'string' ? metrics.region : 'Global'}</p>
              <div className="space-y-2">
                {Array.isArray(metrics.trending) &&
                  metrics.trending.map((item: unknown) => {
                    const trendItem = item as { rank?: number; title?: string; viewsPerSecond?: number };
                    return (
                      <div key={trendItem.rank} className="flex justify-between items-center bg-gray-900 p-2 rounded border border-gray-800">
                        <span className="text-white font-semibold">#{trendItem.rank}</span>
                        <span className="text-white">{trendItem.title}</span>
                        <span className="text-[#E50914] font-mono text-sm">
                          {trendItem.viewsPerSecond?.toLocaleString() || '0'} views/s
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          {streamStatus === 'connecting' ? 'Connecting to real-time stream...' : 'Waiting for data...'}
        </div>
      )}
    </div>
  );
}
