import { createClient, Entry, EntrySkeletonType } from "contentful";

const isPreview = process.env.CONTENTFUL_USE_PREVIEW === "true";

export const contentfulClient = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: isPreview
    ? process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN!
    : process.env.CONTENTFUL_ACCESS_TOKEN!,
  environment: process.env.CONTENTFUL_ENVIRONMENT || "master",
  host: isPreview ? "preview.contentful.com" : "cdn.contentful.com",
});

// Type definitions
export interface Site {
  sys: { id: string };
  fields: {
    name: string;
    siteId: string;
    domain: string;
    logo?: unknown;
  };
}

export interface NavigationItem {
  label: string;
  link: string;
  children?: NavigationItem[];
}

export interface Navigation {
  sys: { id: string };
  fields: {
    name: string;
    site: Site;
    type: "header" | "footer";
    menuItems: NavigationItem[];
  };
}

export interface Page {
  sys: { id: string };
  fields: {
    title: string;
    slug: string;
    site: Site;
    blocks: Entry<EntrySkeletonType>[];
    seoTitle?: string;
    seoDescription?: string;
    status: "draft" | "published";
  };
}

// Helper functions
export async function getSiteById(siteId: string): Promise<Site | null> {
  try {
    const entries = await contentfulClient.getEntries({
      content_type: "site",
      "fields.siteId": siteId,
      limit: 1,
    });
    return entries.items[0] as unknown as Site;
  } catch (error) {
    console.error("Error fetching site:", error);
    return null;
  }
}

export async function getPageBySlug(
  siteId: string,
  slug: string
): Promise<Page | null> {
  try {
    const site = await getSiteById(siteId);
    if (!site) return null;

    const entries = await contentfulClient.getEntries({
      content_type: "page",
      "fields.slug": slug,
      "fields.site.sys.id": site.sys.id,
      include: 3,
      limit: 1,
    });

    return entries.items[0] as unknown as Page;
  } catch (error) {
    console.error("Error fetching page:", error);
    return null;
  }
}

export async function getAllPagesForSite(siteId: string): Promise<Page[]> {
  try {
    const site = await getSiteById(siteId);
    if (!site) return [];

    const entries = await contentfulClient.getEntries({
      content_type: "page",
      "fields.site.sys.id": site.sys.id,
      "fields.status": "published",
    });

    return entries.items as unknown as Page[];
  } catch (error) {
    console.error("Error fetching pages:", error);
    return [];
  }
}

export async function getNavigation(
  siteId: string,
  type: "header" | "footer"
): Promise<Navigation | null> {
  try {
    const site = await getSiteById(siteId);
    if (!site) return null;

    const entries = await contentfulClient.getEntries({
      content_type: "navigation",
      "fields.site.sys.id": site.sys.id,
      "fields.type": type,
      limit: 1,
    });

    return entries.items[0] as unknown as Navigation;
  } catch (error) {
    console.error("Error fetching navigation:", error);
    return null;
  }
}
