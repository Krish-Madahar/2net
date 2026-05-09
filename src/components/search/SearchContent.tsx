"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Mic, X, Filter, Grid, List } from "lucide-react";
import MovieCard from "@/components/browse/MovieCard";
import { searchMockMovies, MOCK_MOVIES } from "@/data/movies";
import { GENRES } from "@/lib/constants";
import { Movie } from "@/types/movie";
import { useDebounce } from "@/hooks/useDebounce";

export default function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Movie[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const debouncedQuery = useDebounce(query, 300);

  const performSearch = useCallback((q: string) => {
    const trimmed = q.trim();
    if (!trimmed) {
      if (selectedGenre) {
        setResults(MOCK_MOVIES.filter((m) => m.genres.includes(selectedGenre)));
      } else {
        setResults(MOCK_MOVIES.slice(0, 20));
      }
      return;
    }
    let found = searchMockMovies(trimmed);
    if (selectedGenre) {
      found = found.filter((m) => m.genres.includes(selectedGenre));
    }
    setResults(found);
  }, [selectedGenre]);

  useEffect(() => {
    performSearch(debouncedQuery);
  }, [debouncedQuery, performSearch]);

  const handleVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("Voice search is not supported in your browser.");
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  return (
    <div className="pt-24 md:pt-28 px-4 md:px-14 pb-8">
      {/* Search bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-[700px] mx-auto"
      >
        <div className="flex items-center gap-3 bg-[#2D2D2D] rounded-lg border border-white/10 focus-within:border-white/30 transition-colors px-4 py-3">
          <Search className="w-5 h-5 text-netflix-gray flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for movies, TV shows, genres..."
            className="flex-1 bg-transparent text-white text-base md:text-lg outline-none placeholder:text-netflix-gray"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery("")} className="text-netflix-gray hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={handleVoiceSearch}
            className={`p-2 rounded-full transition-all ${
              isListening ? "bg-netflix-red text-white animate-pulse" : "text-netflix-gray hover:text-white"
            }`}
          >
            <Mic className="w-5 h-5" />
          </button>
        </div>

        {isListening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-3 text-netflix-light-gray flex items-center justify-center gap-2"
          >
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-0.5 bg-netflix-red rounded-full animate-pulse"
                  style={{ height: `${12 + i * 4}px`, animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
            <span className="text-sm">Listening...</span>
          </motion.div>
        )}

        {/* Filter bar */}
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-full transition-colors ${
              showFilters || selectedGenre ? "bg-white/20 text-white" : "text-netflix-light-gray hover:text-white"
            }`}
          >
            <Filter className="w-4 h-4" />
            Filters
            {selectedGenre && (
              <span className="bg-netflix-red text-white text-xs px-2 py-0.5 rounded-full">1</span>
            )}
          </button>

          <div className="flex items-center bg-[#2D2D2D] rounded-lg overflow-hidden border border-white/10">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 transition-colors ${viewMode === "grid" ? "bg-white/20 text-white" : "text-netflix-gray hover:text-white"}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 transition-colors ${viewMode === "list" ? "bg-white/20 text-white" : "text-netflix-gray hover:text-white"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Genre filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-3"
            >
              <div className="flex flex-wrap gap-2 p-4 bg-[#1a1a1a] rounded-lg border border-white/10">
                <button
                  onClick={() => setSelectedGenre(null)}
                  className={`text-xs px-3 py-1.5 rounded-full transition-colors ${
                    !selectedGenre ? "bg-netflix-red text-white" : "bg-white/10 text-white/70 hover:bg-white/20"
                  }`}
                >
                  All
                </button>
                {GENRES.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(selectedGenre === genre ? null : genre)}
                    className={`text-xs px-3 py-1.5 rounded-full transition-colors ${
                      selectedGenre === genre
                        ? "bg-netflix-red text-white"
                        : "bg-white/10 text-white/70 hover:bg-white/20"
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Results */}
      <div className="mt-8 max-w-[1400px] mx-auto">
        <AnimatePresence mode="wait">
          {debouncedQuery || selectedGenre ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-netflix-light-gray text-sm mb-4"
            >
              {results.length} result{results.length !== 1 ? "s" : ""}
              {debouncedQuery && <> for &quot;{debouncedQuery}&quot;</>}
              {selectedGenre && <> in {selectedGenre}</>}
            </motion.p>
          ) : null}
        </AnimatePresence>

        <motion.div
          key={`${viewMode}-${debouncedQuery}-${selectedGenre}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className={
            viewMode === "grid"
              ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4"
              : "space-y-3"
          }
        >
          {results.map((movie, i) =>
            viewMode === "grid" ? (
              <MovieCard key={movie.id} movie={movie} index={i} />
            ) : (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex gap-4 bg-[#1a1a1a] rounded-lg overflow-hidden hover:bg-[#222] transition-colors cursor-pointer p-3"
                onClick={() => router.push(`/browse/${movie.id}`)}
              >
                <img
                  src={movie.posterPath}
                  alt={movie.title}
                  className="w-16 h-24 object-cover rounded flex-shrink-0"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm mb-1 truncate">{movie.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-white/50 mb-1">
                    <span className="text-green-400">{movie.rating.toFixed(1)}</span>
                    <span>{movie.year}</span>
                    <span>{movie.duration}</span>
                  </div>
                  <p className="text-xs text-white/40 line-clamp-2">{movie.overview}</p>
                </div>
              </motion.div>
            )
          )}

          {results.length === 0 && debouncedQuery && (
            <div className="col-span-full text-center py-20">
              <Search className="w-12 h-12 text-netflix-gray mx-auto mb-4" />
              <h3 className="text-xl font-medium mb-2">No results found</h3>
              <p className="text-netflix-gray">
                Try different keywords or remove filters
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}