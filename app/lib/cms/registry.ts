import { CMSEditableComponent } from "../types/cms";

// Component Registry for CMS-editable components
class CMSComponentRegistry {
  private components: Map<string, CMSEditableComponent> = new Map();

  register(component: CMSEditableComponent) {
    this.components.set(component.type, component);
  }

  get(type: string): CMSEditableComponent | undefined {
    return this.components.get(type);
  }

  getAll(): CMSEditableComponent[] {
    return Array.from(this.components.values());
  }

  getByCategory(category?: string): CMSEditableComponent[] {
    return this.getAll().filter(
      (comp) => !category || comp.type.startsWith(category)
    );
  }
}

// Global registry instance
export const cmsRegistry = new CMSComponentRegistry();

// Built-in component definitions
export const builtInComponents: CMSEditableComponent[] = [
  {
    type: "text",
    name: "Text Block",
    description: "Editable text content with formatting options",
    props: {
      content: {
        type: "textarea",
        label: "Content",
        default: "Enter your text here...",
        required: true,
      },
      variant: {
        type: "select",
        label: "Style",
        options: [
          "paragraph",
          "heading-1",
          "heading-2",
          "heading-3",
          "caption",
        ],
        default: "paragraph",
      },
      alignment: {
        type: "select",
        label: "Alignment",
        options: ["left", "center", "right"],
        default: "left",
      },
    },
    preview: ({ content, variant, alignment }) => {
      const Tag = variant.startsWith("heading")
        ? `h${variant.split("-")[1]}`
        : "p";
      const className = `text-${alignment} ${
        variant === "heading-1"
          ? "text-4xl font-bold"
          : variant === "heading-2"
          ? "text-3xl font-semibold"
          : variant === "heading-3"
          ? "text-2xl font-medium"
          : variant === "caption"
          ? "text-sm text-gray-600"
          : "text-base"
      }`;
      return React.createElement(Tag, { className }, content);
    },
    edit: ({ content, variant, alignment, onChange }) => (
      <div className="space-y-4">
        <textarea
          value={content}
          onChange={(e) => onChange({ content: e.target.value })}
          className="w-full p-2 border rounded"
          rows={4}
        />
        <div className="flex gap-4">
          <select
            value={variant}
            onChange={(e) => onChange({ variant: e.target.value })}
            className="p-2 border rounded"
          >
            <option value="paragraph">Paragraph</option>
            <option value="heading-1">Heading 1</option>
            <option value="heading-2">Heading 2</option>
            <option value="heading-3">Heading 3</option>
            <option value="caption">Caption</option>
          </select>
          <select
            value={alignment}
            onChange={(e) => onChange({ alignment: e.target.value })}
            className="p-2 border rounded"
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </div>
      </div>
    ),
  },
  {
    type: "image",
    name: "Image Block",
    description: "Responsive image with caption and alt text",
    props: {
      src: {
        type: "text",
        label: "Image URL",
        default: "/placeholder.jpg",
        required: true,
      },
      alt: {
        type: "text",
        label: "Alt Text",
        default: "Image description",
        required: true,
      },
      caption: {
        type: "text",
        label: "Caption",
        default: "",
      },
      width: {
        type: "number",
        label: "Width",
        default: 800,
      },
      height: {
        type: "number",
        label: "Height",
        default: 600,
      },
    },
    preview: ({ src, alt, caption, width, height }) => (
      <figure className="space-y-2">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="w-full h-auto rounded-lg"
        />
        {caption && (
          <figcaption className="text-sm text-gray-600 text-center">
            {caption}
          </figcaption>
        )}
      </figure>
    ),
    edit: ({ src, alt, caption, width, height, onChange }) => (
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Image URL"
          value={src}
          onChange={(e) => onChange({ src: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Alt text"
          value={alt}
          onChange={(e) => onChange({ alt: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Caption (optional)"
          value={caption}
          onChange={(e) => onChange({ caption: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <div className="flex gap-4">
          <input
            type="number"
            placeholder="Width"
            value={width}
            onChange={(e) => onChange({ width: parseInt(e.target.value) })}
            className="p-2 border rounded"
          />
          <input
            type="number"
            placeholder="Height"
            value={height}
            onChange={(e) => onChange({ height: parseInt(e.target.value) })}
            className="p-2 border rounded"
          />
        </div>
      </div>
    ),
  },
  {
    type: "hero",
    name: "Hero Section",
    description: "Large hero section with title, subtitle, and call-to-action",
    props: {
      title: {
        type: "text",
        label: "Title",
        default: "Welcome to Our Site",
        required: true,
      },
      subtitle: {
        type: "textarea",
        label: "Subtitle",
        default: "This is a compelling subtitle that describes what we do.",
      },
      ctaText: {
        type: "text",
        label: "CTA Button Text",
        default: "Get Started",
      },
      ctaLink: {
        type: "text",
        label: "CTA Button Link",
        default: "#",
      },
      backgroundImage: {
        type: "text",
        label: "Background Image URL",
        default: "",
      },
    },
    preview: ({ title, subtitle, ctaText, ctaLink, backgroundImage }) => (
      <div
        className="relative py-32 px-4 text-center text-white"
        style={{
          backgroundImage: backgroundImage
            ? `url(${backgroundImage})`
            : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6" data-aos="fade-up">
            {title}
          </h1>
          {subtitle && (
            <p
              className="text-xl mb-8 opacity-90"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              {subtitle}
            </p>
          )}
          {ctaText && (
            <a
              href={ctaLink}
              className="inline-block px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              {ctaText}
            </a>
          )}
        </div>
      </div>
    ),
    edit: ({
      title,
      subtitle,
      ctaText,
      ctaLink,
      backgroundImage,
      onChange,
    }) => (
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Hero Title"
          value={title}
          onChange={(e) => onChange({ title: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Hero Subtitle"
          value={subtitle}
          onChange={(e) => onChange({ subtitle: e.target.value })}
          className="w-full p-2 border rounded"
          rows={3}
        />
        <input
          type="text"
          placeholder="CTA Button Text"
          value={ctaText}
          onChange={(e) => onChange({ ctaText: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="CTA Button Link"
          value={ctaLink}
          onChange={(e) => onChange({ ctaLink: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Background Image URL (optional)"
          value={backgroundImage}
          onChange={(e) => onChange({ backgroundImage: e.target.value })}
          className="w-full p-2 border rounded"
        />
      </div>
    ),
  },
];

// Initialize built-in components
builtInComponents.forEach((component) => {
  cmsRegistry.register(component);
});

export default cmsRegistry;
