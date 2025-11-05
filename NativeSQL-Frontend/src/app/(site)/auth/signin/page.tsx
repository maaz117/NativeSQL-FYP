import Signin from "@/components/Auth/Signin";
import Breadcrumb from "@/components/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in | NativeSQL",
  description: "This is Sign in page for NativeSQL",
  // other metadata
};

const SigninPage = () => {
  return (
    <>
      <Breadcrumb pageTitle="Sign in" />

      <Signin />
    </>
  );
};

export default SigninPage;
