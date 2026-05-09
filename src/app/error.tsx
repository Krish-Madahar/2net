"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="bg-[#141414] min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Something went wrong</h1>
        <p className="text-netflix-gray text-sm md:text-base max-w-[450px] mx-auto mb-8">
          An unexpected error occurred. Please try again.
        </p>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 bg-netflix-red hover:bg-[#f40612] text-white font-semibold px-8 py-3 rounded-md transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  );
}