"use client";

import React, { useState } from "react";
import { useCMSContent } from "../providers/CMSProvider";

// CMS Text Component
interface CMSTextProps {
  contentKey: string;
  defaultValue?: string;
  variant?: "paragraph" | "heading-1" | "heading-2" | "heading-3" | "caption";
  className?: string;
  placeholder?: string;
}

export function CMSText({
  contentKey,
  defaultValue = "",
  variant = "paragraph",
  className = "",
  placeholder = "Click to edit text...",
}: CMSTextProps) {
  const [content, setContent, isEditing] = useCMSContent(
    contentKey,
    defaultValue
  );
  const [isEditingThis, setIsEditingThis] = useState(false);

  const getTagAndClasses = () => {
    switch (variant) {
      case "heading-1":
        return { tag: "h1", classes: "text-4xl font-bold" };
      case "heading-2":
        return { tag: "h2", classes: "text-3xl font-semibold" };
      case "heading-3":
        return { tag: "h3", classes: "text-2xl font-medium" };
      case "caption":
        return { tag: "p", classes: "text-sm text-gray-600" };
      default:
        return { tag: "p", classes: "text-base" };
    }
  };

  const { tag: Tag, classes } = getTagAndClasses();
  const finalClassName = `${classes} ${className} ${
    isEditing
      ? "cms-editable cursor-pointer hover:bg-blue-50 hover:outline hover:outline-2 hover:outline-blue-300 rounded p-1"
      : ""
  }`.trim();

  const handleClick = () => {
    if (isEditing) {
      setIsEditingThis(true);
    }
  };

  const handleSave = (newContent: string) => {
    setContent(newContent);
    setIsEditingThis(false);
  };

  const handleCancel = () => {
    setIsEditingThis(false);
  };

  if (isEditingThis) {
    return (
      <CMSTextEditor
        initialValue={content}
        onSave={handleSave}
        onCancel={handleCancel}
        variant={variant}
        className={className}
      />
    );
  }

  return React.createElement(
    Tag as any,
    {
      className: finalClassName,
      onClick: handleClick,
      "data-cms-key": contentKey,
    },
    content || (isEditing ? placeholder : defaultValue)
  );
}

// CMS Text Editor
interface CMSTextEditorProps {
  initialValue: string;
  onSave: (value: string) => void;
  onCancel: () => void;
  variant: string;
  className: string;
}

function CMSTextEditor({
  initialValue,
  onSave,
  onCancel,
  variant,
  className,
}: CMSTextEditorProps) {
  const [value, setValue] = useState(initialValue);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSave(value);
    } else if (e.key === "Escape") {
      onCancel();
    }
  };

  const isMultiline = variant === "paragraph";

  if (isMultiline) {
    return (
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => onSave(value)}
          className={`w-full p-2 border-2 border-blue-300 rounded resize-none ${className}`}
          rows={3}
          autoFocus
        />
        <div className="absolute -bottom-8 left-0 text-xs text-gray-500">
          Press Enter to save, Escape to cancel
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => onSave(value)}
        className={`w-full p-2 border-2 border-blue-300 rounded ${className}`}
        autoFocus
      />
      <div className="absolute -bottom-8 left-0 text-xs text-gray-500">
        Press Enter to save, Escape to cancel
      </div>
    </div>
  );
}

// CMS Image Component
interface CMSImageProps {
  contentKey: string;
  defaultSrc?: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
}

export function CMSImage({
  contentKey,
  defaultSrc = "/placeholder.jpg",
  alt = "Image",
  width = 800,
  height = 600,
  className = "",
}: CMSImageProps) {
  const [imageData, setImageData, isEditing] = useCMSContent(contentKey, {
    src: defaultSrc,
    alt,
    width,
    height,
  });
  const [isEditingThis, setIsEditingThis] = useState(false);

  const handleClick = () => {
    if (isEditing) {
      setIsEditingThis(true);
    }
  };

  const handleSave = (newData: any) => {
    setImageData(newData);
    setIsEditingThis(false);
  };

  if (isEditingThis) {
    return (
      <CMSImageEditor
        initialData={imageData}
        onSave={handleSave}
        onCancel={() => setIsEditingThis(false)}
      />
    );
  }

  return (
    <div
      className={`relative ${
        isEditing
          ? "cms-editable cursor-pointer hover:outline hover:outline-2 hover:outline-blue-300 rounded"
          : ""
      } ${className}`}
      onClick={handleClick}
      data-cms-key={contentKey}
    >
      <img
        src={imageData.src}
        alt={imageData.alt}
        width={imageData.width}
        height={imageData.height}
        className="w-full h-auto rounded-lg"
      />
      {isEditing && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-lg opacity-0 hover:opacity-100 transition-opacity">
          <span className="text-white text-sm font-medium">
            Click to edit image
          </span>
        </div>
      )}
    </div>
  );
}

