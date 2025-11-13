import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageBySlug, getAllPagesForSite } from "@/lib/contentful";
import { BlockRenderer } from "@/components/BlockRenderer";

interface PageProps {
  params: Promise<{
    slug?: string[];
  }>;
}

// Generate static params for all pages at build time
export async function generateStaticParams() {
  const siteId = process.env.SITE_ID!;

  try {
    const pages = await getAllPagesForSite(siteId);

    return pages.map((page) => {
      const slug = page.fields.slug;

      // Handle homepage
      if (slug === "/") {
        return { slug: undefined };
      }

      // Handle other pages
      return {
        slug: slug.split("/").filter(Boolean),
      };
    });
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const siteId = process.env.SITE_ID!;
  const resolvedParams = await params;
  const slug = resolvedParams.slug?.length
    ? `/${resolvedParams.slug.join("/")}`
    : "/";

  try {
    const page = await getPageBySlug(siteId, slug);

    if (!page) {
      return {
        title: "Page Not Found",
      };
    }

    return {
      title: page.fields.seoTitle || page.fields.title,
      description: page.fields.seoDescription || undefined,
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Error",
    };
  }
}

// Main page component
export default async function Page({ params }: PageProps) {
  const siteId = process.env.SITE_ID!;
  const resolvedParams = await params;
  const slug = resolvedParams.slug?.length
    ? `/${resolvedParams.slug.join("/")}`
    : "/";

  console.log("🔍 Rendering page:", { siteId, slug });

  let page;
  try {
    page = await getPageBySlug(siteId, slug);
  } catch (error) {
    console.error("Error fetching page:", error);
    notFound();
  }

  if (!page) {
    console.log("❌ Page not found:", { siteId, slug });
    notFound();
  }

  console.log("✅ Page found:", page.fields.title);

  // Only show published pages in production
  if (
    page.fields.status !== "published" &&
    process.env.NODE_ENV === "production"
  ) {
    notFound();
  }

  return <BlockRenderer blocks={page.fields.blocks || []} />;
}

// Enable ISR with revalidation
export const revalidate = 60;
