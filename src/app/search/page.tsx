import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SearchContent from "@/components/search/SearchContent";

export default function SearchPage() {
  return (
    <div className="bg-[#141414] min-h-screen">
      <Navbar variant="browse" />
      <Suspense
        fallback={
          <div className="pt-24 md:pt-28 px-4 md:px-14 pb-8 flex items-center justify-center min-h-[50vh]">
            <div className="w-8 h-8 border-2 border-netflix-red border-t-transparent rounded-full animate-spin" />
          </div>
        }
      >
        <SearchContent />
      </Suspense>
      <Footer />
    </div>
  );
}