import { create } from "zustand";
import { Movie, WatchProgress } from "@/types/movie";

interface MovieState {
  watchProgress: WatchProgress[];
  searchQuery: string;
  isSearchOpen: boolean;
  selectedGenre: string | null;
  setSearchQuery: (query: string) => void;
  setSearchOpen: (open: boolean) => void;
  setSelectedGenre: (genre: string | null) => void;
  updateProgress: (movieId: string, progress: number, duration: number) => void;
  getProgress: (movieId: string) => WatchProgress | undefined;
}

export const useMovieStore = create<MovieState>()((set, get) => ({
  watchProgress: [],
  searchQuery: "",
  isSearchOpen: false,
  selectedGenre: null,
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSearchOpen: (isSearchOpen) => set({ isSearchOpen }),
  setSelectedGenre: (selectedGenre) => set({ selectedGenre }),
  updateProgress: (movieId, progress, duration) =>
    set((state) => {
      const existing = state.watchProgress.findIndex((p) => p.movieId === movieId);
      const newProgress: WatchProgress = {
        movieId,
        progress,
        duration,
        lastWatched: Date.now(),
        completed: progress / duration > 0.9,
      };
      if (existing >= 0) {
        const updated = [...state.watchProgress];
        updated[existing] = newProgress;
        return { watchProgress: updated };
      }
      return { watchProgress: [...state.watchProgress, newProgress] };
    }),
  getProgress: (movieId) => get().watchProgress.find((p) => p.movieId === movieId),
}));