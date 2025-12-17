"use client";

import { useState } from "react";

import { Search } from "lucide-react";
import { categories } from "@/constants/constants";
import { ChannelVideos } from "@/Interface/Type";
import TayartawGroup from "./TayartawGroup";

export default function TayartawClient({ videos }: { videos: ChannelVideos[] }) {

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // 🔁 Flatten all videos and add channel name
  const allSermons = videos.flatMap((group) =>
    group.videos.map((video) => ({
      id: video.id.videoId,
      title: video.snippet.title,
      date: video.snippet.publishedAt,
      channel: group.channel,
      category: "teachings",
      thumbnail: video.snippet.thumbnails.medium.url,
      description: video.snippet.description,
    }))
  );
 
  // 🔍 Filtering logic
  const filteredSermons = allSermons.filter((sermon) => {
    const matchesSearch =
      sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sermon.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || sermon.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="p-6">
      {/* Header */}
      <section className="px-2 py-7 border-b border-border">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-2">Tayartaws</h1>
          <p className="text-lg text-muted-foreground">
            Explore Buddhist teachings from various Sayadaws
          </p>
        </div>
      </section>

      {/* Search + Filter */}
      <section className="px-4 py-5 border-b border-border sticky top-14 bg-background/95 backdrop-blur z-40">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search Tayartaws..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Category Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg ${
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground"
                    : "border hover:border-primary"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            Found {filteredSermons.length} Tayartaw
            {filteredSermons.length !== 1 ? "s" : ""}
          </div>
        </div>
      </section>

      {/* ✅ Grouped Sermons by Channel */}
      <TayartawGroup videos={videos} filteredSermons={filteredSermons} />
    </main>
  );
}
