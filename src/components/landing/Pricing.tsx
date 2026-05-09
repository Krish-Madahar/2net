"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PRICING_TIERS } from "@/lib/constants";

export default function Pricing() {
  return (
    <section className="py-14 md:py-20 px-4 md:px-14 bg-[#141414]">
      <div className="max-w-[980px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-center mb-4">
            A Plan To Suit Your Needs
          </h2>
          <p className="text-netflix-light-gray text-center text-lg mb-10">
            Choose the perfect plan for your entertainment needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {PRICING_TIERS.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-gradient-to-b from-[#1E1E2A] to-[#141420] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col hover:border-netflix-red/40 hover:shadow-[0_0_30px_rgba(229,9,20,0.15)] transition-all duration-300"
            >
              {i === 2 && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-netflix-red text-white text-xs font-semibold px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-lg md:text-xl font-semibold mb-1">{tier.name}</h3>
              <p className="text-netflix-light-gray text-sm mb-4">{tier.quality}</p>
              <p className="text-3xl md:text-4xl font-bold mb-6">
                {tier.price}
                <span className="text-netflix-gray text-sm font-normal"> /month</span>
              </p>
              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm md:text-base text-netflix-light-gray">
                    <Check className="w-4 h-4 text-netflix-red flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded font-semibold transition-all ${
                  i === 2
                    ? "bg-netflix-red hover:bg-[#f40612] text-white"
                    : "bg-white/10 hover:bg-white/20 text-white"
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}