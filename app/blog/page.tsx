import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/data/blog";
import { BlogFilter } from "@/components/blog/BlogFilter";
import { PageVideo } from "@/components/shared/PageVideo";
import { PhotoGallery } from "@/components/shared/PhotoGallery";
import { getPageVideos } from "@/lib/data/videos";
import { getGalleryPhotos } from "@/lib/data/gallery-photos";
import { siteConfig, DEFAULT_SHARE_IMAGE } from "@/lib/site-config";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Blog | Homeopathy Insights From Dr Anavil Yadav" },
  description:
    "Honest, experience-based articles on vitiligo, autism, kidney disease and classical homeopathy from Dr Anavil Yadav, Yadav Homeo Clinic, Jaipur.",
  alternates: { canonical: `${siteConfig.url}/blog` },
  openGraph: {
    images: [DEFAULT_SHARE_IMAGE],
    title: "Blog | Yadav Homeo Clinic",
    description:
      "Honest, experience-based articles on vitiligo, autism, kidney disease and classical homeopathy from Dr Anavil Yadav.",
    url: `${siteConfig.url}/blog`,
    type: "website",
  },
};

export default async function BlogIndexPage() {
  const [posts, videos, photos] = await Promise.all([
    getBlogPosts(),
    getPageVideos("blog"),
    getGalleryPhotos("blog"),
  ]);

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Blog", path: "/blog" }])} />
      <section className="bg-navy px-5 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-amber">
            From Dr Anavil Yadav
          </p>
          <h1 className="font-serif text-3xl leading-tight text-cream sm:text-5xl">
            Honest Answers, Not Sales Pitches
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
            Articles by Dr Anavil Yadav (with the clinic since 2010), drawing on Yadav Homeo
            Clinic&apos;s 35 years of treating chronic and complex disease with classical homeopathy — what it can do, what it cannot, and what to
            realistically expect.
          </p>
        </div>
      </section>

      <PageVideo videos={videos} />
      <PhotoGallery photos={photos} />

      <section className="bg-cream-bg px-5 py-14 md:py-16">
        <BlogFilter posts={posts} />
      </section>
    </>
  );
}
