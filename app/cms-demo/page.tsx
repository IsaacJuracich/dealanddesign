"use client";

import { useSearchParams } from "next/navigation";
import CMSProvider from "../components/providers/CMSProvider";
import { CMSText, CMSImage, CMSHero } from "../components/cms/CMSComponents";

function CMSDemoContent() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* CMS-Enabled Hero Section */}
      <CMSHero contentKey="hero_main" className="mb-16" />

      {/* Content Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <CMSText
            contentKey="demo_title"
            variant="heading-1"
            defaultValue="CMS Demo Page"
            className="text-center mb-8"
            data-aos="fade-up"
          />

          <CMSText
            contentKey="demo_description"
            variant="paragraph"
            defaultValue="This is a demonstration of our CMS system. Click on any text or image when in editing mode to modify the content directly on the page."
            className="text-center text-lg text-gray-600 dark:text-gray-300 mb-12"
            data-aos="fade-up"
            data-aos-delay="200"
          />

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <CMSText
                contentKey="feature_1_title"
                variant="heading-3"
                defaultValue="Inline Editing"
                className="mb-4"
              />
              <CMSText
                contentKey="feature_1_description"
                variant="paragraph"
                defaultValue="Edit content directly on your website. No need to navigate to a separate admin panel for quick content updates."
                className="text-gray-600 dark:text-gray-300"
              />
            </div>

            <div
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <CMSText
                contentKey="feature_2_title"
                variant="heading-3"
                defaultValue="Component-Based"
                className="mb-4"
              />
              <CMSText
                contentKey="feature_2_description"
                variant="paragraph"
                defaultValue="Built with reusable React components that can be easily customized and extended for your specific needs."
                className="text-gray-600 dark:text-gray-300"
              />
            </div>

            <div
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <CMSText
                contentKey="feature_3_title"
                variant="heading-3"
                defaultValue="KV Storage"
                className="mb-4"
              />
              <CMSText
                contentKey="feature_3_description"
                variant="paragraph"
                defaultValue="Uses Vercel KV for fast, scalable content storage with automatic fallback to localStorage during development."
                className="text-gray-600 dark:text-gray-300"
              />
            </div>

            <div
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <CMSText
                contentKey="feature_4_title"
                variant="heading-3"
                defaultValue="Admin Dashboard"
                className="mb-4"
              />
              <CMSText
                contentKey="feature_4_description"
                variant="paragraph"
                defaultValue="Full-featured admin dashboard for managing pages, content, and site configuration with role-based access control."
                className="text-gray-600 dark:text-gray-300"
              />
            </div>
          </div>

          {/* Image Section */}
          <div
            className="text-center mb-16"
            data-aos="fade-up"
            data-aos-delay="700"
          >
            <CMSText
              contentKey="image_section_title"
              variant="heading-2"
              defaultValue="Visual Content Management"
              className="mb-8"
            />

            <CMSImage
              contentKey="demo_image"
              defaultSrc="/window.svg"
              alt="CMS Demo Image"
              width={600}
              height={400}
              className="mx-auto mb-4"
            />

            <CMSText
              contentKey="image_caption"
              variant="caption"
              defaultValue="Click on the image above to edit its properties when in editing mode."
              className="text-center"
            />
          </div>

          {/* Call to Action */}
          <div
            className="text-center bg-blue-50 dark:bg-blue-900 rounded-lg p-8"
            data-aos="fade-up"
            data-aos-delay="800"
          >
            <CMSText
              contentKey="cta_title"
              variant="heading-2"
              defaultValue="Ready to Get Started?"
              className="mb-4"
            />
            <CMSText
              contentKey="cta_description"
              variant="paragraph"
              defaultValue="Try the admin dashboard or enable editing mode to see the CMS in action."
              className="mb-6 text-gray-600 dark:text-gray-300"
            />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/admin"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Admin Dashboard
              </a>
              <a
                href="/cms-demo?cms_edit=true"
                className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
              >
                Enable Editing Mode
              </a>
              <a
                href="/cms-test"
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-semibold"
              >
                Simple Test Page
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Testing Section */}
      <section className="container mx-auto px-4 py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <CMSText
            contentKey="advanced_testing_title"
            variant="heading-2"
            defaultValue="Advanced CMS Testing"
            className="text-center mb-12"
            data-aos="fade-up"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Dynamic Content Test */}
            <div
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <CMSText
                contentKey="dynamic_test_title"
                variant="heading-3"
                defaultValue="Dynamic Content"
                className="mb-4 text-purple-600"
              />
              <CMSText
                contentKey="dynamic_test_description"
                variant="paragraph"
                defaultValue="This content demonstrates how CMS components can be styled differently and used in various layouts. Each piece of content has its own unique identifier."
                className="mb-4"
              />
              <CMSImage
                contentKey="dynamic_test_image"
                defaultSrc="/window.svg"
                alt="Dynamic test image"
                width={300}
                height={200}
                className="w-full"
              />
            </div>

            {/* Content Variations Test */}
            <div
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <CMSText
                contentKey="variations_test_title"
                variant="heading-3"
                defaultValue="Content Variations"
                className="mb-4 text-green-600"
              />
              <div className="space-y-3">
                <CMSText
                  contentKey="variation_small"
                  variant="caption"
                  defaultValue="Small caption text"
                  className="block"
                />
                <CMSText
                  contentKey="variation_medium"
                  variant="paragraph"
                  defaultValue="Medium paragraph text with more content"
                  className="block"
                />
                <CMSText
                  contentKey="variation_large"
                  variant="heading-3"
                  defaultValue="Large heading text"
                  className="block text-orange-600"
                />
              </div>
            </div>

            {/* Nested Content Test */}
            <div
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <CMSText
                contentKey="nested_test_title"
                variant="heading-3"
                defaultValue="Nested Components"
                className="mb-4 text-blue-600"
              />
              <div className="border-l-4 border-blue-300 pl-4">
                <CMSText
                  contentKey="nested_quote"
                  variant="paragraph"
                  defaultValue="This is a quote or highlighted content within a nested structure. The CMS system handles complex layouts seamlessly."
                  className="italic text-gray-700 dark:text-gray-300"
                />
                <CMSText
                  contentKey="nested_author"
                  variant="caption"
                  defaultValue="— Author Name"
                  className="mt-2 block"
                />
              </div>
            </div>

            {/* Interactive Content Test */}
            <div
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <CMSText
                contentKey="interactive_test_title"
                variant="heading-3"
                defaultValue="Interactive Elements"
                className="mb-4 text-red-600"
              />
              <CMSText
                contentKey="interactive_description"
                variant="paragraph"
                defaultValue="Test how CMS content works with interactive elements and different styling approaches."
                className="mb-4"
              />
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">
                  <CMSText
                    contentKey="tag_1"
                    variant="caption"
                    defaultValue="Tag 1"
                    className="!text-red-800 !text-xs"
                  />
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  <CMSText
                    contentKey="tag_2"
                    variant="caption"
                    defaultValue="Tag 2"
                    className="!text-blue-800 !text-xs"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instructions */}
      <section className="container mx-auto px-4 py-8 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-2xl mx-auto text-center">
          <CMSText
            contentKey="instructions_title"
            variant="heading-3"
            defaultValue="How to Use"
            className="mb-4"
          />
          <div className="text-left space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <p>
              <strong>1.</strong> Visit <code>/admin</code> to access the admin
              dashboard
            </p>
            <p>
              <strong>2.</strong> Add <code>?cms_edit=true</code> to any URL to
              enable inline editing
            </p>
            <p>
              <strong>3.</strong> Click on any editable content to modify it
              directly
            </p>
            <p>
              <strong>4.</strong> Use the admin dashboard for bulk operations
              and page management
            </p>
            <p>
              <strong>5.</strong> Try the <code>/cms-test</code> page for
              simpler testing
            </p>
            <p>
              <strong>6.</strong> Demo credentials: admin@example.com / admin123
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function CMSDemoPage() {
  const searchParams = useSearchParams();
  const isEditing = searchParams.get("cms_edit") === "true";

  return (
    <CMSProvider pageSlug="cms-demo" enableEditing={isEditing}>
      <CMSDemoContent />
    </CMSProvider>
  );
}
