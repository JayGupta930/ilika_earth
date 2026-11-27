import Link from "next/link";
import { CardHoverEffectDemo } from "@/components/HoverCard";
import ClosingBrandCta from "@/components/ClosingBrandCta";
import EnterprisePricing from "@/components/EnterprisePricing";
import { createPageMetadata } from "@/lib/site";
// import Pricing from "@/components/Pricing";

export const metadata = createPageMetadata({
  title: "AI & IoT Sustainability Solutions",
  description: "Ilika Earth helps organizations manage ESG data, greenhouse gas emissions, machinery performance, and sustainability reporting with AI and IoT.",
  path: "/",
});

export default function Home() {
  return (
    <div className="font-sans min-h-screen">
      <link rel="preload" as="image" href="/Image/heroone-optimized.webp" fetchPriority="high" />
      {/* Hero Section */}
      <div
        className="relative min-h-screen overflow-hidden bg-cover bg-center bg-no-repeat py-20"
        style={{ backgroundImage: "url('/Image/heroone-optimized.webp')" }}
      >
        <div className="absolute inset-0 bg-white/10" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          <div className="text-center">
            <div className="flex justify-center mb-8">
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Basifying a{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-green-600 bg-clip-text text-transparent">
                Greener Tomorrow
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Leading sustainable innovation for a cleaner, more efficient future. 
              Join us in our mission to create environmental solutions that matter.
            </p>
            <div className="flex gap-4 justify-center flex-col sm:flex-row">
              <Link
                className="rounded-full bg-gradient-to-r from-cyan-500 to-green-500 text-white transition-all duration-200 flex items-center justify-center gap-2 hover:from-cyan-600 hover:to-green-600 font-medium text-base h-12 px-8 shadow-lg hover:shadow-xl transform hover:scale-105"
                href="/about"
              >
                Learn More
              </Link>
              <div className="relative inline-flex items-center justify-center group">
                <div className="absolute transition-all duration-200 rounded-full -inset-px bg-gradient-to-r from-green-500 to-green-800 group-hover:shadow-lg group-hover:shadow-green-500/50"></div>
                <Link
                  href="/contact"
                  className="relative inline-flex items-center justify-center w-full px-8 py-3 text-base font-normal text-black bg-[#FAFAFA] border border-transparent rounded-full"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section aria-labelledby="sustainable-solutions-heading" className="bg-[#f8faf8] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
            <h2 id="sustainable-solutions-heading" className="text-4xl font-bold leading-[1.1] tracking-[-0.045em] text-[#1d302c] sm:text-5xl lg:text-6xl">
              Sustainable Solutions
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#64736d] sm:text-lg">
              Innovative tools for a smarter and more sustainable future.
            </p>
          </div>
          <CardHoverEffectDemo />
        </div>
      </section>
      <EnterprisePricing />
      <ClosingBrandCta />
    </div>
  );
}
