import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteClient from "./QuoteClient";

export const metadata = {
  title: "Quote Builder | Studio Gifting",
  description: "Build your custom corporate gifting quote. Submit your brief and receive a formal proposal within 4 hours.",
};

export default function QuotePage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-10 sm:py-12 md:py-16">
        {/* Page title */}
        <div className="mb-8 sm:mb-10 md:mb-12 border-b border-charcoal/10 pb-6 sm:pb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-2 uppercase">
            Quote Builder
          </h1>
          <p className="text-charcoal/60 flex items-center gap-2 text-xs sm:text-sm">
            <span>📦</span>
            Review your selection and provide briefing details for your
            specialist.
          </p>
        </div>

        <QuoteClient />
      </main>

      <Footer />
    </>
  );
}
