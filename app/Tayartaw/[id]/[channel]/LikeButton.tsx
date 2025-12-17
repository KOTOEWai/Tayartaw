"use client";

import { useState } from "react";
import { Heart } from 'lucide-react';

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <button
      onClick={() => setLiked(!liked)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium border transition-colors ${
        liked
          ? "bg-blue-500 text-primary-foreground"
          : " text-foreground hover:bg-primary hover:text-primary-foreground"
      }`}
    >
      <Heart className="w-4 h-4" />
      {liked ? "Liked" : "Like"}
    </button>
  );
}
