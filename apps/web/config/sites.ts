export interface SiteConfig {
  name: string;
  domain: string;
  theme: {
    colors: {
      primary: string;
      secondary: string;
    };
    fonts: {
      heading: string;
      body: string;
    };
  };
}

export const SITE_CONFIGS: Record<string, SiteConfig> = {
  "site-marketing": {
    name: "Marketing Site",
    domain: "marketing-mvp.vercel.app",
    theme: {
      colors: {
        primary: "#0066CC",
        secondary: "#FF6600",
      },
      fonts: {
        heading: "Inter",
        body: "Inter",
      },
    },
  },
  "site-product": {
    name: "Product Site",
    domain: "product-mvp.vercel.app",
    theme: {
      colors: {
        primary: "#10B981",
        secondary: "#3B82F6",
      },
      fonts: {
        heading: "Inter",
        body: "Inter",
      },
    },
  },
};

export function getSiteConfig(siteId: string): SiteConfig {
  const config = SITE_CONFIGS[siteId];
  if (!config) {
    throw new Error(`Site configuration not found for: ${siteId}`);
  }
  return config;
}
