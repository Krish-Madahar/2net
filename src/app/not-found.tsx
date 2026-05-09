import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-[#141414] min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-netflix-red mb-4">404</h1>
        <h2 className="text-xl md:text-3xl font-medium mb-3">Lost your way?</h2>
        <p className="text-netflix-gray text-sm md:text-base max-w-[450px] mx-auto mb-8">
          Sorry, we can&apos;t find that page. You&apos;ll find lots to explore on the home page.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-white hover:bg-white/80 text-black font-semibold px-8 py-3 rounded-md transition-colors"
        >
          2Net Home
        </Link>
        <p className="mt-6 text-netflix-gray text-xs">
          Error code: <span className="font-mono bg-black/30 px-2 py-0.5 rounded">NSES-404</span>
        </p>
      </div>
    </div>
  );
}