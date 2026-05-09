"use client";

import { useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MovieCard from "./MovieCard";
import { Movie } from "@/types/movie";

interface Props {
  title: string;
  movies: Movie[];
}

export default function MovieRow({ title, movies }: Props) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const updateArrows = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    setShowLeftArrow(el.scrollLeft > 20);
    setShowRightArrow(el.scrollLeft < el.scrollWidth - el.clientWidth - 20);
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = rowRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.75;
    el.scrollBy({
      left: dir === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="relative -mt-2 md:-mt-8 lg:-mt-16 mb-4 md:mb-6 group/row"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h2 className="text-lg md:text-xl lg:text-2xl font-semibold mb-2 px-4 md:px-12 text-white/90">
        {title}
      </h2>

      <div className="relative">
        {showLeftArrow && isHovered && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-0 bottom-0 z-20 w-12 md:w-14 bg-black/40 hover:bg-black/70 flex items-center justify-center transition-all"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
          </button>
        )}

        <div
          ref={rowRef}
          onScroll={updateArrows}
          className="movie-row-container flex gap-1 md:gap-1.5 overflow-x-auto overflow-y-visible px-4 md:px-12 py-16"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {movies.map((movie, i) => (
            <div key={movie.id} style={{ scrollSnapAlign: "start" }}>
              <MovieCard movie={movie} index={i} />
            </div>
          ))}
        </div>

        {showRightArrow && isHovered && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-0 bottom-0 z-20 w-12 md:w-14 bg-black/40 hover:bg-black/70 flex items-center justify-center transition-all"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
          </button>
        )}
      </div>
    </div>
  );
}