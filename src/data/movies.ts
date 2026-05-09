import { Movie, MovieCategory } from "@/types/movie";

export const MOCK_MOVIES: Movie[] = [
  {
    id: "1",
    title: "Stranger Things",
    overview:
      "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskT.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=b9EkMc79ZSU",
    previewUrl: "/videos/stranger-things-preview.mp4",
    rating: 8.7,
    year: 2016,
    duration: "4 Seasons",
    genres: ["Drama", "Fantasy", "Horror"],
    isNetflixOriginal: true,
    isTrending: true,
    maturityRating: "TV-14",
    cast: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder"],
    director: "The Duffer Brothers",
  },
  {
    id: "2",
    title: "The Dark Knight",
    overview:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911BytEM6aXqB0T.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/nMKdUUepR0i5zn0y1T4CsSB5ecy.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=EXeTwQWrcwY",
    previewUrl: "/videos/dark-knight-preview.mp4",
    rating: 9.0,
    year: 2008,
    duration: "2h 32m",
    genres: ["Action", "Crime", "Drama"],
    isTopRated: true,
    maturityRating: "PG-13",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
    director: "Christopher Nolan",
  },
  {
    id: "3",
    title: "Inception",
    overview:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=YoHD9XEInc0",
    previewUrl: "/videos/inception-preview.mp4",
    rating: 8.8,
    year: 2010,
    duration: "2h 28m",
    genres: ["Action", "Science Fiction", "Thriller"],
    isTopRated: true,
    maturityRating: "PG-13",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
    director: "Christopher Nolan",
  },
  {
    id: "4",
    title: "The Crown",
    overview:
      "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/1B43g2YkIJ6cJoPuFvZQJ3bNf1J.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/1ZwrFyQ9k1N4bNp9U4KZ3M9K1Nx.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=JWtnJjn6nx0",
    previewUrl: "/videos/the-crown-preview.mp4",
    rating: 8.6,
    year: 2016,
    duration: "6 Seasons",
    genres: ["Drama", "History"],
    isNetflixOriginal: true,
    isTrending: true,
    maturityRating: "TV-MA",
    cast: ["Claire Foy", "Olivia Colman", "Imelda Staunton"],
    director: "Peter Morgan",
  },
  {
    id: "5",
    title: "The Conjuring",
    overview:
      "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/jICV1qKdOqS7T0x6P6x8y6zW8oM.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=k10ETZ41q5o",
    previewUrl: "/videos/the-conjuring-preview.mp4",
    rating: 7.5,
    year: 2013,
    duration: "1h 52m",
    genres: ["Horror", "Thriller"],
    maturityRating: "R",
    cast: ["Patrick Wilson", "Vera Farmiga", "Ron Livingston"],
    director: "James Wan",
  },
  {
    id: "6",
    title: "Interstellar",
    overview:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=zSWdZVtXT7E",
    previewUrl: "/videos/interstellar-preview.mp4",
    rating: 8.7,
    year: 2014,
    duration: "2h 49m",
    genres: ["Adventure", "Drama", "Science Fiction"],
    isTopRated: true,
    maturityRating: "PG-13",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    director: "Christopher Nolan",
  },
  {
    id: "7",
    title: "Wednesday",
    overview:
      "Wednesday Addams is sent to Nevermore Academy, a bizarre boarding school where she attempts to master her psychic powers, stop a monstrous killing spree, and solve the supernatural mystery.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/iHSwvRVsRyxpX7FEpYJmh7z3F2T.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=Di310WS8zLk",
    previewUrl: "/videos/wednesday-preview.mp4",
    rating: 8.1,
    year: 2022,
    duration: "1 Season",
    genres: ["Comedy", "Fantasy", "Mystery"],
    isNetflixOriginal: true,
    isTrending: true,
    maturityRating: "TV-14",
    cast: ["Jenna Ortega", "Gwendoline Christie", "Riki Lindhome"],
    director: "Tim Burton",
  },
  {
    id: "8",
    title: "The Matrix",
    overview:
      "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/fNG7i7RqMErkcqhohV2a6cV4Ehk.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=vKQi3bBA1y8",
    previewUrl: "/videos/matrix-preview.mp4",
    rating: 8.7,
    year: 1999,
    duration: "2h 16m",
    genres: ["Action", "Science Fiction"],
    maturityRating: "R",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    director: "The Wachowskis",
  },
  {
    id: "9",
    title: "Bridgerton",
    overview:
      "Wealth, lust, and betrayal set in the backdrop of Regency era England, seen through the eyes of the powerful Bridgerton family.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/tKxS2x2h0VjqFk6x0J4VQx1z3Yr.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/1n9J3qW3Rz6V5t8Jq2K0Yz8H1Pw.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=gpv7ayp5H3A",
    previewUrl: "/videos/bridgerton-preview.mp4",
    rating: 7.4,
    year: 2020,
    duration: "3 Seasons",
    genres: ["Drama", "Romance"],
    isNetflixOriginal: true,
    maturityRating: "TV-MA",
    cast: ["Phoebe Dynevor", "Regé-Jean Page", "Nicola Coughlan"],
    director: "Shonda Rhimes",
  },
  {
    id: "10",
    title: "Joker",
    overview:
      "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society, leading him to embark on a downward spiral of revolution and bloody crime.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/n6bUvigpBT0gVBMCM9BQqWz6q4n.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=zAGVQLHvwOY",
    previewUrl: "/videos/joker-preview.mp4",
    rating: 8.4,
    year: 2019,
    duration: "2h 2m",
    genres: ["Crime", "Drama", "Thriller"],
    isTopRated: true,
    maturityRating: "R",
    cast: ["Joaquin Phoenix", "Robert De Niro", "Zazie Beetz"],
    director: "Todd Phillips",
  },
  {
    id: "11",
    title: "Squid Game",
    overview:
      "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits with deadly high stakes.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K4iNXDpjwJYh.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/kYS7pLE4h4TFu2n1P2p0Y3M9N1x.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=oqxAJKy0ii4",
    previewUrl: "/videos/squid-game-preview.mp4",
    rating: 8.0,
    year: 2021,
    duration: "1 Season",
    genres: ["Drama", "Thriller", "Mystery"],
    isNetflixOriginal: true,
    isTrending: true,
    maturityRating: "TV-MA",
    cast: ["Lee Jung-jae", "Park Hae-soo", "Jung Ho-yeon"],
    director: "Hwang Dong-hyuk",
  },
  {
    id: "12",
    title: "The Shawshank Redemption",
    overview:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/kXfqcdQKBMJv2Q6y0Go1tsGEsmtFryD.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=6hB3S9bIaco",
    previewUrl: "/videos/shawshank-preview.mp4",
    rating: 9.3,
    year: 1994,
    duration: "2h 22m",
    genres: ["Drama"],
    isTopRated: true,
    maturityRating: "R",
    cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
    director: "Frank Darabont",
  },
  {
    id: "13",
    title: "Money Heist",
    overview:
      "A criminal mastermind who goes by 'The Professor' has a plan to pull off the biggest heist in history – to print billions of euros in the Royal Mint of Spain.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbMIz6sHuvu2x8kz.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/xGexTKCQklCPL5mQhA5L5Xx8z8k.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=_InqQJRqGW4",
    previewUrl: "/videos/money-heist-preview.mp4",
    rating: 8.2,
    year: 2017,
    duration: "5 Seasons",
    genres: ["Crime", "Drama", "Thriller"],
    isNetflixOriginal: true,
    maturityRating: "TV-MA",
    cast: ["Álvaro Morte", "Úrsula Corberó", "Pedro Alonso"],
    director: "Álex Pina",
  },
  {
    id: "14",
    title: "Get Out",
    overview:
      "A young African-American visits his white girlfriend's parents for the weekend, where his simmering uneasiness about their reception of him eventually reaches a boiling point.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/tFXcEccSQMfLlfEXZQ4kz0WZ4Kt.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/A4IzN5L8y7I8z2N3Y4M5x6J7K8L9.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=DzfpyUB60YY",
    previewUrl: "/videos/get-out-preview.mp4",
    rating: 7.8,
    year: 2017,
    duration: "1h 44m",
    genres: ["Horror", "Mystery", "Thriller"],
    maturityRating: "R",
    cast: ["Daniel Kaluuya", "Allison Williams", "Bradley Whitford"],
    director: "Jordan Peele",
  },
  {
    id: "15",
    title: "The Witcher",
    overview:
      "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/7vjaCdMw15Ftvq8nT3PkFpGBvJZ.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/jBJWaqoSCj4s7X8S8M0ZgQ3k1zR.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=ndl1W4ltcmg",
    previewUrl: "/videos/the-witcher-preview.mp4",
    rating: 8.0,
    year: 2019,
    duration: "3 Seasons",
    genres: ["Action", "Adventure", "Fantasy"],
    isNetflixOriginal: true,
    maturityRating: "TV-MA",
    cast: ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
    director: "Lauren Schmidt Hissrich",
  },
  {
    id: "16",
    title: "The Dark Knight Rises",
    overview:
      "Eight years after the Joker's reign of anarchy, Batman must emerge from his exile to save Gotham City from the brutal guerrilla terrorist Bane.",
    posterPath:
      "https://image.tmdb.org/t/p/w500/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg",
    backdropPath:
      "https://image.tmdb.org/t/p/w1280/sRkH2x1v9M8t4N6p0Q3r5W7y0Z1b.jpg",
    trailerUrl: "https://www.youtube.com/watch?v=GokKUqLcvD8",
    previewUrl: "/videos/dark-knight-rises-preview.mp4",
    rating: 8.4,
    year: 2012,
    duration: "2h 44m",
    genres: ["Action", "Thriller", "Drama"],
    maturityRating: "PG-13",
    cast: ["Christian Bale", "Tom Hardy", "Anne Hathaway"],
    director: "Christopher Nolan",
  },
];

