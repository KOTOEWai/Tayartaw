import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import LikeButton from "./LikeButton";
import { Video } from "@/Interface/Type";
import { getVideos } from "@/lib/getVideos";

const CHANNELS = [
  { name: "Dhamma Notes", id: "UClmEjhyw3pruGZUOOBZs85w" },
  { name: "Top Dhamma Channel", id: "UCLSWUay2Xt7ZlnCNuNJ0dbg" },
  { name: "Buddha Light", id: "UCY3tDAZV3u8OTLmCjXWgQYA" },
  { name: "DHAMMA SITALA", id: "UCkRH0Jbty35qxmIhmyfrrJg" },
];

export default async function Page({
  params,
}: {
  params: Promise<{ id: string; channel: string }>;
}) {
  // Simulate delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const { id, channel } = await params;
  const maxResults = 3;

  // Find selected channel
  const selectedChannel = CHANNELS.find(
    (ch) => ch.name === decodeURIComponent(channel)
  );

  if (!selectedChannel) {
    return (
      <div className="p-10 text-center text-muted-foreground">
        Channel not found.
      </div>
    );
  }

  // Fetch all cached videos
  const allVideos = await getVideos();

  // Find current video
  const foundVideo = allVideos
    .flatMap((ch) => ch.videos)
    .find((v: Video) => v.id.videoId === id);

  if (!foundVideo) {
    return (
      <div className="p-10 text-center text-muted-foreground">
        Video not found.
      </div>
    );
  }

  const video = foundVideo.snippet;

  // Find related videos from the same channel
  const relatedVideos = allVideos
    .find((ch) => ch.channel === selectedChannel.name)
    ?.videos.filter((v: Video) => v.id.videoId !== id)
    .slice(0, maxResults) || [];

  return (
    <main className="p-4 sm:p-8 max-w-5xl mx-auto">
      {/* Video Player */}
      <div className="relative w-full pb-[56.25%] rounded-lg overflow-hidden shadow-md mb-6">
        <iframe
          src={`https://www.youtube.com/embed/${id}`}
          title={video.title}
          allowFullScreen
          className="absolute top-0 left-0 w-full h-full rounded-lg"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Title & Meta */}
          <div className="space-y-4 pb-6 border-b border-border">
            <h1 className="text-4xl font-serif font-bold">{video.title}</h1>
            <p className="text-muted-foreground">by {video.channelTitle}</p>
            <p className="text-sm text-muted-foreground">
              {new Date(video.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <div className="flex flex-wrap gap-3">
              <LikeButton />

              <button className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium border hover:bg-primary hover:text-primary-foreground transition">
                Share
              </button>

              <button className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium border hover:bg-primary hover:text-primary-foreground transition">
                Download
              </button>
            </div>

            <button className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium border hover:bg-primary hover:text-primary-foreground transition">
              Save
            </button>
          </div>

          {/* Video Description */}
          <div>
            <h2 className="text-xl font-serif font-bold">
              About This Tayartaw
            </h2>
            <p className="text-muted-foreground leading-relaxed mt-2 whitespace-pre-line">
              {video.description}
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <h2 className="text-xl font-serif font-bold">Related Tayartaws</h2>

          <div className="space-y-4">
            {relatedVideos.map((rv: Video) => (
              <Link
                key={rv.id.videoId}
                href={`/Tayartaw/${rv.id.videoId}/${selectedChannel.name}`}
              >
                <div className="group space-y-2 pb-4 border-b border-border last:border-0">
                  <div className="relative overflow-hidden rounded-lg aspect-video">
                    <Image
                      width={500}
                      height={500}
                      src={rv.snippet.thumbnails.medium.url}
                      alt={rv.snippet.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>

                  <h3 className="font-serif font-semibold group-hover:text-primary transition-colors line-clamp-2">
                    {rv.snippet.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {new Date(rv.snippet.publishedAt).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "short",
                      }
                    )}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <Link
            href="/Tayartaw"
            className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90"
          >
            <span>Explore More Tayartaws</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </aside>
      </div>
    </main>
  );
}
