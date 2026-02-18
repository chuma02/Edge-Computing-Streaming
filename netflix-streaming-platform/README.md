# Netflix Streaming Platform - Edge Computing & Streaming Mastery

A sophisticated streaming platform demonstrating Netflix-caliber edge computing architecture, React streaming patterns, Server-Sent Events for real-time communication, and global performance optimization techniques.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=flat-square&logo=tailwind-css)

## 🎯 Project Overview

This project implements a Netflix-style streaming platform that showcases enterprise-scale edge computing patterns, real-time data streaming, and performance optimization techniques used by global streaming services serving 250+ million users.

### Key Features

- **🌐 Edge Computing Architecture**: Location-aware content delivery using Next.js Edge Runtime
- **⚡ React Streaming**: Progressive loading with React Suspense and Server Components
- **📡 Real-time Communication**: Server-Sent Events (SSE) for live updates
- **📊 Performance Monitoring**: Global metrics tracking and Core Web Vitals
- **🎬 Netflix-style UI**: Responsive design with video carousels and hero sections
- **🚀 Global Optimization**: Multi-region edge caching and CDN integration

## 🏗️ Architecture

### Edge Computing Layer
```
User Request → Edge Function (Nearest Region) → Cached Content / Origin Server
```

- **Edge Functions**: Run on globally distributed servers
- **Geolocation**: Automatic user location detection
- **Smart Routing**: Content delivery from nearest edge location
- **Caching Strategy**: Tiered caching with stale-while-revalidate

### Streaming Architecture
```
Server → React Suspense → Progressive HTML Streaming → Client Rendering
```

- **Server Components**: Zero-JS components for better performance
- **Suspense Boundaries**: Parallel data fetching with fallback UI
- **Progressive Loading**: Content appears as it becomes available
- **Code Splitting**: Automatic optimization for minimal bundle size

### Real-time Communication
```
Server (SSE) → EventSource API → Client Dashboard → Live Updates
```

- **Server-Sent Events**: Unidirectional real-time updates
- **Automatic Reconnection**: Built-in connection management
- **Event Types**: View counts, trending, recommendations, performance metrics

## 📁 Project Structure

