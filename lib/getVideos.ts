import { redis } from "@/lib/redis";
import { ChannelVideos, Video } from "@/Interface/Type";

const CACHE_KEY = "youtube_videos_cache";
const CACHE_TTL = 60 * 60; // 1 hour

const channels = [
  { name: "Dhamma Notes", id: "UClmEjhyw3pruGZUOOBZs85w" },
  { name: "Top Dhamma Channel", id: "UCLSWUay2Xt7ZlnCNuNJ0dbg" },
  { name: "Buddha Light", id: "UCY3tDAZV3u8OTLmCjXWgQYA" },
  { name: "DHAMMA SITALA", id: "UCkRH0Jbty35qxmIhmyfrrJg" },
];



export async function getVideos(forceRefresh = false) {
  const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY!;
  const maxResults = 25;

  // ✅ 1. Check Cache
  if (!forceRefresh) {
    const cached = await redis.get(CACHE_KEY);
    if (cached) {
      console.log("✅ Serving from cache");
      if (typeof cached === "string") {
        return JSON.parse(cached) as ChannelVideos[];
      }
      return cached as ChannelVideos[];
    }
  }

  console.log("⚙️ Fetching from YouTube API...");

  // ✅ 2. Fetch from YouTube
  const allVideos = await Promise.all(
    channels.map(async (ch) => {
      const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${ch.id}&part=snippet,id&order=date&maxResults=${maxResults}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Failed for ${ch.name}`);
      const data = await res.json();
      return { channel: ch.name, videos: data.items as Video[] };
    })
  );

  // ✅ 3. Save to Redis Cache
  await redis.set(CACHE_KEY, JSON.stringify(allVideos), { ex: CACHE_TTL });
  console.log("✅ Fetched and cached new data");

  return allVideos;
}
