import AboutSection from "@/components/About/AboutSection";
import Team from "@/components/About/Team";
import Breadcrumb from "@/components/Breadcrumb";
import CallToAction from "@/components/CallToAction";
import Features from "@/components/Home/Features";
import Reviews from "@/components/Home/Reviews";
import Newsletter from "@/components/Newsletter";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | NativeSQL",
  description: "This is About page for NativeSQL",
  // other metadata
};

const AboutPage = () => {
  return (
    <>
      <Breadcrumb pageTitle="About" />
      <AboutSection />
      <Features />
      <Team />
      <section className="relative z-20 overflow-hidden pb-20">
        <Reviews />
      </section>
      <CallToAction />
      <Newsletter />
    </>
  );
};

export default AboutPage;
