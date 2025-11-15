# CMS Implementation Guide

## Overview

This CMS (Content Management System) has been integrated into your Next.js template, providing a powerful yet simple way to manage content with inline editing capabilities and an admin dashboard.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install drizzle-orm @vercel/kv next-auth @auth/drizzle-adapter drizzle-kit @types/bcryptjs bcryptjs jsonwebtoken @types/jsonwebtoken
```

### 2. Environment Setup

Copy `env.example` to `.env.local` and configure:

```env
# CMS Configuration
CMS_ADMIN_EMAIL=admin@example.com
CMS_ADMIN_PASSWORD=your-secure-password
CMS_SECRET_KEY=your-jwt-secret-key

# Vercel KV (for production)
KV_REST_API_URL=your-kv-rest-api-url
KV_REST_API_TOKEN=your-kv-rest-api-token

# NextAuth.js (optional)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret
```

### 3. Try the Demo

Visit `/cms-demo` to see the CMS in action:

- **View Mode**: `/cms-demo`
- **Edit Mode**: `/cms-demo?cms_edit=true`
- **Admin Dashboard**: `/admin`

## 🏗️ Architecture

### Core Components

1. **CMS Provider** (`app/components/providers/CMSProvider.tsx`)

   - Context for CMS state management
   - Handles content loading/saving
   - Manages editing mode

2. **CMS Components** (`app/components/cms/CMSComponents.tsx`)

   - `CMSText`: Editable text content
   - `CMSImage`: Editable images
   - `CMSHero`: Editable hero sections

3. **Storage Layer** (`app/lib/cms/storage.ts`)

   - Abstracts KV storage operations
   - Fallback to localStorage in development
   - High-level content management operations

4. **Admin Dashboard** (`app/admin/`)
   - Full content management interface
   - Page editing and configuration
   - User authentication

## 📝 Usage Examples

### Basic Text Content

```tsx
import { CMSText } from "../components/cms/CMSComponents";

function MyPage() {
  return (
    <CMSProvider pageSlug="my-page">
      <CMSText
        contentKey="page_title"
        variant="heading-1"
        defaultValue="Welcome to My Page"
        className="text-center mb-8"
      />
    </CMSProvider>
  );
}
```

### Editable Images

```tsx
import { CMSImage } from "../components/cms/CMSComponents";

<CMSImage
  contentKey="hero_image"
  defaultSrc="/hero.jpg"
  alt="Hero Image"
  width={1200}
  height={600}
  className="w-full rounded-lg"
/>;
```

### Hero Sections

```tsx
import { CMSHero } from "../components/cms/CMSComponents";

<CMSHero contentKey="main_hero" className="mb-16" />;
```

### Enable Editing Mode

Add the CMS provider with editing enabled:

```tsx
"use client";

import { useSearchParams } from "next/navigation";
import CMSProvider from "../components/providers/CMSProvider";

export default function MyPage() {
  const searchParams = useSearchParams();
  const isEditing = searchParams.get("cms_edit") === "true";

  return (
    <CMSProvider pageSlug="my-page" enableEditing={isEditing}>
      {/* Your content here */}
    </CMSProvider>
  );
}
```

## 🛠️ Component Types

### CMSText Props

```tsx
interface CMSTextProps {
  contentKey: string; // Unique identifier for the content
  defaultValue?: string; // Default text content
  variant?: "paragraph" | "heading-1" | "heading-2" | "heading-3" | "caption";
  className?: string; // CSS classes
  placeholder?: string; // Placeholder text in edit mode
}
```

### CMSImage Props

```tsx
interface CMSImageProps {
  contentKey: string; // Unique identifier for the content
  defaultSrc?: string; // Default image source
  alt?: string; // Alt text
  width?: number; // Image width
  height?: number; // Image height
  className?: string; // CSS classes
}
```

### CMSHero Props

```tsx
interface CMSHeroProps {
  contentKey: string; // Unique identifier for the content
  className?: string; // CSS classes
}
```

## 🔧 Advanced Features

### Custom Storage Implementation

Create your own storage adapter:

```tsx
import { CMSStorage } from "../lib/cms/storage";

class CustomStorage implements CMSStorage {
  async get(key: string): Promise<any> {
    // Your implementation
  }

  async set(key: string, value: any): Promise<void> {
    // Your implementation
  }

  // ... other methods
}
```

### Content Hooks

Use the CMS hooks for programmatic content access:

```tsx
import { useCMSContent } from "../components/providers/CMSProvider";

function MyComponent() {
  const [content, setContent, isEditing] = useCMSContent(
    "my_key",
    "default value"
  );

  return (
    <div>
      {isEditing ? (
        <input value={content} onChange={(e) => setContent(e.target.value)} />
      ) : (
        <p>{content}</p>
      )}
    </div>
  );
}
```

### Programmatic Content Management

```tsx
import { storageManager } from "../lib/cms/storage";

// Get page content
const page = await storageManager.getPage("home");

// Save content
await storageManager.saveContent("key", {
  id: "content_1",
  type: "text",
  key: "title",
  value: "New Title",
  metadata: {
    updatedAt: new Date().toISOString(),
    updatedBy: "admin",
  },
});

