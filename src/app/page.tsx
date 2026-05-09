"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/landing/Hero";
import FAQ from "@/components/landing/FAQ";
import Pricing from "@/components/landing/Pricing";
import { motion } from "framer-motion";
import { Monitor, Tv, Download, Users } from "lucide-react";

const features = [
  {
    icon: Tv,
    title: "Enjoy on your TV",
    desc: "Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.",
    img: "https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/tv.png",
    video: "https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-tv-0819.m4v",
    reverse: false,
  },
  {
    icon: Download,
    title: "Download your shows to watch offline",
    desc: "Save your favorites easily and always have something to watch.",
    img: "https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/mobile-0819.jpg",
    reverse: true,
  },
  {
    icon: Monitor,
    title: "Watch everywhere",
    desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
    img: "https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/device-pile.png",
    video: "https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-devices.m4v",
    reverse: false,
  },
  {
    icon: Users,
    title: "Create profiles for kids",
    desc: "Send kids on adventures with their favorite characters in a space made just for them — free with your membership.",
    img: "https://occ-0-2483-3646.1.nflxso.net/dnm/api/v6/19OhWN2dO19C0TCxoaG8a1N7Dc/AAAABVr8nYuAg0xDpXDv0VI9HUoH7r2aGp4TKRCsKNQrMwxzTtr-NlwOdHeMP8n3oBqHhGPaQH4YfNNa1CkLb7CqH5l9Nl5M.png?r=5a7",
    reverse: true,
  },
];

export default function LandingPage() {
  return (
    <div className="bg-[#141414]">
      <Navbar variant="landing" />
      <Hero />

      {features.map((feature, i) => (
        <section key={i} className="border-t-[8px] border-[#232323]">
          <div className="max-w-[1200px] mx-auto px-6 md:px-14">
            <div
              className={`flex flex-col ${
                feature.reverse ? "md:flex-row-reverse" : "md:flex-row"
              } items-center gap-8 md:gap-16 py-14 md:py-20`}
            >
              <motion.div
                initial={{ opacity: 0, x: feature.reverse ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className="flex-1 text-center md:text-left"
              >
                <h2 className="text-[1.75rem] md:text-4xl lg:text-5xl font-black mb-4">{feature.title}</h2>
                <p className="text-lg md:text-2xl text-white/80">{feature.desc}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className="flex-1 relative max-w-[500px] w-full"
              >
                <img
                  src={feature.img}
                  alt={feature.title}
                  className="relative z-10 w-full"
                  loading="lazy"
                />
                {"video" in feature && feature.video && (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[73%] z-0"
                  >
                    <source src={feature.video} type="video/mp4" />
                  </video>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      <div className="border-t-[8px] border-[#232323]">
        <Pricing />
      </div>
      <div className="border-t-[8px] border-[#232323]">
        <FAQ />
      </div>
      <Footer />
    </div>
  );
}