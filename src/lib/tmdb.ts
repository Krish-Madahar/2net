const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || "";
const TMDB_BASE = "https://api.themoviedb.org/3";

export async function fetchFromTMDB<T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T> {
  const searchParams = new URLSearchParams({ api_key: TMDB_API_KEY, language: "en-US", ...params });
  const url = `${TMDB_BASE}${endpoint}?${searchParams}`;

  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`TMDB API error: ${res.status}`);
  return res.json();
}

export function tmdbImage(path: string, size = "w500"): string {
  if (!path) return "/images/placeholder-poster.jpg";
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

export function tmdbBackdrop(path: string, size = "w1280"): string {
  if (!path) return "/images/placeholder-bg.jpg";
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

export interface TMDBMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
  original_language: string;
  popularity: number;
  video: boolean;
  adult: boolean;
}

export interface TMDBResponse {
  page: number;
  results: TMDBMovie[];
  total_pages: number;
  total_results: number;
}

export async function getTrending(): Promise<TMDBResponse> {
  return fetchFromTMDB<TMDBResponse>("/trending/movie/week");
}

export async function getTopRated(): Promise<TMDBResponse> {
  return fetchFromTMDB<TMDBResponse>("/movie/top_rated");
}

export async function getByGenre(genreId: number): Promise<TMDBResponse> {
  return fetchFromTMDB<TMDBResponse>("/discover/movie", {
    with_genres: String(genreId),
    sort_by: "popularity.desc",
  });
}

export async function getMovieVideos(movieId: number): Promise<{ results: { key: string; type: string; site: string }[] }> {
  return fetchFromTMDB(`/movie/${movieId}/videos`);
}

export async function searchMovies(query: string): Promise<TMDBResponse> {
  return fetchFromTMDB<TMDBResponse>("/search/movie", { query });
}

export async function getMovieDetails(movieId: number): Promise<TMDBMovie & {
  genres: { id: number; name: string }[];
  runtime: number;
  tagline: string;
}> {
  return fetchFromTMDB(`/movie/${movieId}`);
}