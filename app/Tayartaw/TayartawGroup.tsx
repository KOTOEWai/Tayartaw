"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChannelVideos } from "@/Interface/Type";
import { Play } from "lucide-react";

interface TayartawGroupProps {
  videos: ChannelVideos[];
  filteredSermons: {
    id: string;
    title: string;
    date: string;
    channel: string;
    category: string;
    thumbnail: string;
    description: string;
  }[];
}

function TayartawGroup({ videos, filteredSermons }: TayartawGroupProps) {
  
  return (
    <div className="max-w-6xl mx-auto mt-6 ">
      {videos.map((group) => {
        const channelVideos = filteredSermons.filter(
          (v) => v.channel === group.channel
        );
        if (channelVideos.length === 0) return null;

        return (
          <section key={group.channel}>
            <h2 className="text-2xl font-semibold mb-4">{group.channel}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {channelVideos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.5, delay: index * 0.2 }}
                >
                  <Link
                    href={`/Tayartaw/${video.id}/${video.channel}`}
                    //className="border rounded hover:shadow-lg transition"
                  >
                <div className="group space-y-2 pb-4 border-b border-border last:border-0">
                   <div className="relative overflow-hidden rounded-lg aspect-video ">
                   <Image
                    width={1280}
                   height={720}
                   src={
                    video.thumbnail ||
                    "/fallback-thumbnail.jpg"
                   }
                   alt={video.title}
                   className="
                    w-full h-full object-cover
                    group-hover:scale-105 
                    transition-transform duration-300
                    rounded-lg
                    "
                   priority={false}
                   />

                    <div className="absolute inset-0  transition-colors flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-12 h-12 text-red-500 fill-red-600 " />
                      </div>
                    </div>
                  </div>
                  </div>
                    <h3 className=" font-semibold">{video.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {video.channel}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default TayartawGroup;
