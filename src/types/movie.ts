export interface Movie {
  id: string;
  title: string;
  overview: string;
  posterPath: string;
  backdropPath: string;
  trailerUrl?: string;
  previewUrl?: string;
  rating: number;
  year: number;
  duration: string;
  genres: string[];
  isNetflixOriginal?: boolean;
  isTrending?: boolean;
  isTopRated?: boolean;
  maturityRating?: string;
  cast?: string[];
  director?: string;
}

export interface MovieCategory {
  id: string;
  title: string;
  movies: Movie[];
}

export interface UserProfile {
  id: string;
  name: string;
  avatarUrl: string;
  color: string;
  isKids?: boolean;
}

export interface WatchProgress {
  movieId: string;
  progress: number;
  duration: number;
  lastWatched: number;
  completed: boolean;
}

export interface ContinueWatching extends WatchProgress {
  movie: Movie;
}