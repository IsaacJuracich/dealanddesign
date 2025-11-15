// CMS Core Types
export interface CMSContent {
  id: string;
  type: 'text' | 'image' | 'video' | 'html' | 'json';
  key: string;
  value: any;
  metadata?: {
    title?: string;
    description?: string;
    tags?: string[];
    updatedAt: string;
    updatedBy: string;
  };
}

export interface CMSPage {
  id: string;
  slug: string;
  title: string;
  description?: string;
  content: CMSContent[];
  metadata: {
    published: boolean;
    publishedAt?: string;
    updatedAt: string;
    updatedBy: string;
    seo?: {
      title?: string;
      description?: string;
      keywords?: string[];
      ogImage?: string;
    };
  };
}

export interface CMSComponent {
  id: string;
  name: string;
  type: string;
  props: Record<string, any>;
  content?: CMSContent[];
  children?: CMSComponent[];
}

export interface CMSConfig {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  adminEmails: string[];
  features: {
    pageBuilder: boolean;
    mediaLibrary: boolean;
    seoTools: boolean;
    analytics: boolean;
  };
}

// Component Registry Types
export interface CMSEditableComponent {
  type: string;
  name: string;
  description: string;
  props: {
    [key: string]: {
      type: 'text' | 'textarea' | 'image' | 'select' | 'boolean' | 'number';
      label: string;
      default?: any;
      options?: any[];
      required?: boolean;
    };
  };
  preview: React.ComponentType<any>;
  edit: React.ComponentType<any>;
}

// Admin Dashboard Types
export interface CMSUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'editor' | 'viewer';
  createdAt: string;
  lastLogin?: string;
}

export interface CMSSession {
  user: CMSUser;
  expires: string;
}

// API Response Types
export interface CMSApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Editor Types
export interface CMSEditorContext {
  isEditing: boolean;
  currentPage?: CMSPage;
  selectedComponent?: string;
  setEditing: (editing: boolean) => void;
  updateContent: (key: string, value: any) => Promise<void>;
  updateComponent: (id: string, props: Record<string, any>) => Promise<void>;
  savePage: () => Promise<void>;
}
