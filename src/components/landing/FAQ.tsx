"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_DATA } from "@/lib/constants";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-14 md:py-20 px-4 md:px-14 bg-[#141414]">
      <div className="max-w-[850px] mx-auto">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-2">
          {FAQ_DATA.map((item, i) => (
            <div key={i} className="bg-[#2D2D2D] hover:bg-[#4a4a4a] transition-colors">
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-6 py-5 md:py-6 text-left"
              >
                <span className="text-lg md:text-2xl font-medium pr-4">{item.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <Plus className="w-7 h-7 md:w-9 md:h-9" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      <div className="border-t border-black pt-5">
                        <p className="text-lg md:text-2xl">{item.answer}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Email signup in FAQ */}
        <div className="mt-12 text-center">
          <p className="text-lg md:text-xl mb-5">
            Ready to watch? Enter your email to create or restart your membership.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 max-w-[600px] mx-auto">
            <div className="relative flex-1">
              <input
                type="email"
                placeholder=" "
                className="w-full bg-black/50 border border-white/50 text-white text-base px-4 pt-6 pb-2 rounded-md outline-none focus:border-white focus:ring-1 focus:ring-white transition-all duration-200 peer"
              />
              <label className="absolute left-4 top-4 text-netflix-light-gray text-base pointer-events-none transition-all duration-200 peer-focus:top-1.5 peer-focus:text-xs peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs">
                Email address
              </label>
            </div>
            <button className="bg-netflix-red hover:bg-[#f40612] text-white font-semibold text-xl px-6 py-3.5 rounded-md flex items-center justify-center gap-2 transition-colors">
              Get Started <Plus className="w-5 h-5 rotate-45" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}