"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import {
  CMSEditorContext,
  CMSPage,
  CMSContent,
  CMSComponent,
} from "../../lib/types/cms";

// CMS Context
const CMSContext = createContext<CMSEditorContext | null>(null);

// CMS Provider Props
interface CMSProviderProps {
  children: React.ReactNode;
  pageSlug?: string;
  enableEditing?: boolean;
}

// KV Storage utilities (will be replaced with actual Vercel KV)
const kvStorage = {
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
};

export default function CMSProvider({
  children,
  pageSlug = "home",
  enableEditing = false,
}: CMSProviderProps) {
  const [isEditing, setIsEditing] = useState(enableEditing);
  const [currentPage, setCurrentPage] = useState<CMSPage | null>(null);
  const [selectedComponent, setSelectedComponent] = useState<
    string | undefined
  >();
  const [isLoading, setIsLoading] = useState(true);

  // Load page data
  const loadPage = useCallback(async () => {
    setIsLoading(true);
    try {
      const pageData = await kvStorage.get(`page_${pageSlug}`);
      if (pageData) {
        setCurrentPage(pageData);
      } else {
        // Create default page structure
        const defaultPage: CMSPage = {
          id: pageSlug,
          slug: pageSlug,
          title: `Page: ${pageSlug}`,
          content: [],
          metadata: {
            published: true,
            updatedAt: new Date().toISOString(),
            updatedBy: "system",
          },
        };
        setCurrentPage(defaultPage);
        await kvStorage.set(`page_${pageSlug}`, defaultPage);
      }
    } catch (error) {
      console.error("Failed to load page:", error);
    } finally {
      setIsLoading(false);
    }
  }, [pageSlug]);

  // Initialize page data
  useEffect(() => {
    loadPage();
  }, [loadPage]);

  // Sync editing state with enableEditing prop
  useEffect(() => {
    setIsEditing(enableEditing);
  }, [enableEditing]);

  // Enable/disable editing mode
  const setEditing = useCallback((editing: boolean) => {
    setIsEditing(editing);
    if (!editing) {
      setSelectedComponent(undefined);
    }
  }, []);

  // Update content by key
  const updateContent = useCallback(
    async (key: string, value: any) => {
      if (!currentPage) return;

      const updatedContent = currentPage.content.map((item) =>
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
          id: `content_${Date.now()}`,
          type: "text",
          key,
          value,
          metadata: {
            updatedAt: new Date().toISOString(),
            updatedBy: "admin",
          },
        };
        updatedContent.push(newContent);
      }

      const updatedPage: CMSPage = {
        ...currentPage,
        content: updatedContent,
        metadata: {
          ...currentPage.metadata,
          updatedAt: new Date().toISOString(),
          updatedBy: "admin",
        },
      };

      setCurrentPage(updatedPage);
      await kvStorage.set(`page_${pageSlug}`, updatedPage);
    },
    [currentPage, pageSlug]
  );

  // Update component props
  const updateComponent = useCallback(
    async (id: string, props: Record<string, any>) => {
      if (!currentPage) return;

      // This would update component-specific data
      // Implementation depends on how components are stored
      console.log("Updating component:", id, props);

      // For now, we'll treat it as content update
      await updateContent(id, props);
    },
    [currentPage, updateContent]
  );

  // Save page
  const savePage = useCallback(async () => {
    if (!currentPage) return;

    try {
      await kvStorage.set(`page_${pageSlug}`, currentPage);
      console.log("Page saved successfully");
    } catch (error) {
      console.error("Failed to save page:", error);
      throw error;
    }
  }, [currentPage, pageSlug]);

  // Context value
  const contextValue: CMSEditorContext = {
    isEditing: enableEditing && isEditing,
    currentPage: currentPage || undefined,
    selectedComponent,
    setEditing,
    updateContent,
    updateComponent,
    savePage,
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <CMSContext.Provider value={contextValue}>
      {enableEditing && isEditing && (
        <CMSEditingToolbar onSave={savePage} onExit={() => setEditing(false)} />
      )}
      {children}
    </CMSContext.Provider>
  );
}

// CMS Editing Toolbar
function CMSEditingToolbar({
  onSave,
  onExit,
}: {
  onSave: () => Promise<void>;
  onExit: () => void;
}) {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave();
    } catch (error) {
      console.error("Save failed:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-blue-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="font-semibold">CMS Editing Mode</span>
          <span className="text-blue-200 text-sm">
            Click on any editable content to modify it
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded transition-colors disabled:opacity-50"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={onExit}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded transition-colors"
          >
            Exit Editing
          </button>
        </div>
      </div>
    </div>
  );
}

// Hook to use CMS context
export function useCMS() {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error("useCMS must be used within a CMSProvider");
  }
  return context;
}

// Hook to get content by key
export function useCMSContent(key: string, defaultValue: any = "") {
  const { currentPage, updateContent, isEditing } = useCMS();

  const content = currentPage?.content.find((item) => item.key === key);
  const value = content?.value ?? defaultValue;

  const setValue = useCallback(
    (newValue: any) => {
      updateContent(key, newValue);
    },
    [key, updateContent]
  );

  return [value, setValue, isEditing] as const;
}
