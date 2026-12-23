"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#0a0a1a] px-6 text-center text-white">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-gray-300">This page could not be displayed. Try again or return to the experiment list.</p>
      <div className="flex gap-3">
        <button onClick={reset} className="rounded-lg bg-purple-600 px-4 py-2 font-medium hover:bg-purple-500">
          Try again
        </button>
        <a href="/" className="rounded-lg border border-white/30 px-4 py-2 font-medium hover:bg-white/10">
          Home
        </a>
      </div>
    </main>
  );
}