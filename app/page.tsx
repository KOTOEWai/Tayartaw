import Link from "next/link"
import { Play } from "lucide-react"
import Image from "next/image"
import HeroSection from "@/components/heroSection"
import { getVideos } from "@/lib/getVideos";
export default async function Home() {
 
     
   // ⭐ Fetch YouTube data on server
  const allChannels = await getVideos();

  // ⭐ Flatten channel videos into one list
  const sermons = allChannels.flatMap((ch) =>
    ch.videos.map((v) => ({
      id: v.id.videoId,
      title: v.snippet.title,
      thumbnail: v.snippet.thumbnails.medium.url,
      description: v.snippet.description,
      channel: ch.channel,
      date: new Date(v.snippet.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      views: "—",
    }))
  );

  // ⭐ Take first 3 as featured
  const featuredSermons = sermons.slice(0, 3);

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection/>
      
      {/* Featured Sermons */}
      <section className="px-4 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-2">Featured Sermons</h2>
            <p className="text-muted-foreground">Watch the latest teachings and spiritual guidance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredSermons.map((sermon) => (
              <Link key={sermon.id} href={`/Tayartaw/${sermon.id}/${sermon.channel}`}>
                <div className="group cursor-pointer space-y-4">
                  <div className="relative overflow-hidden rounded-lg aspect-video ">
                   <Image
                    width={1280}
                   height={720}
                   src={
                    sermon.thumbnail ||
                    "/fallback-thumbnail.jpg"
                   }
                   alt={sermon.title}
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
                        <Play className="w-12 h-12 " />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {sermon.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{sermon.description}</p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm text-muted-foreground">{sermon.date}</span>
                      <span className="text-xs text-muted-foreground">{sermon.views}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-24 border-t border-border ">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-serif font-bold text-foreground">Join the Spiritual Community</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Subscribe to receive updates about new sermons and teachings. Access our complete archive of Buddhist
            teachings anytime, anywhere.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary w-full max-w-xs"
            />
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}