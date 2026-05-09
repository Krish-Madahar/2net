"use client";

import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/constants";
import { Globe, Camera, MessageCircle, Video } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#141414] border-t border-white/10 text-netflix-gray text-sm px-4 md:px-14 py-10 md:py-16">
      <div className="max-w-[980px] mx-auto">
        {/* Social links */}
        <div className="flex gap-5 mb-6">
          <a href="#" className="hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
          <a href="#" className="hover:text-white transition-colors"><Camera className="w-5 h-5" /></a>
          <a href="#" className="hover:text-white transition-colors"><MessageCircle className="w-5 h-5" /></a>
          <a href="#" className="hover:text-white transition-colors"><Video className="w-5 h-5" /></a>
        </div>

        {/* Link grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-3">
          {FOOTER_LINKS.map((col, i) => (
            <ul key={i} className="space-y-3">
              {col.map((link) => (
                <li key={link}>
                  <Link href="#" className="hover:text-white hover:underline transition-colors text-xs md:text-sm">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>

        {/* Service code */}
        <button className="mt-8 text-netflix-gray hover:text-white text-xs md:text-sm border border-netflix-gray px-4 py-1.5 transition-colors">
          Service Code
        </button>

        <p className="mt-5 text-xs text-netflix-gray">© 2026 2Net, Inc.</p>
      </div>
    </footer>
  );
}