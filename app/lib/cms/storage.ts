// CMS Storage Layer - Abstracts KV storage operations
import { CMSPage, CMSContent, CMSConfig } from "../types/cms";

// Storage interface
interface CMSStorage {
  get(key: string): Promise<any>;
  set(key: string, value: any): Promise<void>;
  del(key: string): Promise<void>;
  keys(pattern?: string): Promise<string[]>;
}

// Vercel KV implementation (production)
class VercelKVStorage implements CMSStorage {
  private kv: any;

  constructor() {
    // This will be imported dynamically when KV is available
    // import { kv } from '@vercel/kv';
    // this.kv = kv;
  }

  async get(key: string): Promise<any> {
    try {
      // return await this.kv.get(`cms:${key}`);
      // Fallback to localStorage for development
      return this.localStorageFallback.get(key);
    } catch (error) {
      console.error("KV get error:", error);
      return null;
    }
  }

  async set(key: string, value: any): Promise<void> {
    try {
      // await this.kv.set(`cms:${key}`, value);
      // Fallback to localStorage for development
      return this.localStorageFallback.set(key, value);
    } catch (error) {
      console.error("KV set error:", error);
      throw error;
    }
  }

  async del(key: string): Promise<void> {
    try {
      // await this.kv.del(`cms:${key}`);
      // Fallback to localStorage for development
      return this.localStorageFallback.del(key);
    } catch (error) {
      console.error("KV del error:", error);
      throw error;
    }
  }

  async keys(pattern?: string): Promise<string[]> {
    try {
      // const keys = await this.kv.keys(`cms:${pattern || '*'}`);
      // return keys.map(key => key.replace('cms:', ''));
      // Fallback to localStorage for development
      return this.localStorageFallback.keys(pattern);
    } catch (error) {
      console.error("KV keys error:", error);
      return [];
    }
  }

  // Local storage fallback for development
  private localStorageFallback = {
    async get(key: string): Promise<any> {
      if (typeof window !== "undefined") {
        const stored = localStorage.getItem(`cms_${key}`);
        return stored ? JSON.parse(stored) : null;
      }
      return null;
    },

    async set(key: string, value: any): Promise<void> {
      if (typeof window !== "undefined") {
        localStorage.setItem(`cms_${key}`, JSON.stringify(value));
      }
    },

    async del(key: string): Promise<void> {
      if (typeof window !== "undefined") {
        localStorage.removeItem(`cms_${key}`);
      }
    },

    async keys(pattern?: string): Promise<string[]> {
      if (typeof window !== "undefined") {
        const allKeys = Object.keys(localStorage);
        const cmsKeys = allKeys.filter((key) => key.startsWith("cms_"));

        if (pattern) {
          const regex = new RegExp(pattern.replace("*", ".*"));
          return cmsKeys
            .map((key) => key.replace("cms_", ""))
            .filter((key) => regex.test(key));
        }

        return cmsKeys.map((key) => key.replace("cms_", ""));
      }
      return [];
    },
  };
}

// Local storage implementation (development/fallback)
class LocalStorage implements CMSStorage {
  async get(key: string): Promise<any> {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(`cms_${key}`);
      return stored ? JSON.parse(stored) : null;
    }
    return null;
  }

  async set(key: string, value: any): Promise<void> {
    if (typeof window !== "undefined") {
      localStorage.setItem(`cms_${key}`, JSON.stringify(value));
    }
  }

  async del(key: string): Promise<void> {
    if (typeof window !== "undefined") {
      localStorage.removeItem(`cms_${key}`);
    }
  }

  async keys(pattern?: string): Promise<string[]> {
    if (typeof window !== "undefined") {
      const allKeys = Object.keys(localStorage);
      const cmsKeys = allKeys.filter((key) => key.startsWith("cms_"));

      if (pattern) {
        const regex = new RegExp(pattern.replace("*", ".*"));
        return cmsKeys
          .map((key) => key.replace("cms_", ""))
          .filter((key) => regex.test(key));
      }

      return cmsKeys.map((key) => key.replace("cms_", ""));
    }
    return [];
  }
}

