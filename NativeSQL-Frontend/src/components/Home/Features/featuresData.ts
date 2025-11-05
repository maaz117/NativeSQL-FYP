import { Feature } from "@/types/feature";

const featuresData: Feature[] = [
  {
    id: 1,
    title: "NLP-Powered Query Translation",
    description: "Transform natural language into SQL queries effortlessly.",
    icon: "/images/features/icon-01.svg",
  },
  {
    id: 2,
    title: "Schema Integration",
    description: "Seamlessly incorporate database schema for precise queries.",
    icon: "/images/features/icon-02.svg",
  },
  {
    id: 3,
    title: "Voice Input",
    description: "Interact with our tool using voice commands for quick input.",
    icon: "/images/features/icon-04.svg",
  },
  {
    id: 4,
    title: "Stripe Integration",
    description: "Secure payment processing with Stripe for smooth transactions.",
    icon: "/images/features/icon-05.svg",
    rotate: true,
  },
  {
    id: 5,
    title: "Rich Documentation",
    description: "Need assistance in generating queries? Head towards our docs page.",
    icon: "/images/features/icon-06.svg",
    rotate: true,
  },
  {
    id: 6,
    title: "User-Friendly Interface",
    description: "Simplified interface designed for both technical and non-technical users.",
    icon: "/images/features/icon-03.svg",
    rotate: true,
  },
];


export default featuresData;
