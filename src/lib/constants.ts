export const COLLAGE_IMAGES = [
  "https://image.tmdb.org/t/p/w342/dDlEmu3EZ0Pgg93K4iNXDpjwJYh.jpg",
  "https://image.tmdb.org/t/p/w342/reEMJA1uzscCbMIz6sHuvu2x8kz.jpg",
  "https://image.tmdb.org/t/p/w342/7vjaCdMw15Ftvq8nT3PkFpGBvJZ.jpg",
  "https://image.tmdb.org/t/p/w342/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg",
  "https://image.tmdb.org/t/p/w342/tKxS2x2h0VjqFk6x0J4VQx1z3Yr.jpg",
  "https://image.tmdb.org/t/p/w342/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
];

export const PROFILE_COLORS = [
  "#E50914", "#1E90FF", "#FF6347", "#32CD32",
  "#FFD700", "#8A2BE2", "#FF69B4", "#00CED1",
];

export const PROFILE_AVATARS = [
  "https://occ-0-2483-3646.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABfNXUMVXGhnCZwPI1SghnGpmUgqS_J-owEfYjNlLmGx0j5j6kGjH1g4qHw8zPw8tH1J2Q9zPxM0xK0yN0.png?r=4a8",
  "https://occ-0-2483-3646.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABQZ0LxQ9s3zQj8lD5nKqX4pG1vR2mH7wN0j1J8dF0wB2pV4tC5xM6nD7sQ9tA2uI3gR8kK1mN0xP3vS0wC0dE.png?r=39f",
  "https://occ-0-2483-3646.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABTYctvv4D1gL0pG0l1h0G4w9j0f1g0n0p0q0r0s0t0u0v0w0x0y0z0a1b2c3d4e5f6.png?r=db6",
  "https://occ-0-2483-3646.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABURoU9gG1gL0h0i1j2k3l4m5n6o7p8q9r0s1t2u3v4w5x6y7z8a9b0c1d2.png?r=1a7",
];

export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export const TMDB_POSTER_SIZES = {
  small: "w185",
  medium: "w342",
  large: "w500",
  original: "original",
} as const;

export const TMDB_BACKDROP_SIZES = {
  small: "w780",
  large: "w1280",
  original: "original",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/browse" },
  { label: "TV Shows", href: "/browse/tv" },
  { label: "Movies", href: "/browse/movies" },
  { label: "New & Popular", href: "/browse/latest" },
  { label: "My List", href: "/my-list" },
  { label: "Browse by Languages", href: "/browse/audio" },
] as const;

export const GENRES = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Family",
  "Fantasy",
  "History",
  "Horror",
  "Music",
  "Mystery",
  "Romance",
  "Science Fiction",
  "Thriller",
  "War",
  "Western",
] as const;

export const FAQ_DATA = [
  {
    question: "What is 2Net?",
    answer:
      "2Net is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want – all for one low monthly price. There's always something new to discover and new TV shows and movies are added every week!",
  },
  {
    question: "How much does 2Net cost?",
    answer:
      "Watch 2Net on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from $9.99 to $24.99 a month. No extra costs, no contracts.",
  },
  {
    question: "Where can I watch?",
    answer:
      "Watch anywhere, anytime. Sign in with your 2Net account to watch instantly on the web from your personal computer or on any internet-connected device that offers the 2Net app, including smart TVs, smartphones, tablets, streaming media players, and game consoles. You can also download your favorite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection.",
  },
  {
    question: "How do I cancel?",
    answer:
      "2Net is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
  },
  {
    question: "What can I watch on 2Net?",
    answer:
      "2Net has an extensive library of feature films, documentaries, TV shows, anime, award-winning 2Net originals, and more. Watch as much as you want, anytime you want.",
  },
  {
    question: "Is 2Net good for kids?",
    answer:
      "The 2Net Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don't want kids to see.",
  },
] as const;

export const PRICING_TIERS = [
  {
    name: "Standard with ads",
    price: "$9.99",
    quality: "1080p",
    features: [
      "Ad-supported, all but a few movies and TV shows available",
      "Unlimited mobile games",
      "Watch on 2 supported devices at a time",
      "Watch in 1080p (Full HD)",
    ],
  },
  {
    name: "Standard",
    price: "$18.99",
    quality: "1080p",
    features: [
      "Unlimited ad-free movies and TV shows",
      "Unlimited mobile games",
      "Watch on 2 supported devices at a time",
      "Watch in 1080p (Full HD)",
      "Download on 2 supported devices at a time",
    ],
  },
  {
    name: "Premium",
    price: "$24.99",
    quality: "4K + HDR",
    features: [
      "Unlimited ad-free movies and TV shows",
      "Unlimited mobile games",
      "Watch on 6 supported devices at a time",
      "Watch in 4K (Ultra HD) + HDR",
      "Download on 6 supported devices at a time",
      "2Net spatial audio",
    ],
  },
] as const;

export const FOOTER_LINKS = [
  [
    "FAQ",
    "Investor Relations",
    "Privacy",
    "Speed Test",
  ],
  [
    "Help Center",
    "Jobs",
    "Cookie Preferences",
    "Legal Notices",
  ],
  [
    "Account",
    "Ways to Watch",
    "Corporate Information",
    "Only on 2Net",
  ],
  [
    "Media Center",
    "Terms of Use",
    "Contact Us",
  ],
] as const;