// CMS Image Editor
interface CMSImageEditorProps {
  initialData: any;
  onSave: (data: any) => void;
  onCancel: () => void;
}

function CMSImageEditor({
  initialData,
  onSave,
  onCancel,
}: CMSImageEditorProps) {
  const [data, setData] = useState(initialData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(data);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-4 border-2 border-blue-300 rounded-lg bg-white"
    >
      <div>
        <label className="block text-sm font-medium mb-1">Image URL</label>
        <input
          type="url"
          value={data.src}
          onChange={(e) => setData({ ...data, src: e.target.value })}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Alt Text</label>
        <input
          type="text"
          value={data.alt}
          onChange={(e) => setData({ ...data, alt: e.target.value })}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Width</label>
          <input
            type="number"
            value={data.width}
            onChange={(e) =>
              setData({ ...data, width: parseInt(e.target.value) })
            }
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Height</label>
          <input
            type="number"
            value={data.height}
            onChange={(e) =>
              setData({ ...data, height: parseInt(e.target.value) })
            }
            className="w-full p-2 border rounded"
          />
        </div>
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

// CMS Hero Section Component
interface CMSHeroProps {
  contentKey: string;
  className?: string;
}

export function CMSHero({ contentKey, className = "" }: CMSHeroProps) {
  const [heroData, setHeroData, isEditing] = useCMSContent(contentKey, {
    title: "Welcome to Our Site",
    subtitle: "This is a compelling subtitle that describes what we do.",
    ctaText: "Get Started",
    ctaLink: "#",
    backgroundImage: "",
  });
  const [isEditingThis, setIsEditingThis] = useState(false);

  const handleClick = () => {
    if (isEditing) {
      setIsEditingThis(true);
    }
  };

  const handleSave = (newData: any) => {
    setHeroData(newData);
    setIsEditingThis(false);
  };

  if (isEditingThis) {
    return (
      <CMSHeroEditor
        initialData={heroData}
        onSave={handleSave}
        onCancel={() => setIsEditingThis(false)}
      />
    );
  }

  return (
    <div
      className={`relative py-32 px-4 text-center text-white ${
        isEditing
          ? "cms-editable cursor-pointer hover:outline hover:outline-2 hover:outline-blue-300"
          : ""
      } ${className}`}
      style={{
        backgroundImage: heroData.backgroundImage
          ? `url(${heroData.backgroundImage})`
          : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      onClick={handleClick}
      data-cms-key={contentKey}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="relative max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-6" data-aos="fade-up">
          {heroData.title}
        </h1>
        {heroData.subtitle && (
          <p
            className="text-xl mb-8 opacity-90"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {heroData.subtitle}
          </p>
        )}
        {heroData.ctaText && (
          <a
            href={heroData.ctaLink}
            className="inline-block px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            {heroData.ctaText}
          </a>
        )}
      </div>
      {isEditing && (
        <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded text-sm">
          Click to edit hero
        </div>
      )}
    </div>
  );
}

// CMS Hero Editor
interface CMSHeroEditorProps {
  initialData: any;
  onSave: (data: any) => void;
  onCancel: () => void;
}

function CMSHeroEditor({ initialData, onSave, onCancel }: CMSHeroEditorProps) {
  const [data, setData] = useState(initialData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(data);
  };

  return (
    <div className="p-8 bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto space-y-4 p-6 bg-white rounded-lg shadow-lg"
      >
        <h3 className="text-lg font-semibold mb-4">Edit Hero Section</h3>

        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Subtitle</label>
          <textarea
            value={data.subtitle}
            onChange={(e) => setData({ ...data, subtitle: e.target.value })}
            className="w-full p-2 border rounded"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            CTA Button Text
          </label>
          <input
            type="text"
            value={data.ctaText}
            onChange={(e) => setData({ ...data, ctaText: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            CTA Button Link
          </label>
          <input
            type="text"
            value={data.ctaLink}
            onChange={(e) => setData({ ...data, ctaLink: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Background Image URL
          </label>
          <input
            type="url"
            value={data.backgroundImage}
            onChange={(e) =>
              setData({ ...data, backgroundImage: e.target.value })
            }
            className="w-full p-2 border rounded"
            placeholder="Leave empty for gradient background"
          />
        </div>

        <div className="flex gap-2 pt-4">
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save Changes
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
