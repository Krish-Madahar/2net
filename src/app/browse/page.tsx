"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroBanner from "@/components/browse/HeroBanner";
import MovieRow from "@/components/browse/MovieRow";
import { BrowsePageSkeleton } from "@/components/shared/Skeleton";
import { MOVIE_CATEGORIES } from "@/data/movies";

export default function BrowsePage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <BrowsePageSkeleton />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-[#141414] min-h-screen"
    >
      <Navbar variant="browse" />
      <HeroBanner />

      <div className="relative z-10">
        {MOVIE_CATEGORIES.map((cat, i) => (
          <MovieRow key={cat.id} title={cat.title} movies={cat.movies} />
        ))}
      </div>

      <Footer />
    </motion.div>
  );
}