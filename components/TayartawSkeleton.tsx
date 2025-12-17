import React from "react"

export default function TayartawSkeleton() {
  return (
    <div className="max-w-6xl mx-auto mt-6 space-y-12">
      {[...Array(5)].map((_, i) => (
        <section key={i}>
          <div className="h-6 w-1/3 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-4" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(5)].map((_, j) => (
              <div
                key={j}
                className="border rounded p-2 hover:shadow-lg transition"
              >
                <div className="h-48 w-full bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
                <div className="h-4 w-3/4 mt-2 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
                <div className="h-3 w-1/2 mt-1 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
