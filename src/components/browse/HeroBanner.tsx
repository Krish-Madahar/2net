"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Info, VolumeX, Volume2 } from "lucide-react";
import { MOCK_MOVIES } from "@/data/movies";
import { Movie } from "@/types/movie";

export default function HeroBanner() {
  const [currentMovie, setCurrentMovie] = useState<Movie>(MOCK_MOVIES[0]);
  const [isMuted, setIsMuted] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % MOCK_MOVIES.length;
        setCurrentMovie(MOCK_MOVIES[next]);
        return next;
      });
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[56vw] max-h-[85vh] min-h-[500px] mb-2">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMovie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img
            src={currentMovie.backdropPath}
            alt={currentMovie.title}
            className="w-full h-full object-cover"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 netflix-gradient-hero" />
      <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[#141414] via-[#141414]/60 to-transparent" />

      <motion.div
        key={`info-${currentMovie.id}`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute bottom-[35%] md:bottom-[22%] left-4 md:left-12 max-w-[500px] z-10"
      >
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-shadow mb-2 tracking-tight">
          {currentMovie.title}
        </h1>
        <p className="text-sm md:text-lg text-white/90 text-shadow line-clamp-3 mb-4 leading-relaxed">
          {currentMovie.overview}
        </p>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white hover:bg-white/80 text-black font-semibold px-5 md:px-8 py-1.5 md:py-2.5 rounded-md text-sm md:text-lg transition-colors">
            <Play className="w-4 h-4 md:w-5 md:h-5 fill-black" /> Play
          </button>
          <button className="flex items-center gap-2 bg-white/30 hover:bg-white/20 text-white font-semibold px-5 md:px-6 py-1.5 md:py-2.5 rounded-md text-sm md:text-lg transition-colors">
            <Info className="w-4 h-4 md:w-5 md:h-5" /> More Info
          </button>
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 md:p-3 rounded-full border border-white/40 hover:border-white transition-colors ml-2"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX className="w-4 h-4 md:w-5 md:h-5" /> : <Volume2 className="w-4 h-4 md:w-5 md:h-5" />}
          </button>
        </div>

        <div className="mt-3">
          <span className="text-xs md:text-sm border-l-2 border-l-white/60 pl-2 text-white/70">
            {currentMovie.maturityRating}
          </span>
        </div>
      </motion.div>
    </div>
  );
}