"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Play, Plus, ThumbsUp, ChevronLeft, Star, Clock, Calendar, Volume2, VolumeX } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getMovieById, MOCK_MOVIES } from "@/data/movies";
import MovieRow from "@/components/browse/MovieRow";
import { useAuthStore } from "@/store/useAuthStore";
import { useMovieStore } from "@/store/useMovieStore";
import { Movie } from "@/types/movie";

export default function MovieDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const { user, addToWatchlist, removeFromWatchlist, addToRecentlyWatched } = useAuthStore();
  const { updateProgress } = useMovieStore();

  useEffect(() => {
    const id = params.id as string;
    const found = getMovieById(id);
    if (found) {
      setMovie(found);
      addToRecentlyWatched(found.id);
    }
  }, [params.id, addToRecentlyWatched]);

  if (!movie) {
    return (
      <div className="bg-[#141414] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Movie not found</h1>
          <button onClick={() => router.back()} className="text-netflix-red hover:underline">
            Go back
          </button>
        </div>
      </div>
    );
  }

  const isInWatchlist = user?.watchlist.includes(movie.id);
  const relatedMovies = MOCK_MOVIES.filter(
    (m) => m.id !== movie.id && m.genres.some((g) => movie.genres.includes(g))
  ).slice(0, 10);

  return (
    <div className="bg-[#141414] min-h-screen">
      <Navbar variant="browse" />

      {/* Hero player section */}
      <div className="relative h-[56vw] max-h-[90vh] min-h-[500px]">
        {isPlaying ? (
          <div className="absolute inset-0 bg-black">
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={movie.backdropPath}
                alt={movie.title}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-16 h-16 md:w-24 md:h-24 text-white/60 mx-auto mb-4" fill="white" />
                  <p className="text-white/80 text-lg md:text-xl">Playing trailer...</p>
                  <button
                    onClick={() => setIsPlaying(false)}
                    className="mt-4 text-netflix-light-gray hover:text-white underline"
                  >
                    Exit full screen
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <img
              src={movie.backdropPath}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-t from-[#141414]" />

            <div className="absolute bottom-[15%] left-4 md:left-14 max-w-[550px] z-10">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-5xl lg:text-6xl font-bold text-shadow mb-2"
              >
                {movie.title}
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-3 text-sm md:text-base text-white/80 mb-3"
              >
                <span className="text-green-400 font-semibold">{movie.rating.toFixed(1)} Rating</span>
                <span>{movie.year}</span>
                <span>{movie.duration}</span>
                <span className="border border-white/40 px-1 text-xs">{movie.maturityRating}</span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-sm md:text-base text-white/80 line-clamp-3 mb-5"
              >
                {movie.overview}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-3"
              >
                <button
                  onClick={() => setIsPlaying(true)}
                  className="flex items-center gap-2 bg-white hover:bg-white/80 text-black font-semibold px-6 md:px-8 py-2 md:py-3 rounded text-sm md:text-lg transition-colors"
                >
                  <Play className="w-4 h-4 md:w-5 md:h-5 fill-black" /> Play
                </button>
                <button
                  onClick={() => isInWatchlist ? removeFromWatchlist(movie.id) : addToWatchlist(movie.id)}
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center transition-colors ${
                    isInWatchlist
                      ? "border-netflix-red bg-netflix-red"
                      : "border-white/40 hover:border-white bg-white/20"
                  }`}
                >
                  <Plus className={`w-5 h-5 md:w-6 md:h-6 ${isInWatchlist ? "text-white" : "text-white"}`} />
                </button>
                <button className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white/40 hover:border-white bg-white/20 flex items-center justify-center transition-colors">
                  <ThumbsUp className="w-4 h-4 md:w-5 md:h-5" />
                </button>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 md:p-3 rounded-full border border-white/40 hover:border-white transition-colors ml-auto"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 md:w-5 md:h-5" /> : <Volume2 className="w-4 h-4 md:w-5 md:h-5" />}
                </button>
              </motion.div>
            </div>
          </>
        )}
      </div>

      {/* Movie details grid */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-14 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main info */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl md:text-2xl font-semibold mb-3">About {movie.title}</h2>
              <div className="flex flex-wrap gap-2 mb-3">
                {movie.genres.map((g) => (
                  <span key={g} className="bg-white/10 text-white/80 text-xs md:text-sm px-3 py-1 rounded-full">
                    {g}
                  </span>
                ))}
              </div>
              <p className="text-white/70 text-sm md:text-base leading-relaxed">{movie.overview}</p>
            </div>

            {movie.cast && (
              <div>
                <h3 className="text-lg font-semibold mb-2">Cast</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map((actor) => (
                    <span key={actor} className="text-white/50 text-sm">
                      {actor}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {movie.director && (
              <div className="flex items-center gap-2 text-sm text-white/50">
                <span className="text-white/70 font-medium">Director:</span> {movie.director}
              </div>
            )}
          </div>

          {/* Side info */}
          <div className="space-y-4">
            <div className="bg-[#1a1a1a] rounded-lg p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="font-semibold">{movie.rating.toFixed(1)}</span>
                <span className="text-white/40 text-sm">/ 10</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/60">
                <Clock className="w-4 h-4" />
                <span>{movie.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/60">
                <Calendar className="w-4 h-4" />
                <span>{movie.year}</span>
              </div>
              <div className="pt-3 border-t border-white/10">
                <button
                  onClick={() => isInWatchlist ? removeFromWatchlist(movie.id) : addToWatchlist(movie.id)}
                  className="w-full bg-netflix-red hover:bg-[#f40612] text-white font-semibold py-2.5 rounded transition-colors text-sm"
                >
                  {isInWatchlist ? "Remove from My List" : "Add to My List"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related movies */}
      {relatedMovies.length > 0 && (
        <MovieRow title="More Like This" movies={relatedMovies} />
      )}

      <Footer />
    </div>
  );
}