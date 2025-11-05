import CallToAction from "@/components/CallToAction";
import Features from "@/components/Home/Features";
import FeaturesList from "@/components/Home/FeaturesList";
import Hero from "@/components/Home/Hero";
import Reviews from "@/components/Home/Reviews";
import Newsletter from "@/components/Newsletter";
import Pricing from "@/components/Pricing";
import Support from "@/components/Support";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home | NativeSQL",
  description: "This is Home page for NativeSQL",
  // other metadata
};

export default function Home() {
  return (
    <>
      {/* <NextSeo
        title="NativeSQL | Query Generator"
        description="NativeSQL is a NLP-based query generation tool."
      /> */}
      <Hero />
      <Features />
      <FeaturesList />
      <Pricing />
      <section className="relative z-20 overflow-hidden pb-20 pt-22.5 lg:pt-27.5 xl:pt-32.5 2xl:pt-45">
        <Reviews />
      </section>
      <Support />
      <CallToAction />
      <Newsletter />
    </>
  );
}
