"use client";
import React from "react";

export default function Loading() {
  return (
    <div className="animate-pulse">
      {/* Sticky Header Placeholder */}
      <section className="px-4 py-5 border-b border-border sticky top-14 bg-background/95 backdrop-blur z-40">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Search bar skeleton */}
          <div className="h-10 w-full sm:w-1/2 bg-muted rounded-lg" />

          {/* Category buttons skeleton */}
          <div className="flex flex-wrap gap-3">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-8 w-24 bg-muted rounded-full"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Tayartaw Cards Skeleton */}
      <div className="max-w-6xl mx-auto mt-10 space-y-12">
        {[...Array(5)].map((_, i) => (
          <section key={i}>
            {/* Section title */}
            <div className="h-6 w-1/3 bg-muted rounded mb-4" />

            {/* Grid of video placeholders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[...Array(6)].map((_, j) => (
                <div
                  key={j}
                  className="border rounded-xl p-2 hover:shadow transition bg-background"
                >
                  <div className="h-48 w-full bg-muted rounded-lg" />
                  <div className="h-4 w-3/4 mt-3 bg-muted rounded" />
                  <div className="h-3 w-1/2 mt-2 bg-muted rounded" />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