// Storage factory
function createStorage(): CMSStorage {
  // Check if running in Vercel with KV available
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    return new VercelKVStorage();
  }

  // Fallback to localStorage
  return new LocalStorage();
}

// Global storage instance
export const cmsStorage = createStorage();

// High-level CMS operations
export class CMSStorageManager {
  private storage: CMSStorage;

  constructor(storage: CMSStorage = cmsStorage) {
    this.storage = storage;
  }

  // Page operations
  async getPage(slug: string): Promise<CMSPage | null> {
    return await this.storage.get(`page_${slug}`);
  }

  async savePage(page: CMSPage): Promise<void> {
    await this.storage.set(`page_${page.slug}`, page);
  }

  async deletePage(slug: string): Promise<void> {
    await this.storage.del(`page_${slug}`);
  }

  async listPages(): Promise<CMSPage[]> {
    const pageKeys = await this.storage.keys("page_*");
    const pages = await Promise.all(
      pageKeys.map((key) => this.storage.get(key))
    );
    return pages.filter(Boolean);
  }

  // Content operations
  async getContent(key: string): Promise<any> {
    return await this.storage.get(`content_${key}`);
  }

  async saveContent(key: string, content: CMSContent): Promise<void> {
    await this.storage.set(`content_${key}`, content);
  }

  async deleteContent(key: string): Promise<void> {
    await this.storage.del(`content_${key}`);
  }

  // Configuration operations
  async getConfig(): Promise<CMSConfig | null> {
    const config = await this.storage.get("config");
    return (
      config || {
        siteName: "My CMS Site",
        siteDescription: "A site powered by our custom CMS",
        siteUrl: "https://example.com",
        adminEmails: ["admin@example.com"],
        features: {
          pageBuilder: true,
          mediaLibrary: true,
          seoTools: true,
          analytics: true,
        },
      }
    );
  }

  async saveConfig(config: CMSConfig): Promise<void> {
    await this.storage.set("config", config);
  }

  // Bulk operations
  async exportData(): Promise<any> {
    const [pages, config] = await Promise.all([
      this.listPages(),
      this.getConfig(),
    ]);

    return {
      pages,
      config,
      exportedAt: new Date().toISOString(),
      version: "1.0",
    };
  }

  async importData(data: any): Promise<void> {
    if (data.pages) {
      for (const page of data.pages) {
        await this.savePage(page);
      }
    }

    if (data.config) {
      await this.saveConfig(data.config);
    }
  }

  // Search operations
  async searchContent(query: string): Promise<CMSContent[]> {
    const contentKeys = await this.storage.keys("content_*");
    const allContent = await Promise.all(
      contentKeys.map((key) => this.storage.get(key))
    );

    return allContent.filter((content) => {
      if (!content) return false;

      const searchText = [
        content.key,
        typeof content.value === "string"
          ? content.value
          : JSON.stringify(content.value),
        content.metadata?.title,
        content.metadata?.description,
        ...(content.metadata?.tags || []),
      ]
        .join(" ")
        .toLowerCase();

      return searchText.includes(query.toLowerCase());
    });
  }

  // Cache management
  async clearCache(): Promise<void> {
    const keys = await this.storage.keys("cache_*");
    await Promise.all(keys.map((key) => this.storage.del(key)));
  }

  // Analytics data
  async getAnalytics(): Promise<any> {
    return (
      (await this.storage.get("analytics")) || {
        pageViews: {},
        totalViews: 0,
        lastUpdated: new Date().toISOString(),
      }
    );
  }

  async updateAnalytics(pageSlug: string): Promise<void> {
    const analytics = await this.getAnalytics();
    analytics.pageViews[pageSlug] = (analytics.pageViews[pageSlug] || 0) + 1;
    analytics.totalViews += 1;
    analytics.lastUpdated = new Date().toISOString();

    await this.storage.set("analytics", analytics);
  }
}

// Default storage manager instance
export const storageManager = new CMSStorageManager();
