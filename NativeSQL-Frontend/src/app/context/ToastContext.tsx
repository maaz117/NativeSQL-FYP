"use client";
import { Toaster } from "react-hot-toast";

const ToasterContext = () => {
  return (
    <div>
      <Toaster position="top-center" containerStyle={{zIndex: 10000}} reverseOrder={false} />
    </div>
  );
};

export default ToasterContext;
