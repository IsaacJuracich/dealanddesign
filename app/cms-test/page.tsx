"use client";

import { useSearchParams } from "next/navigation";
import CMSProvider from "../components/providers/CMSProvider";
import { CMSText, CMSImage, CMSHero } from "../components/cms/CMSComponents";

function CMSTestContent() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
          <h1 className="text-2xl font-bold mb-2">CMS Test Page</h1>
          <p className="text-gray-600 dark:text-gray-300">
            A simple page for testing CMS functionality. Add{" "}
            <code>?cms_edit=true</code> to enable editing mode.
          </p>
          <div className="mt-4 flex gap-4">
            <a
              href="/cms-test?cms_edit=true"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Enable Editing
            </a>
            <a
              href="/cms-test"
              className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50"
            >
              View Mode
            </a>
            <a
              href="/admin"
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              Admin Dashboard
            </a>
          </div>
        </div>

        {/* Test Components */}
        <div className="space-y-8">
          {/* Hero Test */}
          <section className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
            <div className="bg-gray-50 dark:bg-gray-800 px-4 py-2 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold">Hero Component Test</h3>
            </div>
            <CMSHero contentKey="test_hero" />
          </section>

          {/* Text Components Test */}
          <section className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <div className="bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded mb-4">
              <h3 className="font-semibold">Text Components Test</h3>
            </div>

            <div className="space-y-4">
              <CMSText
                contentKey="test_heading_1"
                variant="heading-1"
                defaultValue="Test Heading 1"
                className="text-center"
              />

              <CMSText
                contentKey="test_heading_2"
                variant="heading-2"
                defaultValue="Test Heading 2"
                className="text-left"
              />

              <CMSText
                contentKey="test_heading_3"
                variant="heading-3"
                defaultValue="Test Heading 3"
                className="text-right"
              />

              <CMSText
                contentKey="test_paragraph"
                variant="paragraph"
                defaultValue="This is a test paragraph. You can edit this text when in editing mode. Try clicking on it when cms_edit=true is in the URL."
                className="text-justify"
              />

              <CMSText
                contentKey="test_caption"
                variant="caption"
                defaultValue="This is a test caption with smaller text"
                className="text-center"
              />
            </div>
          </section>

          {/* Image Component Test */}
          <section className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <div className="bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded mb-4">
              <h3 className="font-semibold">Image Component Test</h3>
            </div>

            <div className="text-center">
              <CMSImage
                contentKey="test_image"
                defaultSrc="/window.svg"
                alt="Test Image"
                width={400}
                height={300}
                className="mx-auto"
              />
            </div>
          </section>

          {/* Multiple Content Test */}
          <section className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <div className="bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded mb-4">
              <h3 className="font-semibold">Multiple Content Test</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <CMSText
                  contentKey="test_card_1_title"
                  variant="heading-3"
                  defaultValue="Card 1 Title"
                  className="mb-2"
                />
                <CMSText
                  contentKey="test_card_1_content"
                  variant="paragraph"
                  defaultValue="This is the content for card 1. Each card has its own unique content key."
                />
              </div>

              <div>
                <CMSText
                  contentKey="test_card_2_title"
                  variant="heading-3"
                  defaultValue="Card 2 Title"
                  className="mb-2"
                />
                <CMSText
                  contentKey="test_card_2_content"
                  variant="paragraph"
                  defaultValue="This is the content for card 2. You can edit each card independently."
                />
              </div>
            </div>
          </section>

          {/* Content Keys Reference */}
          <section className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 bg-gray-50 dark:bg-gray-800">
            <h3 className="font-semibold mb-4">
              Content Keys Used in This Test
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm font-mono">
              <div>• test_hero</div>
              <div>• test_heading_1</div>
              <div>• test_heading_2</div>
              <div>• test_heading_3</div>
              <div>• test_paragraph</div>
              <div>• test_caption</div>
              <div>• test_image</div>
              <div>• test_card_1_title</div>
              <div>• test_card_1_content</div>
              <div>• test_card_2_title</div>
              <div>• test_card_2_content</div>
            </div>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              These content keys will be stored in your KV storage (or
              localStorage in development) when edited.
            </p>
          </section>

          {/* Testing Instructions */}
          <section className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 bg-yellow-50 dark:bg-yellow-900">
            <h3 className="font-semibold mb-4">Testing Instructions</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Click "Enable Editing" to enter edit mode</li>
              <li>Click on any text or image to edit it directly</li>
              <li>For text: Press Enter to save, Escape to cancel</li>
              <li>For images: Fill out the form and click Save</li>
              <li>For hero sections: Edit all properties in the form</li>
              <li>Visit the admin dashboard to see all content</li>
              <li>Changes are automatically saved to storage</li>
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function CMSTestPage() {
  const searchParams = useSearchParams();
  const isEditing = searchParams.get("cms_edit") === "true";

  return (
    <CMSProvider pageSlug="cms-test" enableEditing={isEditing}>
      <CMSTestContent />
    </CMSProvider>
  );
}
