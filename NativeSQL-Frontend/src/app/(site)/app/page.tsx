"use client";
import PreviewGeneratedText from "@/components/App/GeneratedText";
import Breadcrumb from "@/components/Breadcrumb";
import { useState } from "react";
import QueryForm from "@/components/App/QueryForm";

const SpreadsheetGeneratorPage = () => {
  const [generatedContent, setGeneratedContent] = useState("");

  return (
    <>
      <title>
        NativeSQL | Query Generator
      </title>
      <meta name="description" content="This is main page for NativeSQL" />
      <Breadcrumb pageTitle="Query Generator" />

      <section className="pb-17.5 lg:pb-22.5 xl:pb-27.5">
        <div className="flex min-h-screen items-center justify-center">
          <div className="mx-auto grid max-w-[1170px] gap-8 px-4 sm:px-8 lg:grid-cols-12 xl:px-0">
            <QueryForm setGeneratedContent={setGeneratedContent} />
            <PreviewGeneratedText generatedContent={generatedContent} />
          </div>
        </div>
      </section>
    </>
  );
};

export default SpreadsheetGeneratorPage;
