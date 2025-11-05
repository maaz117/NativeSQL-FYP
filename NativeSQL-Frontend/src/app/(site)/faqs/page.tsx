import Breadcrumb from "@/components/Breadcrumb";
import Faq from "@/components/Faq";
import PricingGrids from "@/components/Pricing/PricingGrids";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | NativeSQL",
  description: "This is Frequently Asked Questions page for NativeSQL",
  // other metadata
};

const FAQPage = () => {
  return (
    <>
      <Breadcrumb pageTitle="FAQs" />
      <Faq />
    </>
  );
};

export default FAQPage;