// List all pages
const pages = await storageManager.listPages();
```

## 🎛️ Admin Dashboard

### Features

- **Page Management**: Create, edit, and delete pages
- **Content Editing**: Bulk content editing interface
- **Live Preview**: Direct link to live editing mode
- **Analytics**: Basic page view tracking
- **Export/Import**: Backup and restore functionality

### Access

1. Visit `/admin`
2. Login with demo credentials:
   - Email: `admin@example.com`
   - Password: `admin123`

### Page Operations

- **Create**: Add new pages with custom slugs
- **Edit**: Modify page content and settings
- **Publish/Unpublish**: Control page visibility
- **Delete**: Remove pages (with confirmation)

## 🔒 Security Considerations

### Authentication

The current implementation uses a simple mock authentication system. For production:

1. Implement NextAuth.js integration
2. Use secure password hashing
3. Add role-based access control
4. Implement session management

### Content Sanitization

All content is automatically sanitized to prevent XSS attacks:

```tsx
import { sanitizeContent } from "../lib/cms/utils";

const safeContent = sanitizeContent(userInput);
```

### Access Control

Restrict admin access by IP or domain:

```tsx
// In middleware.ts or admin layout
const allowedIPs = ["192.168.1.1", "10.0.0.1"];
const clientIP = req.ip;

if (!allowedIPs.includes(clientIP)) {
  return redirect("/");
}
```

## 🚀 Deployment

### Vercel KV Setup

1. Add Vercel KV to your project
2. Get your KV credentials from Vercel dashboard
3. Add to environment variables:
   ```env
   KV_REST_API_URL=your-kv-url
   KV_REST_API_TOKEN=your-kv-token
   ```

### Environment Variables

Required for production:

```env
CMS_ADMIN_EMAIL=your-admin-email
CMS_ADMIN_PASSWORD=secure-password
CMS_SECRET_KEY=jwt-secret-key
KV_REST_API_URL=vercel-kv-url
KV_REST_API_TOKEN=vercel-kv-token
NEXTAUTH_URL=your-domain
NEXTAUTH_SECRET=nextauth-secret
```

## 📊 Performance Optimization

### Content Caching

Implement caching for frequently accessed content:

```tsx
// Cache content for 1 hour
const cachedContent = await storageManager.storage.get(`cache_${key}`);
if (cachedContent && Date.now() - cachedContent.timestamp < 3600000) {
  return cachedContent.data;
}
```

### Lazy Loading

Load content on demand:

```tsx
const [content, setContent] = useState(null);

useEffect(() => {
  const loadContent = async () => {
    const data = await storageManager.getContent(contentKey);
    setContent(data);
  };

  loadContent();
}, [contentKey]);
```

## 🔧 Customization

### Adding New Component Types

1. Create component definition in registry:

```tsx
const customComponent: CMSEditableComponent = {
  type: "custom",
  name: "Custom Component",
  description: "A custom editable component",
  props: {
    title: {
      type: "text",
      label: "Title",
      required: true,
    },
  },
  preview: ({ title }) => <h2>{title}</h2>,
  edit: ({ title, onChange }) => (
    <input
      value={title}
      onChange={(e) => onChange({ title: e.target.value })}
    />
  ),
};

cmsRegistry.register(customComponent);
```

2. Use in your pages:

```tsx
<CMSCustomComponent contentKey="custom_1" />
```

### Styling

Customize the CMS interface by overriding CSS classes:

```css
/* Custom CMS styles */
.cms-editable {
  transition: all 0.2s ease;
}

.cms-editable:hover {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
```

## 🐛 Troubleshooting

### Common Issues

1. **Content not saving**

   - Check KV credentials
   - Verify localStorage fallback is working
   - Check browser console for errors

2. **Editing mode not working**

   - Ensure `?cms_edit=true` is in URL
   - Check CMSProvider is wrapping content
   - Verify component has correct contentKey

3. **Admin dashboard not accessible**
   - Check authentication credentials
   - Verify admin routes are not blocked
   - Check browser network tab for API errors

### Debug Mode

Enable debug logging:

```tsx
// In CMSProvider
console.log("CMS Debug:", {
  isEditing,
  currentPage,
  contentKeys: currentPage?.content.map((c) => c.key),
});
```

## 📚 API Reference

### Storage Manager Methods

```tsx
// Page operations
await storageManager.getPage(slug: string): Promise<CMSPage | null>
await storageManager.savePage(page: CMSPage): Promise<void>
await storageManager.deletePage(slug: string): Promise<void>
await storageManager.listPages(): Promise<CMSPage[]>

// Content operations
await storageManager.getContent(key: string): Promise<any>
await storageManager.saveContent(key: string, content: CMSContent): Promise<void>
await storageManager.deleteContent(key: string): Promise<void>

// Utility operations
await storageManager.exportData(): Promise<any>
await storageManager.importData(data: any): Promise<void>
await storageManager.searchContent(query: string): Promise<CMSContent[]>
```

### Utility Functions

```tsx
import {
  initializePageContent,
  getContentValue,
  updateContentValue,
  generateSEOMetadata,
  validateSlug,
  sanitizeContent,
  exportPage,
  importPage,
  searchAndReplace,
  generateSitemap,
  createBackup,
  restoreFromBackup,
} from "../lib/cms/utils";
```

## 🎯 Best Practices

1. **Content Keys**: Use descriptive, hierarchical keys (`hero_main_title`, `section_about_description`)
2. **Default Values**: Always provide meaningful default values
3. **Validation**: Validate content before saving
4. **Backup**: Regular backups of CMS data
5. **Testing**: Test both view and edit modes
6. **Performance**: Cache frequently accessed content
7. **Security**: Sanitize all user input
8. **SEO**: Use proper heading hierarchy and meta tags

## 🤝 Contributing

To extend the CMS:

1. Add new component types to the registry
2. Implement custom storage adapters
3. Create additional admin dashboard features
4. Add new content types and validators
5. Improve security and authentication

This CMS system is designed to be flexible and extensible while maintaining simplicity and performance.
