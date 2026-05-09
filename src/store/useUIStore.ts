import { create } from "zustand";

interface UIState {
  isNavbarVisible: boolean;
  isNavbarScrolled: boolean;
  isVideoPlayerOpen: boolean;
  currentPlayerId: string | null;
  showIntro: boolean;
  setNavbarVisible: (visible: boolean) => void;
  setNavbarScrolled: (scrolled: boolean) => void;
  openVideoPlayer: (movieId: string) => void;
  closeVideoPlayer: () => void;
  setShowIntro: (show: boolean) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  isNavbarVisible: true,
  isNavbarScrolled: false,
  isVideoPlayerOpen: false,
  currentPlayerId: null,
  showIntro: true,
  setNavbarVisible: (isNavbarVisible) => set({ isNavbarVisible }),
  setNavbarScrolled: (isNavbarScrolled) => set({ isNavbarScrolled }),
  openVideoPlayer: (currentPlayerId) => set({ isVideoPlayerOpen: true, currentPlayerId }),
  closeVideoPlayer: () => set({ isVideoPlayerOpen: false, currentPlayerId: null }),
  setShowIntro: (showIntro) => set({ showIntro }),
}));