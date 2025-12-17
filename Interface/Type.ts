
export interface Video {
  id: { videoId: string };
  snippet: {
    title: string;
    publishedAt: string;
    thumbnails: { medium: { url: string } };
    description: string;
    channelTitle: string;
  };
}

export interface VideoDetails {
  title: string;
  description: string;
  publishedAt: string;
  channelTitle: string;
}

export interface ChannelVideos {
  channel: string;
  videos: Video[];
}