import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AppUser, UserProfileData } from "@/types/user";

interface AuthState {
  user: AppUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  currentProfile: UserProfileData | null;
  setUser: (user: AppUser | null) => void;
  setLoading: (loading: boolean) => void;
  setCurrentProfile: (profile: UserProfileData | null) => void;
  logout: () => void;
  addToWatchlist: (movieId: string) => void;
  removeFromWatchlist: (movieId: string) => void;
  addToRecentlyWatched: (movieId: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      currentProfile: null,
      setUser: (user) =>
        set({
          user,
          isAuthenticated: !!user,
          isLoading: false,
        }),
      setLoading: (isLoading) => set({ isLoading }),
      setCurrentProfile: (currentProfile) => set({ currentProfile }),
      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
          currentProfile: null,
        }),
      addToWatchlist: (movieId) =>
        set((state) => {
          if (!state.user) return state;
          const watchlist = state.user.watchlist.includes(movieId)
            ? state.user.watchlist
            : [...state.user.watchlist, movieId];
          return { user: { ...state.user, watchlist } };
        }),
      removeFromWatchlist: (movieId) =>
        set((state) => {
          if (!state.user) return state;
          return {
            user: {
              ...state.user,
              watchlist: state.user.watchlist.filter((id) => id !== movieId),
            },
          };
        }),
      addToRecentlyWatched: (movieId) =>
        set((state) => {
          if (!state.user) return state;
          const recentlyWatched = [
            movieId,
            ...state.user.recentlyWatched.filter((id) => id !== movieId),
          ].slice(0, 20);
          return { user: { ...state.user, recentlyWatched } };
        }),
    }),
    { name: "2net-auth" }
  )
);