```
netflix-streaming-platform/
├── app/
│   ├── api/              # Edge API routes
│   │   ├── content/      # Personalized content delivery
│   │   ├── location/     # Geolocation detection
│   │   ├── metrics/      # Performance metrics
│   │   ├── stream/       # SSE real-time events
│   │   └── videos/       # Video catalog
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page with streaming
├── components/
│   ├── Hero.tsx                  # Featured content hero
│   ├── Loading.tsx               # Skeleton components
│   ├── Navbar.tsx                # Navigation bar
│   ├── PerformanceMonitor.tsx    # Performance dashboard
│   ├── RealtimeDashboard.tsx     # SSE event dashboard
│   ├── StreamingComponents.tsx   # Server components
│   ├── VideoCard.tsx             # Video card component
│   └── VideoRow.tsx              # Horizontal video row
├── lib/
│   ├── data.ts           # Mock video data
│   └── edge-utils.ts     # Edge computing utilities
├── types/
│   └── index.ts          # TypeScript type definitions
├── screenshots/          # Application screenshots
├── NETFLIX-STREAMING-INSIGHTS.md  # Learning documentation
├── next.config.ts        # Next.js configuration
├── package.json          # Dependencies
├── tailwind.config.ts    # Tailwind configuration
└── tsconfig.json         # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd netflix-streaming-platform
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## 🎨 Features in Detail

### 1. Edge Functions

All API routes use the Edge Runtime for optimal global performance:

- **`/api/location`**: Detects user location and nearest edge region
- **`/api/content`**: Returns personalized content based on geography
- **`/api/videos`**: Serves video catalog with category filtering
- **`/api/metrics`**: Provides real-time performance metrics
- **`/api/stream`**: Streams live events via Server-Sent Events

### 2. React Streaming Components

Server Components that stream progressively:

- **HeroSection**: Featured content (1s delay)
- **TrendingVideos**: Trending content (1.5s delay)
- **PopularVideos**: Popular content (2s delay)
- **NewReleases**: New content (1.8s delay)

Each component loads independently with skeleton fallbacks.

### 3. Real-time Dashboard

Live streaming events dashboard showing:
- Total events received
- Events by type (view counts, trending, recommendations, performance)
- Recent event feed with JSON data
- Connection status indicator

### 4. Performance Monitor

Global performance metrics dashboard:
- Edge location and response time
- Cache hit/miss rates
- Core Web Vitals (TTFB, FCP, LCP, CLS, FID)
- Request statistics
- Performance scoring

## 🎯 Key Technologies

| Technology | Purpose | Version |
|------------|---------|---------|
| **Next.js** | React framework with Edge Runtime | 16.1.6 |
| **React** | UI library with Server Components | 19.2.3 |
| **TypeScript** | Type-safe development | 5.x |
| **Tailwind CSS** | Utility-first styling | 4.x |
| **Edge Runtime** | Global serverless functions | Native |
| **Server-Sent Events** | Real-time communication | Native |

## 📊 Performance Optimizations

### Caching Strategy

| Endpoint | Cache Duration | Stale While Revalidate |
|----------|---------------|------------------------|
| `/api/location` | 60s | 5 min |
| `/api/content` | 1 hour | 24 hours |
| `/api/videos` | 2 hours | 24 hours |
| `/api/metrics` | 30s | 1 min |

### Image Optimization

- Next.js Image component with automatic optimization
- Remote pattern support for Unsplash CDN
- Lazy loading for off-screen images
- Responsive image sizing

### Code Splitting

- Automatic route-based splitting
- Dynamic imports for large components
- Minimal edge function bundles
- Tree-shaking for unused code

## 🌍 Global Edge Regions

The platform simulates 5 global edge regions:

- **US-EAST**: New York (40.7128°N, 74.006°W)
- **US-WEST**: San Francisco (37.7749°N, 122.4194°W)
- **EU-WEST**: London (51.5074°N, 0.1278°W)
- **ASIA-PACIFIC**: Singapore (1.3521°N, 103.8198°E)
- **SOUTH-AMERICA**: São Paulo (23.5505°S, 46.6333°W)

## 📈 Core Web Vitals Targets

| Metric | Target | Description |
|--------|--------|-------------|
| **TTFB** | < 200ms | Time to First Byte |
| **FCP** | < 1.8s | First Contentful Paint |
| **LCP** | < 2.5s | Largest Contentful Paint |
| **CLS** | < 0.1 | Cumulative Layout Shift |
| **FID** | < 100ms | First Input Delay |

## 🔧 Configuration Files

### next.config.ts

Enables:
- React Compiler for optimizations
- Remote image patterns for CDN
- Server actions with 2MB body limit

### tailwind.config.ts

Configured for:
- Dark theme (Netflix black)
- Custom color palette
- Responsive breakpoints
- Animation utilities

### tsconfig.json

TypeScript configuration:
- Strict mode enabled
- Path aliases (@/*)
- ES2022 target
- JSX preserve mode

## 📸 Screenshots

See the `screenshots/` folder for visual demonstrations of:

1. Netflix-style streaming interface
2. Edge function performance metrics
3. Progressive loading with React Suspense
4. Real-time SSE dashboard
5. Performance monitoring dashboard

## 📚 Learning Resources

For detailed insights and learning journey, see:
- **[NETFLIX-STREAMING-INSIGHTS.md](./NETFLIX-STREAMING-INSIGHTS.md)** - Comprehensive learning documentation

## 🎓 Mastery Objectives Achieved

✅ **Edge Computing Architecture**
- Architected edge functions with location-aware delivery
- Implemented geographically-optimized streaming
- Deployed edge-first data fetching strategies

✅ **Streaming Performance Excellence**
- Mastered React Suspense for progressive loading
- Implemented server-side streaming responses
- Orchestrated dynamic imports for optimization

✅ **Real-time Communication Systems**
- Created live channels with Server-Sent Events
- Implemented streaming responses for feedback
- Built responsive real-time interfaces

✅ **Global Performance Optimization**
- Configured edge caching strategies
- Optimized bundle sizes and dependencies
- Implemented performance monitoring

## 🚀 Deployment

### Vercel (Recommended)

This project is optimized for deployment on Vercel:

```bash
npm install -g vercel
vercel
```

Edge functions will automatically deploy to Vercel's global edge network.

### Environment Variables

No environment variables required for basic functionality. All data is mocked for demonstration.

## 🛠️ Development Tips

1. **Testing Edge Functions Locally:**
   - Edge Runtime behavior differs slightly from Node.js
   - Use `console.log` sparingly (logs appear in terminal)
   - Test geolocation with browser DevTools overrides

2. **Monitoring Performance:**
   - Open DevTools → Network tab to see streaming
   - Use Performance tab for Core Web Vitals
   - Enable "Disable cache" to test cold starts

3. **Testing Real-time Features:**
   - Open browser console to see SSE connection logs
   - Watch the Real-time Dashboard for live events
   - Test reconnection by toggling network

## 🤝 Contributing

This is an educational project. Feel free to:
- Experiment with different edge regions
- Add more video content
- Implement additional streaming patterns
- Optimize performance further

## 📝 License

This project is created for educational purposes as part of the Netflix Streaming Platform mastery series.

## 🙏 Acknowledgments

- **Next.js Team**: For the amazing framework and Edge Runtime
- **Vercel**: For edge infrastructure and deployment platform
- **React Team**: For Server Components and Suspense
- **Netflix**: For inspiration and engineering excellence

## 📞 Support

For questions or issues:
- Check [NETFLIX-STREAMING-INSIGHTS.md](./NETFLIX-STREAMING-INSIGHTS.md) for detailed explanations
- Review Next.js Edge Runtime documentation
- Explore React Server Components guide

---

**Built with ❤️ using Next.js, React, TypeScript, and Tailwind CSS**

**Project Completion**: February 17, 2026
