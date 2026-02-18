import { Video } from '@/types';
import { mockVideos, delay } from '@/lib/data';
import VideoRow from '@/components/VideoRow';
import RankedVideoRow from '@/components/RankedVideoRow';

// Simulated async data fetching with delay
async function fetchTrendingVideos(): Promise<Video[]> {
  await delay(1500); // Simulate network delay
  return mockVideos.filter(v => v.category === 'trending').slice(0, 10); // Top 10 only
}

async function fetchPopularVideos(): Promise<Video[]> {
  await delay(2000); // Simulate network delay
  return mockVideos.filter(v => v.category === 'popular');
}

async function fetchNewVideos(): Promise<Video[]> {
  await delay(1800); // Simulate network delay
  return mockVideos.filter(v => v.category === 'new');
}

// Streaming component for trending videos - with ranking
export async function TrendingVideos() {
  const videos = await fetchTrendingVideos();
  return <RankedVideoRow title="Top 10 in Your Country Today" videos={videos} />;
}

// Streaming component for popular videos
export async function PopularVideos() {
  const videos = await fetchPopularVideos();
  return <VideoRow title="Popular on Netflix" videos={videos} />;
}

// Streaming component for new releases
export async function NewReleases() {
  const videos = await fetchNewVideos();
  return <VideoRow title="New Releases" videos={videos} />;
}

// Featured content for hero section
export async function FeaturedContent() {
  await delay(1000); // Simulate network delay
  const featured = mockVideos.find(v => v.featured) || mockVideos[0];
  return featured;
}