export const MOVIE_CATEGORIES: MovieCategory[] = [
  {
    id: "trending",
    title: "Trending Now",
    movies: MOCK_MOVIES.filter((m) => m.isTrending),
  },
  {
    id: "top-rated",
    title: "Top Rated",
    movies: MOCK_MOVIES.filter((m) => m.isTopRated),
  },
  {
    id: "netflix-originals",
    title: "2Net Originals",
    movies: MOCK_MOVIES.filter((m) => m.isNetflixOriginal),
  },
  {
    id: "action",
    title: "Action",
    movies: MOCK_MOVIES.filter((m) => m.genres.includes("Action")),
  },
  {
    id: "horror",
    title: "Horror",
    movies: MOCK_MOVIES.filter((m) => m.genres.includes("Horror")),
  },
  {
    id: "comedy",
    title: "Comedy",
    movies: MOCK_MOVIES.filter((m) => m.genres.includes("Comedy")),
  },
  {
    id: "sci-fi",
    title: "Sci-Fi & Fantasy",
    movies: MOCK_MOVIES.filter(
      (m) => m.genres.includes("Science Fiction") || m.genres.includes("Fantasy")
    ),
  },
  {
    id: "drama",
    title: "Drama",
    movies: MOCK_MOVIES.filter((m) => m.genres.includes("Drama")),
  },
];

export const CONTINUE_WATCHING: Movie[] = MOCK_MOVIES.slice(0, 6);

export function getMovieById(id: string): Movie | undefined {
  return MOCK_MOVIES.find((m) => m.id === id);
}

export function getMoviesByGenre(genre: string): Movie[] {
  return MOCK_MOVIES.filter((m) => m.genres.includes(genre));
}

export function searchMockMovies(query: string): Movie[] {
  const lower = query.toLowerCase();
  return MOCK_MOVIES.filter(
    (m) =>
      m.title.toLowerCase().includes(lower) ||
      m.overview.toLowerCase().includes(lower) ||
      m.genres.some((g) => g.toLowerCase().includes(lower)) ||
      m.cast?.some((c) => c.toLowerCase().includes(lower))
  );
}