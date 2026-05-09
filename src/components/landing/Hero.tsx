"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function Hero() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  return (
    <section className="relative h-[700px] md:h-[750px] lg:h-[90vh] min-h-[600px] flex items-center">
      <div className="absolute inset-0">
        <img
          src="https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg"
          alt="2Net Hero"
          className="w-full h-full object-cover object-center"
          fetchPriority="high"
          sizes="100vw"
        />
      </div>

      <div className="absolute inset-0 netflix-gradient-hero" />
      <div className="absolute bottom-0 left-0 right-0 netflix-gradient-bottom h-[200px]" />

      <div className="relative z-10 max-w-[980px] mx-auto px-6 md:px-14 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-[640px] pt-16 md:pt-0"
        >
          <h1 className="text-[2rem] md:text-5xl lg:text-6xl font-black text-shadow leading-tight mb-4">
            Unlimited movies, TV shows, and more
          </h1>
          <p className="text-lg md:text-2xl font-medium mb-5 text-shadow">
            Watch anywhere. Cancel anytime.
          </p>
          <p className="text-lg md:text-xl mb-5 text-shadow text-white/90">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5 max-w-[600px]">
            <div className="relative flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder=" "
                className="w-full bg-black/50 border border-white/50 text-white text-base px-4 pt-6 pb-2 rounded-md outline-none focus:border-white focus:ring-1 focus:ring-white transition-all duration-200 peer"
              />
              <label className="absolute left-4 top-4 text-netflix-light-gray text-base pointer-events-none transition-all duration-200 peer-focus:top-1.5 peer-focus:text-xs peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs">
                Email address
              </label>
            </div>
            <button
              onClick={() => email.trim() && router.push("/signup?email=" + encodeURIComponent(email))}
              className="bg-netflix-red hover:bg-[#f40612] text-white font-semibold text-xl px-6 py-3.5 rounded-md flex items-center justify-center gap-2 transition-colors group whitespace-nowrap"
            >
              Get Started
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}