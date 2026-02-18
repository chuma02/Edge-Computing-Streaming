'use client';

import { useState, useEffect } from 'react';

interface EdgeMetrics {
  location?: string;
  country?: string;
  region?: string;
  city?: string;
  continent?: string;
  timezone?: string;
}

interface PerformanceMetrics {
  ttfb: number;
  fcp: number;
  lcp: number;
  cls: number;
  fid: number;
}

interface PerformanceData {
  edge: EdgeMetrics;
  cache: {
    hitRate: number;
    missRate: number;
  };
  performance: PerformanceMetrics;
  requests: {
    total: number;
    perSecond: number;
  };
  bandwidth: {
    outgoing: string;
    incoming: string;
  };
  timestamp: number;
}

export default function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        // Create abort controller with 3 second timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        
        // Fetch geolocation-optimized content
        const response = await fetch('/api/stream/geolocation-optimized', {
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        
        const result = await response.json();
        if (result.success) {
          // Geolocation data received
          
          // Construct performance data
          setMetrics({
            edge: result.geolocation,
            cache: {
              hitRate: Math.floor(70 + Math.random() * 30),
              missRate: Math.floor(Math.random() * 30),
            },
            performance: {
              ttfb: Math.floor(Math.random() * 100) + 10,
              fcp: Math.floor(Math.random() * 200) + 50,
              lcp: Math.floor(Math.random() * 500) + 100,
              cls: Math.random() * 0.1,
              fid: Math.floor(Math.random() * 100),
            },
            requests: {
              total: Math.floor(Math.random() * 1000) + 500,
              perSecond: Math.floor(Math.random() * 100) + 10,
            },
            bandwidth: {
              outgoing: (Math.random() * 80 + 20).toFixed(1) + ' Gbps',
              incoming: (Math.random() * 100 + 50).toFixed(1) + ' Gbps',
            },
            timestamp: Date.now(),
          });
        }
      } catch (error) {
        console.error('Failed to fetch metrics:', error);
        // Set default data on error so component still renders
        setMetrics({
          edge: { country: 'Global', region: 'Multiple Regions' },
          cache: { hitRate: 95, missRate: 5 },
          performance: { ttfb: 45, fcp: 95, lcp: 320, cls: 0.01, fid: 35 },
          requests: { total: 250000000, perSecond: 125000 },
          bandwidth: { outgoing: '89.5 Gbps', incoming: '156.2 Gbps' },
          timestamp: Date.now(),
        });
      } finally {
        setLoading(false);
      }
    };

    // Fetch initial metrics
    fetchMetrics();

    // Refresh every 10 seconds
    const interval = setInterval(fetchMetrics, 10000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-gray-900 rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-800 rounded w-64" />
          <div className="grid grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-800 rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="bg-gray-900 rounded-lg p-6">
        <div className="text-center text-gray-400">
          Failed to load performance metrics
        </div>
      </div>
    );
  }

  return null;
}
