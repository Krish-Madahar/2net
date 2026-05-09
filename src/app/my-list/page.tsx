"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Play, Trash2, ChevronLeft, Info } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useAuthStore } from "@/store/useAuthStore";
import { MOCK_MOVIES } from "@/data/movies";
import { useUIStore } from "@/store/useUIStore";

export default function MyListPage() {
  const { user, removeFromWatchlist } = useAuthStore();
  const { openVideoPlayer } = useUIStore();
  const router = useRouter();

  const watchlistIds = user?.watchlist || [];
  const watchlistMovies = MOCK_MOVIES.filter((m) => watchlistIds.includes(m.id));

  return (
    <div className="bg-[#141414] min-h-screen">
      <Navbar variant="browse" />

      <div className="pt-24 md:pt-28 px-4 md:px-14 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl md:text-4xl font-bold mb-2">My List</h1>
          <p className="text-netflix-light-gray mb-8">
            {watchlistMovies.length} title{watchlistMovies.length !== 1 ? "s" : ""} in your list
          </p>
        </motion.div>

        {watchlistMovies.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center py-20"
          >
            <Info className="w-16 h-16 text-netflix-gray mx-auto mb-4" />
            <h2 className="text-xl md:text-2xl font-medium mb-3">Your list is empty</h2>
            <p className="text-netflix-gray mb-6 max-w-[400px] mx-auto">
              Add movies and TV shows to your list so you can easily find them later.
            </p>
            <button
              onClick={() => router.push("/browse")}
              className="bg-netflix-red hover:bg-[#f40612] text-white font-semibold px-8 py-3 rounded transition-colors"
            >
              Browse Movies
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
            {watchlistMovies.map((movie, i) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group relative bg-[#1a1a1a] rounded-lg overflow-hidden hover:ring-2 hover:ring-white/20 transition-all"
              >
                <div
                  className="aspect-[2/3] cursor-pointer relative"
                  onClick={() => router.push(`/browse/${movie.id}`)}
                >
                  <img
                    src={movie.posterPath}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                    <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-all transform group-hover:scale-100 scale-50" fill="white" />
                  </div>
                </div>

                <div className="p-3">
                  <h3 className="font-medium text-sm truncate mb-1">{movie.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-green-400 text-xs">{movie.rating.toFixed(1)}</span>
                    <button
                      onClick={() => removeFromWatchlist(movie.id)}
                      className="text-netflix-gray hover:text-netflix-red transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}