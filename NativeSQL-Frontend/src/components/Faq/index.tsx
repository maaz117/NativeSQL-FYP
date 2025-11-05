"use client";
import { useState } from "react";
import SectionTitle from "../Common/SectionTitle";
import SingleFaq from "./SingleFaq";
import faqData from "./faqData";

const Faq = () => {
  const [activeFaq, setActiveFaq] = useState(1);

  const handleFaqToggle = (id: number) => {
    activeFaq === id ? setActiveFaq(0) : setActiveFaq(id);
  };

  return (
    <section className="relative overflow-hidden pb-17.5 lg:pb-22.5 xl:pb-27.5 pt-17.5 lg:pb-25 lg:pt-22.5 xl:pt-27.5">

      <div className="mx-auto max-w-[770px] px-4 sm:px-8 xl:px-0">
        <SectionTitle
          subTitle="Questions About NativeSQL?"
          title="Frequently Asked Questions"
          paragraph="Get your questions answered with ease. We've compiled a list of the most frequently asked questions about NativeSQL to help you quickly find the information you need."
        />

        <div className="wow fadeInUp">
          {faqData.map((faq: any, key: number) => (
            <SingleFaq
              key={key}
              faqData={{ ...faq, activeFaq, handleFaqToggle }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
