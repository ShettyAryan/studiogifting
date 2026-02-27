import { Suspense } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductsClient from "./ProductsClient";

export const metadata = {
  title: "Curated Collections | Studio Gifting",
  description: "Browse our curated corporate gift collections — employee welcome, executive suites, wellness, tech, and eco-conscious.",
};

export default function ProductsPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />

      {/* Page header */}
      <header className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 pt-12 sm:pt-16 md:pt-20 pb-8 sm:pb-12">
        <div className="flex flex-col gap-4 sm:gap-6 md:gap-8">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-charcoal tracking-tight">
            Best Gifted This Season
          </h1>
          <p className="text-charcoal/50 text-lg sm:text-xl font-light max-w-2xl">
            Curated with intention. Delivered with precision.
          </p>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 pb-20 sm:pb-24 md:pb-32">
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-64 text-charcoal/40 text-sm uppercase tracking-widest">
              Loading collections…
            </div>
          }
        >
          <ProductsClient />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}
