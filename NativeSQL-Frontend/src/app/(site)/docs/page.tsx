import SidebarLink from "@/components/Docs/SidebarLink";
import { getAllPosts } from "@/libs/markdown";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Docs | NativeSQL",
  description: "This is Docs page for NativeSQL",
  // other metadata
};

export default function DocsPage() {
  const posts = getAllPosts(["title", "date", "excerpt", "coverImage", "slug"]);
  return (
    <>
      <section className="pb-16 pt-24 md:pb-20 md:pt-28 lg:pb-24 lg:pt-32">
        <div className="container mx-auto">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4 lg:w-1/4">
              <div className="sticky top-[74px] rounded-lg bg-white/5 p-4 transition-all">
                <ul className="space-y-2">
                  {posts.map((post, key) => (
                    <SidebarLink post={post} key={key} />
                  ))}
                </ul>
              </div>
            </div>

            <div className="w-full px-4 lg:w-3/4">
              <div className="blog-details rounded-lg bg-white/5 px-8 py-11 sm:p-[55px] lg:mb-5 lg:px-8 xl:p-[55px]">
                <h1>{`Welcome to NativeSQL's Documentation`}</h1>

                <p className="font-medium">
                  This document serves an overview of NativeSQL, a tool that converts queries from Roman Urdu into SQL.
                  Please go through the detailed docs to understand the better usage of the product by clicking the links from the sidebar.
                </p>
                <p className="font-medium">
                  Here is a {" "}
                  <b>
                    <a
                      className="text-white"
                      href="/app"
                    >
                      link
                    </a>
                  </b>{" "}
                  to get started directly using the tool.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
