// CMS Utility Functions
import { CMSPage, CMSContent } from "../types/cms";
import { storageManager } from "./storage";

// Initialize default content for a page
export async function initializePageContent(
  slug: string,
  defaultContent: Record<string, any> = {}
): Promise<CMSPage> {
  let page = await storageManager.getPage(slug);

  if (!page) {
    // Create default page structure
    const content: CMSContent[] = Object.entries(defaultContent).map(
      ([key, value]) => ({
        id: `content_${key}_${Date.now()}`,
        type: typeof value === "object" ? "json" : "text",
        key,
        value,
        metadata: {
          updatedAt: new Date().toISOString(),
          updatedBy: "system",
        },
      })
    );

    page = {
      id: slug,
      slug,
      title: slug.charAt(0).toUpperCase() + slug.slice(1).replace("-", " "),
      content,
      metadata: {
        published: true,
        updatedAt: new Date().toISOString(),
        updatedBy: "system",
      },
    };

    await storageManager.savePage(page);
  }

  return page;
}

// Get content value by key from page
export function getContentValue(
  page: CMSPage | null,
  key: string,
  defaultValue: any = ""
): any {
  if (!page) return defaultValue;

  const content = page.content.find((item) => item.key === key);
  return content?.value ?? defaultValue;
}

// Update content value in page
export function updateContentValue(
  page: CMSPage,
  key: string,
  value: any
): CMSPage {
  const updatedContent = page.content.map((item) =>
    item.key === key
      ? {
          ...item,
          value,
          metadata: {
            ...item.metadata,
            updatedAt: new Date().toISOString(),
            updatedBy: "admin",
          },
        }
      : item
  );

  // If content doesn't exist, create it
  if (!updatedContent.find((item) => item.key === key)) {
    const newContent: CMSContent = {
      id: `content_${key}_${Date.now()}`,
      type: typeof value === "object" ? "json" : "text",
      key,
      value,
      metadata: {
        updatedAt: new Date().toISOString(),
        updatedBy: "admin",
      },
    };
    updatedContent.push(newContent);
  }

  return {
    ...page,
    content: updatedContent,
    metadata: {
      ...page.metadata,
      updatedAt: new Date().toISOString(),
      updatedBy: "admin",
    },
  };
}

// Generate SEO metadata from CMS page
export function generateSEOMetadata(page: CMSPage) {
  return {
    title: page.metadata.seo?.title || page.title,
    description: page.metadata.seo?.description || page.description,
    keywords: page.metadata.seo?.keywords || [],
    openGraph: {
      title: page.metadata.seo?.title || page.title,
      description: page.metadata.seo?.description || page.description,
      images: page.metadata.seo?.ogImage ? [page.metadata.seo.ogImage] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metadata.seo?.title || page.title,
      description: page.metadata.seo?.description || page.description,
      images: page.metadata.seo?.ogImage ? [page.metadata.seo.ogImage] : [],
    },
  };
}

// Validate page slug
export function validateSlug(slug: string): boolean {
  return /^[a-z0-9-]+$/.test(slug) && slug.length > 0 && slug.length <= 100;
}

// Sanitize content for security
export function sanitizeContent(content: any): any {
  if (typeof content === "string") {
    // Basic HTML sanitization - in production, use a proper library like DOMPurify
    return content
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
      .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
      .replace(/javascript:/gi, "")
      .replace(/on\w+\s*=/gi, "");
  }

  if (typeof content === "object" && content !== null) {
    const sanitized: any = Array.isArray(content) ? [] : {};
    for (const [key, value] of Object.entries(content)) {
      sanitized[key] = sanitizeContent(value);
    }
    return sanitized;
  }

  return content;
}

// Export page data
export async function exportPage(slug: string): Promise<any> {
  const page = await storageManager.getPage(slug);
  if (!page) return null;

  return {
    ...page,
    exportedAt: new Date().toISOString(),
    version: "1.0",
  };
}

// Import page data
export async function importPage(pageData: any): Promise<boolean> {
  try {
    if (!pageData.slug || !validateSlug(pageData.slug)) {
      throw new Error("Invalid page slug");
    }

    // Sanitize content
    const sanitizedContent = pageData.content?.map((content: any) => ({
      ...content,
      value: sanitizeContent(content.value),
    }));

    const page: CMSPage = {
      id: pageData.slug,
      slug: pageData.slug,
      title: pageData.title || pageData.slug,
      description: pageData.description,
      content: sanitizedContent || [],
      metadata: {
        published: pageData.metadata?.published ?? true,
        publishedAt: pageData.metadata?.publishedAt,
        updatedAt: new Date().toISOString(),
        updatedBy: "import",
        seo: pageData.metadata?.seo,
      },
    };

    await storageManager.savePage(page);
    return true;
  } catch (error) {
    console.error("Import page error:", error);
    return false;
  }
}

// Search and replace content across pages
export async function searchAndReplace(
  searchTerm: string,
  replaceTerm: string
): Promise<number> {
  const pages = await storageManager.listPages();
  let replacementCount = 0;

  for (const page of pages) {
    let pageUpdated = false;

    const updatedContent = page.content.map((content) => {
      if (
        typeof content.value === "string" &&
        content.value.includes(searchTerm)
      ) {
        replacementCount++;
        pageUpdated = true;
        return {
          ...content,
          value: content.value.replace(
            new RegExp(searchTerm, "g"),
            replaceTerm
          ),
          metadata: {
            ...content.metadata,
            updatedAt: new Date().toISOString(),
            updatedBy: "bulk-replace",
          },
        };
      }
      return content;
    });

    if (pageUpdated) {
      const updatedPage = {
        ...page,
        content: updatedContent,
        metadata: {
          ...page.metadata,
          updatedAt: new Date().toISOString(),
          updatedBy: "bulk-replace",
        },
      };

      await storageManager.savePage(updatedPage);
    }
  }

  return replacementCount;
}

// Generate sitemap data from CMS pages
export async function generateSitemap(): Promise<any[]> {
  const pages = await storageManager.listPages();
  const publishedPages = pages.filter((page) => page.metadata.published);

  return publishedPages.map((page) => ({
    url: `/${page.slug === "home" ? "" : page.slug}`,
    lastModified: page.metadata.updatedAt,
    changeFrequency: "weekly",
    priority: page.slug === "home" ? 1.0 : 0.8,
  }));
}

// Backup all CMS data
export async function createBackup(): Promise<any> {
  const data = await storageManager.exportData();
  return {
    ...data,
    backupId: `backup_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
}

// Restore from backup
export async function restoreFromBackup(backupData: any): Promise<boolean> {
  try {
    await storageManager.importData(backupData);
    return true;
  } catch (error) {
    console.error("Restore from backup error:", error);
    return false;
  }
}
