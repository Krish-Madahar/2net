"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Play, Plus, ThumbsUp, ChevronDown } from "lucide-react";
import { Movie } from "@/types/movie";
import { formatRating } from "@/lib/utils";
import { useAuthStore } from "@/store/useAuthStore";
import { useUIStore } from "@/store/useUIStore";

interface Props {
  movie: Movie;
  index: number;
}

export default function MovieCard({ movie, index }: Props) {
  const [isHovered, setIsHovered] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { user, addToWatchlist, removeFromWatchlist } = useAuthStore();
  const { openVideoPlayer } = useUIStore();

  const isInWatchlist = user?.watchlist.includes(movie.id) ?? false;

  const handleMouseEnter = useCallback(() => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    hoverTimer.current = setTimeout(() => {
      setIsHovered(true);
      setTimeout(() => setShowPreview(true), 400);
    }, 600);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setIsHovered(false);
    setShowPreview(false);
  }, []);

  const toggleWatchlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInWatchlist) removeFromWatchlist(movie.id);
    else addToWatchlist(movie.id);
  };

  return (
    <div
      className="relative flex-shrink-0"
      style={{ width: 220, zIndex: isHovered ? 30 : 1 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        className="relative rounded-sm overflow-visible"
        style={{
          transform: isHovered ? "scale(1.5) translateY(-40px)" : "scale(1) translateY(0)",
          transition: "transform 0.35s cubic-bezier(0.33, 0, 0.1, 1)",
          zIndex: isHovered ? 30 : 1,
          boxShadow: isHovered
            ? "0 10px 30px rgba(0,0,0,0.9), 0 0 0 2px rgba(255,255,255,0.08)"
            : "none",
        }}
      >
        <div
          className="aspect-[2/3] bg-[#2D2D2D] rounded-sm overflow-hidden cursor-pointer"
          onClick={() => openVideoPlayer(movie.id)}
        >
          <img
            src={movie.posterPath}
            alt={movie.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />

          {/* Bottom gradient on hover */}
          {isHovered && (
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#181818] via-[#181818]/60 to-transparent" />
          )}
        </div>

        {/* Expanded hover content */}
        {isHovered && (
          <div
            className="absolute -bottom-1 left-0 right-0 bg-[#181818] rounded-b-sm shadow-lg"
            style={{ transform: "translateY(100%)", zIndex: 31 }}
          >
            <div className="p-2.5">
              <div className="flex items-center gap-1.5 mb-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openVideoPlayer(movie.id);
                  }}
                  className="w-8 h-8 rounded-full bg-white hover:bg-white/80 flex items-center justify-center transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-black text-black ml-0.5" />
                </button>
                <button
                  onClick={toggleWatchlist}
                  className={`w-8 h-8 rounded-full border-2 border-white/40 hover:border-white flex items-center justify-center transition-colors ${
                    isInWatchlist ? "bg-netflix-red border-netflix-red" : ""
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="w-8 h-8 rounded-full border-2 border-white/40 hover:border-white flex items-center justify-center transition-colors ml-auto"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2 mb-1">
                <span className="text-green-400 font-semibold text-[10px]">
                  {formatRating(movie.rating)} Rating
                </span>
                <span className="text-white/50 text-[10px]">{movie.duration}</span>
              </div>

              <div className="flex items-center gap-1 flex-wrap">
                {movie.genres.slice(0, 2).map((g) => (
                  <span key={g} className="text-white/60 text-[10px]">
                    {g}
                  </span>
                ))}
                <span className="text-white/40 text-[10px]">HD</span>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}