"use client";

import { useState, useEffect } from "react";
import { CMSPage, CMSContent } from "../lib/types/cms";

// Temporary auth state (replace with NextAuth.js)
interface AuthState {
  isAuthenticated: boolean;
  user: { email: string; name: string } | null;
}

// Mock KV storage (replace with Vercel KV)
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

  async keys(pattern: string): Promise<string[]> {
    if (typeof window !== "undefined") {
      const allKeys = Object.keys(localStorage);
      return allKeys
        .filter((key) => key.startsWith(`cms_${pattern}`))
        .map((key) => key.replace("cms_", ""));
    }
    return [];
  },
};

export default function AdminDashboard() {
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
  });
  const [pages, setPages] = useState<CMSPage[]>([]);
  const [selectedPage, setSelectedPage] = useState<CMSPage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load pages
  const loadPages = async () => {
    try {
      const pageKeys = await kvStorage.keys("page_");
      const pagesData = await Promise.all(
        pageKeys.map((key) => kvStorage.get(key))
      );
      setPages(pagesData.filter(Boolean));
    } catch (error) {
      console.error("Failed to load pages:", error);
    }
  };

  // Initialize
  useEffect(() => {
    const initAuth = async () => {
      // Mock authentication check
      const savedAuth = localStorage.getItem("cms_auth");
      if (savedAuth) {
        setAuth(JSON.parse(savedAuth));
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  useEffect(() => {
    if (auth.isAuthenticated) {
      loadPages();
    }
  }, [auth.isAuthenticated]);

  // Login handler
  const handleLogin = async (email: string, password: string) => {
    // Mock login (replace with real authentication)
    if (email === "admin@example.com" && password === "admin123") {
      const authState = {
        isAuthenticated: true,
        user: { email, name: "Admin User" },
      };
      setAuth(authState);
      localStorage.setItem("cms_auth", JSON.stringify(authState));
      return true;
    }
    return false;
  };

  // Logout handler
  const handleLogout = () => {
    setAuth({ isAuthenticated: false, user: null });
    localStorage.removeItem("cms_auth");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!auth.isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold text-gray-800">CMS Admin</h1>
          <p className="text-sm text-gray-600">Welcome, {auth.user?.name}</p>
        </div>

        <nav className="p-4">
          <div className="space-y-2">
            <button
              onClick={() => setSelectedPage(null)}
              className={`w-full text-left px-3 py-2 rounded transition-colors ${
                !selectedPage
                  ? "bg-blue-100 text-blue-800"
                  : "hover:bg-gray-100"
              }`}
            >
              Dashboard
            </button>

            <div className="pt-4">
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                Pages
              </h3>
              {pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => setSelectedPage(page)}
                  className={`w-full text-left px-3 py-2 rounded transition-colors ${
                    selectedPage?.id === page.id
                      ? "bg-blue-100 text-blue-800"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {page.title}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <button
            onClick={handleLogout}
            className="w-full px-3 py-2 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {selectedPage ? (
          <PageEditor page={selectedPage} onSave={loadPages} />
        ) : (
          <DashboardOverview pages={pages} />
        )}
      </div>
    </div>
  );
}

// Login Form Component
function LoginForm({
  onLogin,
}: {
  onLogin: (email: string, password: string) => Promise<boolean>;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const success = await onLogin(email, password);
      if (!success) {
        setError("Invalid credentials");
      }
    } catch (error) {
      setError("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-8">CMS Admin Login</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {error && <div className="text-red-600 text-sm">{error}</div>}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-sm text-gray-600 text-center">
          <p>Demo credentials:</p>
          <p>Email: admin@example.com</p>
          <p>Password: admin123</p>
        </div>
      </div>
    </div>
  );
}

// Dashboard Overview Component
function DashboardOverview({ pages }: { pages: CMSPage[] }) {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Total Pages
          </h3>
          <p className="text-3xl font-bold text-blue-600">{pages.length}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Published Pages
          </h3>
          <p className="text-3xl font-bold text-green-600">
            {pages.filter((p) => p.metadata.published).length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Draft Pages
          </h3>
          <p className="text-3xl font-bold text-yellow-600">
            {pages.filter((p) => !p.metadata.published).length}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Recent Pages</h2>
        </div>
        <div className="divide-y">
          {pages.slice(0, 5).map((page) => (
            <div key={page.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-800">{page.title}</h3>
                  <p className="text-sm text-gray-600">/{page.slug}</p>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block px-2 py-1 text-xs rounded-full ${
                      page.metadata.published
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {page.metadata.published ? "Published" : "Draft"}
                  </span>
                  <p className="text-sm text-gray-500 mt-1">
                    Updated{" "}
                    {new Date(page.metadata.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Page Editor Component
function PageEditor({ page, onSave }: { page: CMSPage; onSave: () => void }) {
  const [editingPage, setEditingPage] = useState<CMSPage>(page);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await kvStorage.set(`page_${editingPage.slug}`, editingPage);
      onSave();
    } catch (error) {
      console.error("Failed to save page:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const updatePageContent = (contentIndex: number, newValue: any) => {
    const updatedContent = [...editingPage.content];
    updatedContent[contentIndex] = {
      ...updatedContent[contentIndex],
      value: newValue,
      metadata: {
        ...updatedContent[contentIndex].metadata,
        updatedAt: new Date().toISOString(),
        updatedBy: "admin",
      },
    };

    setEditingPage({
      ...editingPage,
      content: updatedContent,
      metadata: {
        ...editingPage.metadata,
        updatedAt: new Date().toISOString(),
        updatedBy: "admin",
      },
    });
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            {editingPage.title}
          </h1>
          <p className="text-gray-600">/{editingPage.slug}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
          <a
            href={`/${
              editingPage.slug === "home" ? "" : editingPage.slug
            }?cms_edit=true`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Live Edit
          </a>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Page Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input
                type="text"
                value={editingPage.title}
                onChange={(e) =>
                  setEditingPage({
                    ...editingPage,
                    title: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Slug
              </label>
              <input
                type="text"
                value={editingPage.slug}
                onChange={(e) =>
                  setEditingPage({
                    ...editingPage,
                    slug: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="md:col-span-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={editingPage.metadata.published}
                  onChange={(e) =>
                    setEditingPage({
                      ...editingPage,
                      metadata: {
                        ...editingPage.metadata,
                        published: e.target.checked,
                      },
                    })
                  }
                  className="mr-2"
                />
                Published
              </label>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Content</h2>
          <div className="space-y-4">
            {editingPage.content.map((content, index) => (
              <div
                key={content.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">
                    {content.key} ({content.type})
                  </span>
                </div>
                <textarea
                  value={
                    typeof content.value === "string"
                      ? content.value
                      : JSON.stringify(content.value, null, 2)
                  }
                  onChange={(e) => {
                    try {
                      const newValue =
                        content.type === "json"
                          ? JSON.parse(e.target.value)
                          : e.target.value;
                      updatePageContent(index, newValue);
                    } catch {
                      // Keep as string if JSON parsing fails
                      updatePageContent(index, e.target.value);
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md font-mono text-sm"
                  rows={content.type === "json" ? 6 : 3}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
