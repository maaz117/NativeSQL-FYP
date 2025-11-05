import React, { useState } from "react";
import Copy from '../../../public/images/copy.svg'
import Image from "next/image";

const GeneratedText = ({ generatedContent }) => {
  const [copied, setcopied] = useState(false);

  const copyToClipboard = async () => {
    setcopied(true);

    try {
      await navigator.clipboard.writeText(generatedContent);
    } catch (error) {
      console.log(error);
    }

    setTimeout(() => {
      setcopied(false);
    }, 800);
  };

  return (
    <div className="gradient-box rounded-lg bg-dark-8 px-8 pb-8 pt-5 lg:col-span-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="pb-2 text-2xl font-bold text-white">SQL Query</h2>
          <p>Feel free to use your generated query</p>
        </div>
        <button
          onClick={copyToClipboard}
          className="button-border-gradient hover:button-gradient-hover relative inline-flex items-center justify-center gap-1.5 rounded-lg  px-6 py-3 text-sm text-white shadow-button hover:shadow-none"
        >
          <Image src={Copy} alt="Copy Icon" />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <textarea
        className={`mt-6 w-full rounded-lg border border-white/[0.12] bg-dark-7 p-5 outline-none focus:border-white/10 min-h-[150px] lg:min-h-[600px] ${generatedContent ? "text-white" : "cursor-no-drop"}`}
        value={
          generatedContent
            ? generatedContent
            : "Your generated query will be here"
        }
        readOnly
      ></textarea>
    </div>
  );
};

export default GeneratedText;
